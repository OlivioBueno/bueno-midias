import { RECURSOS_UNIVERSAIS } from './recursos.js'

// ─────────────────────────────────────────────────────────────
// Mapa suíte → recursos (briefing, seção 5).
//
// 40 quartos numerados. O hóspede informa o número do quarto; a partir
// dele o jogo sabe exatamente o que existe ali. Os três recursos
// universais (som_bluetooth, frigobar, espelho_teto) entram em TODAS.
//
// Pendência P1 (seção 14): as suítes "Luxo" têm banheira no box, mas não
// está confirmado se têm hidromassagem. Enquanto o cliente não responder,
// LUXO_TEM_HIDRO fica false — elas mostram banheira, não mostram hidro.
// Para virar a chave basta trocar a constante abaixo.
// ─────────────────────────────────────────────────────────────

export const LUXO_TEM_HIDRO = false

const HIDRO = ['banheira', 'hidromassagem', 'tv_smart', 'cenas_iluminacao']

// Recursos variáveis por categoria (além dos universais).
export const PERFIS = {
  'Suíte': [],
  'Luxo': LUXO_TEM_HIDRO ? ['banheira', 'hidromassagem'] : ['banheira'],
  'Suíte Sênior': ['banheira', 'tv_smart'],
  'Viva': ['tv_smart', 'cenas_iluminacao'],
  'Viva Hidro': HIDRO,
  'Viva Super Luxo': HIDRO,
  'Viva Lounge': ['banheira', 'hidromassagem', 'cadeira_erotica', 'pole_dance', 'tv_smart', 'cenas_iluminacao'],
  'Viva SPA': ['banheira', 'hidromassagem', 'sauna', 'pole_dance', 'tv_smart', 'cenas_iluminacao'],
}

// Número → categoria. Exceções de recurso dentro da mesma categoria vão
// em EXTRAS (hoje só a 21, que é a única SPA com cadeira erótica).
const CATEGORIA_POR_NUMERO = {
  1: 'Viva Lounge',
  2: 'Viva', 3: 'Viva',
  4: 'Viva Super Luxo',
  5: 'Viva',
  6: 'Luxo', 7: 'Luxo', 8: 'Luxo',
  9: 'Suíte', 10: 'Suíte', 11: 'Suíte', 12: 'Suíte', 13: 'Suíte', 14: 'Suíte', 15: 'Suíte',
  16: 'Viva Super Luxo',
  17: 'Viva Hidro',
  18: 'Suíte',
  19: 'Viva Hidro',
  20: 'Viva SPA', 21: 'Viva SPA',
  22: 'Suíte',
  23: 'Viva Hidro',
  24: 'Viva Super Luxo',
  25: 'Viva Hidro',
  26: 'Luxo',
  27: 'Suíte', 28: 'Suíte',
  29: 'Luxo', 30: 'Luxo',
  31: 'Suíte',
  32: 'Luxo', 33: 'Luxo', 34: 'Luxo', 35: 'Luxo',
  36: 'Viva Super Luxo',
  37: 'Viva', 38: 'Viva', 39: 'Viva',
  40: 'Suíte Sênior',
}

const EXTRAS = {
  21: ['cadeira_erotica'],
}

export const SUITES = Object.entries(CATEGORIA_POR_NUMERO).map(([numero, categoria]) => ({
  numero: Number(numero),
  categoria,
  recursos: [...new Set([...PERFIS[categoria], ...(EXTRAS[numero] ?? []), ...RECURSOS_UNIVERSAIS])],
}))

export const CATEGORIAS = [...new Set(SUITES.map((s) => s.categoria))]

export function buscarSuite(numero) {
  const n = Number(numero)
  if (!Number.isInteger(n)) return null
  return SUITES.find((s) => s.numero === n) ?? null
}
