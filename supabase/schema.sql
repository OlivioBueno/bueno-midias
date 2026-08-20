-- ═══════════════════════════════════════════════════════════════
-- App da Suíte — Fase 1 (F1 suítes · F4 avaliação/webhook · F6 painel)
--
-- Como aplicar:
--   Supabase → SQL Editor → New query → colar este arquivo → Run.
--   O script é idempotente: pode rodar de novo sem quebrar nada.
--
-- Segurança: RLS ligado em tudo e SEM policies para anon/authenticated.
-- Todo acesso a dados passa pelas Route Handlers do Next usando a
-- service_role key (que ignora RLS e nunca vai para o navegador).
-- ═══════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ───────────────────────────────────────────────────────────────
-- Suítes (F1)
-- ───────────────────────────────────────────────────────────────
create table if not exists public.suites (
  id            uuid primary key default gen_random_uuid(),
  numero        text not null unique,
  nome          text not null,
  categoria     text,
  ativo         boolean not null default true,
  -- mapa de recursos booleanos: {"banheira": true, "sauna": false, ...}
  recursos      jsonb not null default '{}'::jsonb,
  ordem         int not null default 0,
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index if not exists suites_ativo_idx on public.suites (ativo);

-- ───────────────────────────────────────────────────────────────
-- Avaliações (F4)
--
-- recebido_em   = carimbo do SERVIDOR, quando a avaliação chegou.
-- preenchido_em = carimbo do DISPOSITIVO, quando o hóspede preencheu.
--
-- Os dois existem porque a spec pede fila offline (seção 10) E hora do
-- servidor (7.2). Com fila offline os dois valores divergem, e o relatório
-- precisa saber quando a pessoa avaliou, não quando o celular reconectou.
-- ───────────────────────────────────────────────────────────────
create table if not exists public.avaliacoes (
  id               uuid primary key default gen_random_uuid(),
  suite_id         uuid references public.suites (id) on delete set null,
  suite_numero     text not null,
  suite_nome       text,
  nome             text not null,
  nota_geral       smallint not null check (nota_geral between 1 and 5),
  notas_detalhadas jsonb not null default '{}'::jsonb,
  observacao       text,
  recebido_em      timestamptz not null default now(),
  preenchido_em    timestamptz,
  versao_app       text,
  user_agent       text,
  criado_em        timestamptz not null default now()
);

create index if not exists avaliacoes_recebido_em_idx on public.avaliacoes (recebido_em desc);
create index if not exists avaliacoes_suite_numero_idx on public.avaliacoes (suite_numero);
create index if not exists avaliacoes_nota_idx on public.avaliacoes (nota_geral);

-- ───────────────────────────────────────────────────────────────
-- Entrega do webhook (RF-4.1, 4.2, 4.5)
-- Uma linha por avaliação. A avaliação é salva PRIMEIRO; a entrega é
-- processada depois pela rota /api/suite/webhooks/processar.
-- ───────────────────────────────────────────────────────────────
create table if not exists public.webhook_entregas (
  id                   uuid primary key default gen_random_uuid(),
  avaliacao_id         uuid not null references public.avaliacoes (id) on delete cascade,
  status               text not null default 'pendente'
                       check (status in ('pendente', 'enviado', 'falha_envio')),
  tentativas           int not null default 0,
  proxima_tentativa_em timestamptz not null default now(),
  ultimo_status_http   int,
  ultimo_erro          text,
  enviado_em           timestamptz,
  criado_em            timestamptz not null default now(),
  atualizado_em        timestamptz not null default now()
);

create index if not exists webhook_entregas_fila_idx
  on public.webhook_entregas (status, proxima_tentativa_em);
create index if not exists webhook_entregas_avaliacao_idx
  on public.webhook_entregas (avaliacao_id);

-- ───────────────────────────────────────────────────────────────
-- Log de tentativas (RF-4.7)
-- ───────────────────────────────────────────────────────────────
create table if not exists public.webhook_tentativas (
  id             bigserial primary key,
  entrega_id     uuid not null references public.webhook_entregas (id) on delete cascade,
  tentativa      int not null,
  status_http    int,
  corpo_resposta text,
  erro           text,
  duracao_ms     int,
  criado_em      timestamptz not null default now()
);

create index if not exists webhook_tentativas_entrega_idx
  on public.webhook_tentativas (entrega_id, criado_em desc);

-- ───────────────────────────────────────────────────────────────
-- Configurações editáveis pelo painel (chave/valor)
-- ───────────────────────────────────────────────────────────────
create table if not exists public.configuracoes (
  chave         text primary key,
  valor         text,
  descricao     text,
  atualizado_em timestamptz not null default now()
);

insert into public.configuracoes (chave, valor, descricao) values
  ('webhook_url',       '',        'URL que recebe o POST de cada avaliação (n8n, Make, Zapier...)'),
  ('webhook_secret',    '',        'Enviado no header X-Webhook-Secret para a automação validar a origem'),
  ('sessao_ttl_horas',  '2',       'Horas de inatividade até limpar os dados locais do hóspede'),
  ('antispam_minutos',  '30',      'Janela mínima entre duas avaliações da mesma suíte'),
  ('notas_detalhadas',  'true',    'Coletar notas por critério além da nota geral'),
  ('convite_google',    'false',   'Convidar para avaliar no Google quando a nota for 4 ou 5'),
  ('google_review_url', '',        'Link direto da avaliação no Google'),
  ('politica_url',      '',        'Link da política de privacidade exibido no formulário (LGPD)'),
  ('versao_app',        '1.0.0',   'Versão enviada no payload do webhook')
on conflict (chave) do nothing;

-- ───────────────────────────────────────────────────────────────
-- Perfis do painel (F6) — espelha auth.users com o papel
-- ───────────────────────────────────────────────────────────────
create table if not exists public.perfis (
  id        uuid primary key references auth.users (id) on delete cascade,
  email     text,
  papel     text not null default 'operador' check (papel in ('admin', 'operador')),
  criado_em timestamptz not null default now()
);

-- Todo usuário criado no Supabase Auth vira automaticamente um operador.
-- Para promover a admin:  update public.perfis set papel = 'admin' where email = 'voce@dominio.com';
create or replace function public.criar_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (id, email, papel)
  values (new.id, new.email, 'operador')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil();

-- ───────────────────────────────────────────────────────────────
-- atualizado_em automático
-- ───────────────────────────────────────────────────────────────
create or replace function public.tocar_atualizado_em()
returns trigger
language plpgsql
as $$
begin
  new.atualizado_em = now();
  return new;
end;
$$;

drop trigger if exists suites_atualizado_em on public.suites;
create trigger suites_atualizado_em before update on public.suites
  for each row execute function public.tocar_atualizado_em();

drop trigger if exists webhook_entregas_atualizado_em on public.webhook_entregas;
create trigger webhook_entregas_atualizado_em before update on public.webhook_entregas
  for each row execute function public.tocar_atualizado_em();

-- ───────────────────────────────────────────────────────────────
-- RLS: liga em tudo, sem policies. Só a service_role (server) acessa.
-- ───────────────────────────────────────────────────────────────
alter table public.suites             enable row level security;
alter table public.avaliacoes         enable row level security;
alter table public.webhook_entregas   enable row level security;
alter table public.webhook_tentativas enable row level security;
alter table public.configuracoes      enable row level security;
alter table public.perfis             enable row level security;

-- ───────────────────────────────────────────────────────────────
-- Suítes de exemplo — apague depois de cadastrar as reais
-- ───────────────────────────────────────────────────────────────
insert into public.suites (numero, nome, categoria, recursos, ordem) values
  ('12', 'Suíte Luxo Hidro', 'luxo', '{
      "banheira": true, "hidromassagem": true, "sauna": false, "piscina": false,
      "cadeira_erotica": true, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tablet": true, "som_bluetooth": true, "luz_rgb": true,
      "frigobar": true, "garagem_privativa": true
   }'::jsonb, 1),
  ('14', 'Suíte Standard', 'standard', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": false,
      "tv_smart": true, "tablet": false, "som_bluetooth": true, "luz_rgb": false,
      "frigobar": true, "garagem_privativa": true
   }'::jsonb, 2),
  ('21', 'Suíte Premium Piscina', 'premium', '{
      "banheira": true, "hidromassagem": true, "sauna": true, "piscina": true,
      "cadeira_erotica": true, "pole_dance": true, "espelho_teto": true,
      "tv_smart": true, "tablet": true, "som_bluetooth": true, "luz_rgb": true,
      "frigobar": true, "garagem_privativa": true
   }'::jsonb, 3)
on conflict (numero) do nothing;
