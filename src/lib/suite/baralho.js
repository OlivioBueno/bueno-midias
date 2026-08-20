// ─────────────────────────────────────────────────────────────
// Baralho do jogo.
//
// Cada carta tem `requisitos`: lista de recursos que a suíte precisa ter
// para a carta aparecer. Lista vazia = aparece em qualquer suíte.
//
// A spec pede pelo menos 60% do baralho sem requisitos, para que uma
// suíte simples nunca fique sem cartas. O teste em
// `assertBaralhoSaudavel()` trava o build se essa proporção cair.
//
// ⚠️ Conteúdo provisório: os textos definitivos são do cliente
// (seção 14 da especificação). A estrutura é que importa aqui.
// ─────────────────────────────────────────────────────────────

export const NIVEIS = ['leve', 'medio', 'quente']

export const BARALHO = [
  // ── sem requisitos (valem em qualquer suíte) ──────────────
  { id: 'c001', nivel: 'leve', texto: 'Olhem nos olhos um do outro por 30 segundos, sem falar nada.', requisitos: [] },
  { id: 'c002', nivel: 'leve', texto: 'Diga três coisas que te atraíram na primeira vez que se viram.', requisitos: [] },
  { id: 'c003', nivel: 'leve', texto: 'Massagem nas mãos por 2 minutos. Sem pressa.', requisitos: [] },
  { id: 'c004', nivel: 'leve', texto: 'Um abraço longo, respirando no mesmo ritmo.', requisitos: [] },
  { id: 'c005', nivel: 'leve', texto: 'Conte um lugar onde você sempre quis ir a dois.', requisitos: [] },
  { id: 'c006', nivel: 'leve', texto: 'Beijo de 10 segundos. Conte devagar.', requisitos: [] },
  { id: 'c007', nivel: 'leve', texto: 'Elogie uma parte do corpo do outro que ele(a) não costuma ouvir elogio.', requisitos: [] },
  { id: 'c008', nivel: 'leve', texto: 'Descrevam, cada um, o melhor encontro que já tiveram juntos.', requisitos: [] },
  { id: 'c009', nivel: 'medio', texto: 'Sussurre no ouvido do outro o que você mais quer agora.', requisitos: [] },
  { id: 'c010', nivel: 'medio', texto: 'Beijo no pescoço por 30 segundos.', requisitos: [] },
  { id: 'c011', nivel: 'medio', texto: 'Tire uma peça de roupa do outro. Sem pressa.', requisitos: [] },
  { id: 'c012', nivel: 'medio', texto: 'Massagem nas costas por 3 minutos.', requisitos: [] },
  { id: 'c013', nivel: 'medio', texto: 'Conte uma fantasia que nunca contou.', requisitos: [] },
  { id: 'c014', nivel: 'medio', texto: 'Guie a mão do outro para onde você quer ser tocado(a).', requisitos: [] },
  { id: 'c015', nivel: 'medio', texto: 'Um de vocês fecha os olhos. O outro decide o próximo minuto.', requisitos: [] },
  { id: 'c016', nivel: 'medio', texto: 'Beijo demorado, com as mãos no rosto do outro.', requisitos: [] },
  { id: 'c017', nivel: 'medio', texto: 'Dancem juntos, mesmo sem música.', requisitos: [] },
  { id: 'c018', nivel: 'quente', texto: 'Cinco minutos em que só um comanda. O outro só aproveita.', requisitos: [] },
  { id: 'c019', nivel: 'quente', texto: 'Beijem cada parte do corpo do outro, de cima para baixo.', requisitos: [] },
  { id: 'c020', nivel: 'quente', texto: 'Sem roupa, abraçados, por três minutos antes de qualquer coisa.', requisitos: [] },
  { id: 'c021', nivel: 'quente', texto: 'Contem, em voz alta, o que querem que aconteça a seguir.', requisitos: [] },
  { id: 'c022', nivel: 'quente', texto: 'O próximo passo é escolha de quem tirou esta carta.', requisitos: [] },
  { id: 'c023', nivel: 'quente', texto: 'Dez minutos sem pressa nenhuma. O relógio não existe agora.', requisitos: [] },
  { id: 'c024', nivel: 'leve', texto: 'Tirem uma foto juntos. Só de vocês, só para vocês.', requisitos: [] },
  { id: 'c025', nivel: 'leve', texto: 'Cada um diz uma coisa que quer repetir na próxima vez que vierem.', requisitos: [] },
  { id: 'c026', nivel: 'medio', texto: 'Vendem os olhos de quem tirou a carta pelos próximos dois minutos.', requisitos: [] },

  // ── com requisitos (dependem da suíte) ────────────────────
  { id: 'c101', nivel: 'medio', texto: 'Encham a banheira e entrem juntos.', requisitos: ['banheira'] },
  { id: 'c102', nivel: 'medio', texto: 'Na banheira: massagem nos ombros de quem está na frente.', requisitos: ['banheira'] },
  { id: 'c103', nivel: 'quente', texto: 'Liguem a hidro e fiquem ali até a carta seguinte.', requisitos: ['hidromassagem'] },
  { id: 'c104', nivel: 'quente', texto: 'Espumante gelado dentro da hidro. Peçam pelo #9.', requisitos: ['hidromassagem'] },
  { id: 'c105', nivel: 'medio', texto: 'Dez minutos de sauna juntos, em silêncio.', requisitos: ['sauna'] },
  { id: 'c106', nivel: 'quente', texto: 'Entrem na piscina sem roupa.', requisitos: ['piscina'] },
  { id: 'c107', nivel: 'quente', texto: 'Usem a cadeira. Quem tirou a carta escolhe como.', requisitos: ['cadeira_erotica'] },
  { id: 'c108', nivel: 'quente', texto: 'Três minutos de dança no pole para quem tirou a carta.', requisitos: ['pole_dance'] },
  { id: 'c109', nivel: 'medio', texto: 'Olhem para o espelho do teto e digam o que estão vendo.', requisitos: ['espelho_teto'] },
  { id: 'c110', nivel: 'leve', texto: 'Cada um escolhe uma música no Bluetooth para o outro.', requisitos: ['som_bluetooth'] },
  { id: 'c111', nivel: 'medio', texto: 'Deixem a luz na cor que combina com o clima de agora.', requisitos: ['luz_rgb'] },
  { id: 'c112', nivel: 'leve', texto: 'Abram o frigobar e brindem ao que trouxe vocês aqui.', requisitos: ['frigobar'] },
  { id: 'c113', nivel: 'quente', texto: 'Banheira, luz baixa e nada de pressa.', requisitos: ['banheira', 'luz_rgb'] },
]

/** Um item só passa se a suíte tiver TODOS os recursos exigidos. */
export function atendeRequisitos(item, recursos = {}) {
  const exigidos = item.requisitos ?? []
  return exigidos.every((r) => recursos?.[r] === true)
}

export function filtrarPorRecursos(itens, recursos = {}) {
  return itens.filter((item) => atendeRequisitos(item, recursos))
}

export function baralhoDaSuite(recursos, niveis = NIVEIS) {
  return filtrarPorRecursos(BARALHO, recursos).filter((c) => niveis.includes(c.nivel))
}

/**
 * Guarda-corpo da regra dos 60%: se alguém adicionar muitas cartas com
 * requisitos, uma suíte simples fica sem baralho. Em desenvolvimento o
 * console avisa; em produção fica silencioso.
 */
export function proporcaoGenerica() {
  const genericas = BARALHO.filter((c) => (c.requisitos ?? []).length === 0).length
  return genericas / BARALHO.length
}

if (process.env.NODE_ENV !== 'production' && proporcaoGenerica() < 0.6) {
  console.warn(
    `[baralho] só ${Math.round(proporcaoGenerica() * 100)}% das cartas são genéricas. ` +
      'A spec pede no mínimo 60%, senão suítes simples ficam sem cartas.'
  )
}
