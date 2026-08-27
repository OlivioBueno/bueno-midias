-- ═══════════════════════════════════════════════════════════════
-- Suítes reais do Viva Motel (40 unidades) — Tabela 4 do documento de
-- aprovação do cliente.
--
-- Como aplicar:
--   Supabase → SQL Editor → New query → colar este arquivo → Run.
--   Rode depois de schema.sql. É idempotente (on conflict atualiza),
--   então pode rodar de novo se o cliente corrigir algum diferencial.
--
-- Recursos que NÃO aparecem na lista de diferenciais de nenhuma suíte
-- ficaram como false: "piscina" (o cliente confirmou que não existe —
-- ver comentário da carta C042) e "tablet".
--
-- "espelho_teto" foi marcado true em todas: a lista de diferenciais do
-- cliente não cita espelho em nenhuma suíte, mas o comentário da carta
-- C044 diz explicitamente "todas as nossas suítes tem espelho no
-- teto" — a confirmação direta do cliente prevalece sobre a lista.
--
-- "luz_rgb" (cenas de iluminação) e "tv_smart" seguem exatamente quem
-- tem "Cenas de Iluminação" / "Smart TV" na lista de diferenciais —
-- confirmado pelo comentário da instrução I009, que restringe luz a
-- "Viva / Viva Hidro / Viva Super Luxo / Viva Lounge e Viva SPA" e
-- exclui Suíte, Suíte Luxo e Suíte Sênior.
-- ═══════════════════════════════════════════════════════════════

insert into public.suites (numero, nome, categoria, recursos, ordem) values
  ('1', 'Suíte Viva Lounge', 'suite_viva_lounge', '{
      "banheira": true, "hidromassagem": true, "sauna": false, "piscina": false,
      "cadeira_erotica": true, "pole_dance": true, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 1),
  ('2', 'Suíte Viva', 'suite_viva', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 2),
  ('3', 'Suíte Viva', 'suite_viva', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 3),
  ('4', 'Suíte Viva Super Luxo', 'suite_viva_super_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 4),
  ('5', 'Suíte Viva', 'suite_viva', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 5),
  ('6', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 6),
  ('7', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 7),
  ('8', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 8),
  ('9', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 9),
  ('10', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 10),
  ('11', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 11),
  ('12', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 12),
  ('13', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 13),
  ('14', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 14),
  ('15', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 15),
  ('16', 'Suíte Viva Super Luxo', 'suite_viva_super_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 16),
  ('17', 'Suíte Viva Hidro', 'suite_viva_hidro', '{
      "banheira": true, "hidromassagem": true, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 17),
  ('18', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 18),
  ('19', 'Suíte Viva Hidro', 'suite_viva_hidro', '{
      "banheira": true, "hidromassagem": true, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 19),
  ('20', 'Suíte Viva SPA', 'suite_viva_spa', '{
      "banheira": true, "hidromassagem": true, "sauna": true, "piscina": false,
      "cadeira_erotica": false, "pole_dance": true, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 20),
  ('21', 'Suíte Viva SPA', 'suite_viva_spa', '{
      "banheira": true, "hidromassagem": true, "sauna": true, "piscina": false,
      "cadeira_erotica": true, "pole_dance": true, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 21),
  ('22', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 22),
  ('23', 'Suíte Viva Hidro', 'suite_viva_hidro', '{
      "banheira": true, "hidromassagem": true, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 23),
  ('24', 'Suíte Viva Super Luxo', 'suite_viva_super_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 24),
  ('25', 'Suíte Viva Hidro', 'suite_viva_hidro', '{
      "banheira": true, "hidromassagem": true, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 25),
  ('26', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 26),
  ('27', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 27),
  ('28', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 28),
  ('29', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 29),
  ('30', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 30),
  ('31', 'Suíte', 'suite', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 31),
  ('32', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 32),
  ('33', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 33),
  ('34', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 34),
  ('35', 'Suíte Luxo', 'suite_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": false, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 35),
  ('36', 'Suíte Viva Super Luxo', 'suite_viva_super_luxo', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 36),
  ('37', 'Suíte Viva', 'suite_viva', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 37),
  ('38', 'Suíte Viva', 'suite_viva', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 38),
  ('39', 'Suíte Viva', 'suite_viva', '{
      "banheira": false, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": true, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 39),
  ('40', 'Suíte Sênior', 'suite_senior', '{
      "banheira": true, "hidromassagem": false, "sauna": false, "piscina": false,
      "cadeira_erotica": false, "pole_dance": false, "espelho_teto": true,
      "tv_smart": true, "tv_erotica": true, "tablet": false, "som_bluetooth": true,
      "luz_rgb": false, "frigobar": true, "garagem_privativa": true
   }'::jsonb, 40)
on conflict (numero) do update set
  nome      = excluded.nome,
  categoria = excluded.categoria,
  recursos  = excluded.recursos,
  ordem     = excluded.ordem;
