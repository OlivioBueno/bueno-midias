import { filtrarConteudo } from './filtro.js'

// ─────────────────────────────────────────────────────────────
// Dados eróticos. Três dados: AÇÃO + PARTE DO CORPO + LUGAR DA SUÍTE.
// A jogada é a frase "{ação} {parte}, {lugar}."
//
// Ação e parte têm nível (leve / medio / picante). Lugar não tem nível,
// mas tem requisito de recurso: "na banheira" só sai em suíte com
// banheira, "na sauna" só na SPA — o mesmo motor de filtro das cartas.
//
// ⚠️ Conteúdo NOVO, ainda fora da planilha do catálogo (pendência P6):
// precisa entrar na planilha e receber STATUS do cliente antes de
// publicar. Tom: sedutor sem ser vulgar (briefing, seção 12).
// ─────────────────────────────────────────────────────────────

export const DADOS_ACOES = [
  { id: 'DA001', nivel: 'leve', texto: 'Acaricie', requisitos: [] },
  { id: 'DA002', nivel: 'leve', texto: 'Massageie', requisitos: [] },
  { id: 'DA003', nivel: 'leve', texto: 'Beije de leve', requisitos: [] },
  { id: 'DA004', nivel: 'leve', texto: 'Sopre devagar', requisitos: [] },
  { id: 'DA005', nivel: 'leve', texto: 'Provoque com a ponta dos dedos', requisitos: [] },
  { id: 'DA006', nivel: 'leve', texto: 'Cubra de beijos', requisitos: [] },
  { id: 'DA007', nivel: 'medio', texto: 'Beije demoradamente', requisitos: [] },
  { id: 'DA008', nivel: 'medio', texto: 'Mordisque de leve', requisitos: [] },
  { id: 'DA009', nivel: 'medio', texto: 'Arranhe de leve', requisitos: [] },
  { id: 'DA010', nivel: 'medio', texto: 'Explore com os lábios', requisitos: [] },
  { id: 'DA011', nivel: 'medio', texto: 'Percorra devagar com a língua', requisitos: [] },
  { id: 'DA012', nivel: 'medio', texto: 'Use algo gelado do frigobar para provocar', requisitos: ['frigobar'] },
  { id: 'DA013', nivel: 'picante', texto: 'Beije por um minuto inteiro', requisitos: [] },
  { id: 'DA014', nivel: 'picante', texto: 'Morda de leve', requisitos: [] },
  { id: 'DA015', nivel: 'picante', texto: 'Provoque até a outra pessoa pedir mais', requisitos: [] },
  { id: 'DA016', nivel: 'picante', texto: 'De olhos vendados, descubra só pelo toque', requisitos: [] },
  { id: 'DA017', nivel: 'picante', texto: 'Sem usar as mãos, explore', requisitos: [] },
  { id: 'DA018', nivel: 'picante', texto: 'Com a boca, sem pressa, percorra', requisitos: [] },
]

export const DADOS_PARTES = [
  { id: 'DP001', nivel: 'leve', texto: 'as mãos', requisitos: [] },
  { id: 'DP002', nivel: 'leve', texto: 'o pescoço', requisitos: [] },
  { id: 'DP003', nivel: 'leve', texto: 'a orelha', requisitos: [] },
  { id: 'DP004', nivel: 'leve', texto: 'os ombros', requisitos: [] },
  { id: 'DP005', nivel: 'leve', texto: 'o rosto', requisitos: [] },
  { id: 'DP006', nivel: 'leve', texto: 'os cabelos', requisitos: [] },
  { id: 'DP007', nivel: 'medio', texto: 'os lábios', requisitos: [] },
  { id: 'DP008', nivel: 'medio', texto: 'a nuca', requisitos: [] },
  { id: 'DP009', nivel: 'medio', texto: 'a barriga', requisitos: [] },
  { id: 'DP010', nivel: 'medio', texto: 'as costas', requisitos: [] },
  { id: 'DP011', nivel: 'medio', texto: 'as coxas', requisitos: [] },
  { id: 'DP012', nivel: 'medio', texto: 'o quadril', requisitos: [] },
  { id: 'DP013', nivel: 'picante', texto: 'onde a outra pessoa apontar', requisitos: [] },
  { id: 'DP014', nivel: 'picante', texto: 'onde ainda não foi tocado hoje', requisitos: [] },
  { id: 'DP015', nivel: 'picante', texto: 'onde você mais gosta', requisitos: [] },
  { id: 'DP016', nivel: 'picante', texto: 'onde a outra pessoa mais gosta', requisitos: [] },
  { id: 'DP017', nivel: 'picante', texto: 'do pescoço para baixo', requisitos: [] },
  { id: 'DP018', nivel: 'picante', texto: 'onde vocês decidirem juntos', requisitos: [] },
]

export const DADOS_LUGARES = [
  { id: 'DL001', texto: 'na cama', requisitos: [] },
  { id: 'DL002', texto: 'em pé, encostados na parede', requisitos: [] },
  { id: 'DL003', texto: 'no chuveiro', requisitos: [] },
  { id: 'DL004', texto: 'deitados, olhando o espelho do teto', requisitos: ['espelho_teto'] },
  { id: 'DL005', texto: 'com a música de vocês tocando', requisitos: ['som_bluetooth'] },
  { id: 'DL006', texto: 'na banheira', requisitos: ['banheira'] },
  { id: 'DL007', texto: 'com os jatos da hidromassagem ligados', requisitos: ['hidromassagem'] },
  { id: 'DL008', texto: 'na cadeira', requisitos: ['cadeira_erotica'] },
  { id: 'DL009', texto: 'na sauna', requisitos: ['sauna'] },
  { id: 'DL010', texto: 'junto à barra de pole dance', requisitos: ['pole_dance'] },
  { id: 'DL011', texto: 'com a luz no mínimo', requisitos: ['cenas_iluminacao'] },
]

export const DADOS = [...DADOS_ACOES, ...DADOS_PARTES, ...DADOS_LUGARES]

/** Faces disponíveis de cada dado para a suíte + nível. */
export function facesDosDados(suite, nivel) {
  return {
    acoes: filtrarConteudo(DADOS_ACOES, suite, { nivel }),
    partes: filtrarConteudo(DADOS_PARTES, suite, { nivel }),
    lugares: filtrarConteudo(DADOS_LUGARES, suite),
  }
}

/** Monta a frase da jogada a partir das três faces. */
export function fraseDaJogada({ acao, parte, lugar }) {
  return `${acao.texto} ${parte.texto}, ${lugar.texto}.`
}

const USADOS_VAZIO = { acao: [], parte: [], lugar: [], frases: [] }

// Faces ainda não usadas; se todas já saíram, libera todas de novo.
function ineditas(lista, usados) {
  const ja = new Set(usados)
  const sobra = lista.filter((i) => !ja.has(i.id))
  return sobra.length > 0 ? sobra : lista
}

// Todas as combinações (ação × parte × lugar) cuja frase ainda não saiu.
function combinacoesIneditas(acoes, partes, lugares, frases) {
  const combos = []
  for (const acao of acoes)
    for (const parte of partes)
      for (const lugar of lugares) {
        const jogada = { acao, parte, lugar }
        const texto = fraseDaJogada(jogada)
        if (!frases.has(texto)) combos.push({ ...jogada, texto })
      }
  return combos
}

/**
 * Rola os três dados dentro de `faces` SEM REPETIR na sessão:
 *   1. cada dado só mostra faces que ainda não saíram (reembaralha
 *      sozinho quando esgota);
 *   2. a frase completa nunca se repete enquanto existir combinação
 *      inédita — primeiro entre as faces inéditas, depois entre todas.
 * `usados` = { acao, parte, lugar, frases } (o chamador guarda no estado).
 * Sem faces → null. Devolve a jogada + `usados` atualizado.
 */
export function rolarFaces(faces, usados = USADOS_VAZIO, aleatorio = Math.random) {
  if (!faces || faces.acoes.length === 0 || faces.partes.length === 0 || faces.lugares.length === 0) return null
  const u = { ...USADOS_VAZIO, ...(usados ?? {}) }
  let frases = new Set(u.frases)

  let combos = combinacoesIneditas(ineditas(faces.acoes, u.acao), ineditas(faces.partes, u.parte), ineditas(faces.lugares, u.lugar), frases)
  if (combos.length === 0) combos = combinacoesIneditas(faces.acoes, faces.partes, faces.lugares, frases)
  if (combos.length === 0) {
    // Todas as frases possíveis já saíram nesta suíte/nível: recomeça.
    frases = new Set()
    combos = combinacoesIneditas(faces.acoes, faces.partes, faces.lugares, frases)
  }

  const jogada = combos[Math.floor(aleatorio() * combos.length)]
  // Face inédita entra na lista; face repetida (pool esgotado) reinicia a lista.
  const registrar = (lista, id) => (lista.includes(id) ? [id] : [...lista, id])
  return {
    ...jogada,
    usados: {
      acao: registrar(u.acao, jogada.acao.id),
      parte: registrar(u.parte, jogada.parte.id),
      lugar: registrar(u.lugar, jogada.lugar.id),
      frases: [...frases, jogada.texto],
    },
  }
}

/** Atalho: rola com as faces da suíte + nível. */
export function rolarDados(suite, nivel, usados = USADOS_VAZIO, aleatorio = Math.random) {
  return rolarFaces(facesDosDados(suite, nivel), usados, aleatorio)
}
