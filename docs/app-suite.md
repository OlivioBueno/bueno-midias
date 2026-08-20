# App da Suíte — Fase 1

Implementação de **F1** (suíte + QR + conteúdo condicional), **F4** (avaliação + webhook)
e **F6** (painel administrativo), conforme a Especificação Funcional v1.0.

| Rota | O que é |
|---|---|
| `/suite` | App do hóspede. Abre pelo QR do quarto: `/suite?suite=12` |
| `/painel-suite` | Painel (recepção / gerente). Login por e-mail e senha |
| `/api/suite/*` | Rotas de dados. Nenhuma consulta sai do servidor |

---

## 1. Colocar no ar

### 1.1 Criar o projeto no Supabase

1. [supabase.com](https://supabase.com) → **New project**. Região **South America (São Paulo)**.
2. Guarde a senha do banco que ele pede na criação.
3. **SQL Editor** → **New query** → cole o conteúdo de [`supabase/schema.sql`](../supabase/schema.sql) → **Run**.
   O script cria as tabelas, os índices, as configurações padrão e 3 suítes de exemplo.
   Pode rodar de novo depois sem quebrar nada.

### 1.2 Pegar as chaves

**Project Settings → API**:

| Onde aparece no Supabase | Variável |
|---|---|
| Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| `anon` `public` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| `service_role` `secret` | `SUPABASE_SERVICE_ROLE_KEY` |

> A `service_role` ignora todas as permissões do banco. Ela só existe no servidor —
> nunca coloque o prefixo `NEXT_PUBLIC_` nela e nunca comite o valor.

### 1.3 Variáveis de ambiente

Local: copie `.env.local.example` para `.env.local` e preencha.

Produção: **Vercel → Settings → Environment Variables**, as mesmas cinco:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
CRON_SECRET            ← qualquer string longa e aleatória
NEXT_PUBLIC_SITE_URL   ← https://buenomidias.com.br
```

### 1.4 Criar o primeiro usuário do painel

1. Supabase → **Authentication → Users → Add user** → e-mail e senha.
2. O gatilho do banco cria o perfil como `operador`. Para poder mexer nas
   configurações, promova a `admin` no **SQL Editor**:

```sql
update public.perfis set papel = 'admin' where email = 'voce@dominio.com';
```

| Papel | Pode |
|---|---|
| `operador` | Ver avaliações, exportar CSV, reenviar webhook, cadastrar suítes |
| `admin` | Tudo isso + alterar as configurações |

### 1.5 Configurar o webhook

`/painel-suite` → **Configurações**:

- **URL do webhook** — endereço `https` do n8n / Make / Zapier
- **Secret do webhook** — string aleatória; chega na automação como header `X-Webhook-Secret`

O botão **Processar fila agora** dispara a entrega na hora, sem esperar o cron.

---

## 2. O cron das retentativas

O envio ao webhook é assíncrono (RF-4.3): a avaliação é salva, o hóspede vê
"Obrigado!" na hora e a entrega fica numa fila. Quem esvazia a fila é
`/api/suite/webhooks/processar`, agendado em [`vercel.json`](../vercel.json) para
rodar a cada minuto.

**Atenção ao plano da Vercel:** o plano Hobby só aceita cron **uma vez por dia**.
Duas saídas:

1. Migrar o projeto para o plano Pro; ou
2. Deixar um agendador externo batendo no endpoint a cada minuto
   (o próprio n8n resolve, ou [cron-job.org](https://cron-job.org)):

```
GET https://buenomidias.com.br/api/suite/webhooks/processar
Authorization: Bearer <CRON_SECRET>
```

Sem cron nenhum o dado **não se perde** — ele fica no banco e sai no próximo
"Processar fila agora" do painel. Só a latência aumenta.

---

## 3. Decisões tomadas na implementação

Pontos em que a spec era ambígua ou se contradizia. Todos estão sinalizados em
comentário no código, no arquivo correspondente.

### 3.1 Duas datas, não uma

A seção 10 pede fila offline; a 7.2 pede data do servidor. Com fila offline os
dois divergem: se o casal avalia às 23h sem sinal e o celular reconecta às 9h,
a data do servidor registra 9h.

Cada avaliação grava os dois carimbos:

- `recebido_em` — servidor, fuso `America/Sao_Paulo`. É o oficial.
- `preenchido_em` — dispositivo, informativo. Vai no payload como campo próprio.

Quando os dois divergem mais de 2 minutos, o painel mostra "ficou offline".

### 3.2 Sessão do hóspede: 2h, não 12h

A spec pedia limpar os dados locais após 12h de inatividade. A estadia por
período é de 3 a 4h — com 12h, o casal seguinte escaneia o mesmo QR da parede e
encontra a sessão do anterior.

O padrão foi para **2 horas** e o valor é editável no painel
(`sessao_ttl_horas`), sem deploy. Trocar de suíte também zera tudo na hora.

### 3.3 Tentativas do webhook

"3 tentativas com backoff (5s, 30s, 5min)" foi lido como **1 envio inicial + 3
retentativas** = 4 tentativas no total. Esgotadas, a entrega vira `falha_envio`
e espera reenvio manual. O reenvio pelo painel ignora o teto.

### 3.4 O que conta como "uma jogada"

Não estava definido (a própria spec reconhece na seção 14). Nesta implementação
**uma jogada = uma carta revelada**. O contador já existe no contexto
(`registrarJogada`) e é o que o F5 vai consumir na fase 3.

### 3.5 Baralho

O conteúdo das cartas é provisório — os textos definitivos são do cliente. O que
importa aqui é a estrutura: cada carta tem `requisitos: []`, e 67% do baralho
está sem requisitos, acima do mínimo de 60% que a spec pede para suítes simples
não ficarem sem cartas. Um aviso no console alerta se essa proporção cair.

### 3.6 Excluir suíte

Suíte com avaliações no histórico não pode ser excluída (o histórico ficaria
órfão). O painel devolve o erro e sugere desativar.

---

## 4. Checklist de aceite

Com Supabase configurado e webhook apontando para um endpoint de teste:

**F1 — Suíte**

- [ ] `/suite?suite=12` pula o seletor e mostra "Suíte 12" no cabeçalho
- [ ] `/suite` sem parâmetro exibe o seletor com busca por número
- [ ] Suíte sem `banheira`: nenhuma carta de banheira aparece em `/suite/jogar`
- [ ] Suíte com `banheira`: as cartas de banheira aparecem
- [ ] "não é essa?" no cabeçalho volta ao seletor e zera o contador de cartas
- [ ] Desligar todos os níveis é impossível; a tela nunca fica vazia

**F4 — Avaliação (crítico)**

- [ ] Enviar avaliação cria a linha em `avaliacoes` antes de qualquer envio
- [ ] O POST chega na automação com todos os campos da seção 7.3
- [ ] Header `X-Webhook-Secret` presente
- [ ] `data`, `hora` e `dia_semana` no fuso de Brasília, vindos do servidor
- [ ] O número da suíte no payload bate com a suíte selecionada
- [ ] Webhook fora do ar: entrega fica `pendente` e é reenviada; após 4 falhas vira `falha_envio`
- [ ] Reenvio manual pelo painel funciona
- [ ] Duas avaliações geram `id_avaliacao` diferentes
- [ ] Segunda avaliação da mesma suíte dentro de 30 min é recusada (429)
- [ ] Modo avião: a avaliação é guardada e sai sozinha quando a rede volta
- [ ] Convite ao Google só aparece com nota 4 ou 5 (e só se ligado no painel)

**F6 — Painel**

- [ ] Sem sessão, `/painel-suite` redireciona para o login
- [ ] Operador não consegue salvar configurações (403); admin consegue
- [ ] Filtros por suíte, nota e período funcionam
- [ ] CSV abre no Excel com acento correto
- [ ] Log mostra cada tentativa com status HTTP e duração
- [ ] QR Code da suíte abre `/suite?suite=<numero>`

---

## 5. O que ainda depende do cliente

Da seção 12 da spec, o que trava as próximas fases:

1. **Planilha de suítes × recursos** — sem ela o cadastro real não começa.
   Os recursos disponíveis estão em [`src/lib/suite/recursos.js`](../src/lib/suite/recursos.js);
   adicionar um novo é incluir uma linha lá.
2. **URL do webhook de teste** — para validar o F4 de ponta a ponta.
3. **Textos das instruções e do cardápio** (fase 2) e as fotos dos itens.
4. **Regras do jogo** — o que conta como jogada, tipos de carta, progressão.
5. **Precedência entre `validade_*` e `dias_semana`** nas promoções (fase 2):
   é E ou OU? Sem isso o F3 vira retrabalho.
6. **Plano da Vercel** — Hobby ou Pro, pelo cron do item 2 deste documento.

---

## 6. Segurança

- RLS ligado em todas as tabelas, **sem policies**. Nada é legível com a chave
  `anon`; toda leitura passa por Route Handler com `service_role`.
- O navegador só usa o Supabase para login do painel.
- `/api/suite/webhooks/processar` exige `Authorization: Bearer $CRON_SECRET`
  ou sessão de painel.
- Sem cookie de terceiro, sem pixel, sem geolocalização.
- Avaliação coleta nome (apelido serve), notas e observação. Não coleta
  telefone, e-mail nem CPF.
- CSV neutraliza fórmulas (`=`, `+`, `-`, `@`) para o Excel não executar
  conteúdo vindo do campo de observação.
