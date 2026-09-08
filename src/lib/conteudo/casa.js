import { CARTAS } from './cartas.js'
import { filtrarConteudo } from './filtro.js'
import { facesDosDados } from './dados.js'
import { CATEGORIAS_DESEJO } from './verdade-desejo.js'

// ─────────────────────────────────────────────────────────────
// Jogo da Casa — o roteiro do Viva: "Comece do mais leve para o mais
// picante, deixando fluir."
//
// Os três jogos se revezam em cada nível (Verdade ou Desejo → Dados →
// Cartas), do Leve ao Picante, e fecham com a Grande Final. No Picante
// entra o CONTEÚDO EXPLÍCITO abaixo: aqui a carta fala de sexo, sexo
// oral, orgasmo etc. sem rodeios — pedido do Olívio (08/09/2026): "não
// precisa economizar nas palavras mais quentes".
//
// ⚠️ Pendência P6/P7: nada disto está na planilha do catálogo, e a seção
// 12 do briefing diz que a marca "evita o explícito". Precisa de STATUS
// do cliente antes de ir ao ar. Tudo aqui é 18+, entre adultos que
// consentiram na tela inicial; qualquer carta pode ser recusada.
//
// Por padrão o conteúdo explícito só aparece dentro do Jogo da Casa.
// Para liberar também no Picante dos jogos avulsos, vire a chave abaixo.
// ─────────────────────────────────────────────────────────────

export const EXPLICITO_NOS_JOGOS_AVULSOS = false

export const ROTEIRO_CASA = [
  { jogo: 'verdade', nivel: 'leve', jogadas: 3 },
  { jogo: 'dados', nivel: 'leve', jogadas: 2 },
  { jogo: 'baralho', nivel: 'leve', jogadas: 3 },
  { jogo: 'verdade', nivel: 'medio', jogadas: 3 },
  { jogo: 'dados', nivel: 'medio', jogadas: 2 },
  { jogo: 'baralho', nivel: 'medio', jogadas: 3 },
  { jogo: 'verdade', nivel: 'picante', jogadas: 3 },
  { jogo: 'dados', nivel: 'picante', jogadas: 2 },
  { jogo: 'baralho', nivel: 'picante', jogadas: 3 },
  { jogo: 'final', nivel: 'picante' },
]

export const NOMES_JOGOS_CASA = {
  verdade: 'Verdade ou Desejo',
  dados: 'Dados eróticos',
  baralho: 'Cartas',
  final: 'Grande final',
}

// Cartas explícitas — só nível picante. Mesmas categorias do baralho.
export const CARTAS_EXPLICITAS = [
  { id: 'X001', categoria: 'Verdade', nivel: 'picante', texto: 'Qual posição você mais gosta de transar com a outra pessoa? Descreva por quê.', requisitos: [], tempoSugerido: '2 min' },
  { id: 'X002', categoria: 'Verdade', nivel: 'picante', texto: 'O que a outra pessoa faz com a boca que te tira do sério?', requisitos: [], tempoSugerido: '2 min' },
  { id: 'X003', categoria: 'Verdade', nivel: 'picante', texto: 'Sexo oral: você prefere fazer ou receber? Conte em detalhes.', requisitos: [], tempoSugerido: '2 min' },
  { id: 'X004', categoria: 'Verdade', nivel: 'picante', texto: 'Descreva o melhor orgasmo que você já teve com a outra pessoa.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'X005', categoria: 'Verdade', nivel: 'picante', texto: 'Conte uma fantasia sexual que você quer realizar hoje, sem deixar nada de fora.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'X006', categoria: 'Ação', nivel: 'picante', texto: 'Sexo oral na outra pessoa por 3 minutos. Sem pressa e sem parar antes do tempo.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'X007', categoria: 'Ação', nivel: 'picante', texto: 'Masturbe a outra pessoa enquanto ela descreve, em voz alta, o que está sentindo.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'X008', categoria: 'Ação', nivel: 'picante', texto: 'Transem agora, na posição que quem NÃO tirou a carta escolher.', requisitos: [], tempoSugerido: '10 min' },
  { id: 'X009', categoria: 'Ação', nivel: 'picante', texto: 'Sexo oral nos dois ao mesmo tempo. Quem parar primeiro faz mais 2 minutos sozinho.', requisitos: [], tempoSugerido: '5 min' },
  { id: 'X010', categoria: 'Ação', nivel: 'picante', texto: 'Cinco minutos em que só uma pessoa recebe: boca, mãos, tudo. Sem retribuir.', requisitos: [], tempoSugerido: '5 min' },
  { id: 'X011', categoria: 'Ação', nivel: 'picante', texto: 'Transem devagar por 2 minutos e rápido por 1. Repitam até não aguentar.', requisitos: [], tempoSugerido: '10 min' },
  { id: 'X012', categoria: 'Ação', nivel: 'picante', texto: 'Façam sexo numa posição que vocês nunca tentaram.', requisitos: [], tempoSugerido: '10 min' },
  { id: 'X013', categoria: 'Ação', nivel: 'picante', texto: 'Sexo em pé, encostados na parede.', requisitos: [], tempoSugerido: '5 min' },
  { id: 'X014', categoria: 'Ação', nivel: 'picante', texto: 'Diga, sem filtro, o que você quer que a outra pessoa faça com você agora. E ela faz.', requisitos: [], tempoSugerido: '5 min' },
  { id: 'X015', categoria: 'Desafio', nivel: 'picante', texto: 'Quem tirou a carta comanda o sexo pelos próximos 5 minutos: posição, ritmo e onde a boca vai.', requisitos: [], tempoSugerido: '5 min' },
  { id: 'X016', categoria: 'Desafio', nivel: 'picante', texto: 'Chupe a outra pessoa até ela pedir para parar. Ou para continuar.', requisitos: [], tempoSugerido: '5 min' },
  { id: 'X017', categoria: 'Desafio', nivel: 'picante', texto: 'Comecem a transar e parem 10 segundos antes de gozar. Três vezes. Na quarta, sem parar.', requisitos: [], tempoSugerido: '15 min' },
  { id: 'X018', categoria: 'Desafio', nivel: 'picante', texto: 'Só as mãos. Leve a outra pessoa ao orgasmo sem usar mais nada.', requisitos: [], tempoSugerido: '10 min' },
  { id: 'X019', categoria: 'Suíte', nivel: 'picante', texto: 'Transem olhando o reflexo de vocês no espelho do teto, o tempo todo.', requisitos: ['espelho_teto'], tempoSugerido: '10 min' },
  { id: 'X020', categoria: 'Suíte', nivel: 'picante', texto: 'Sexo na banheira, com a água bem quente.', requisitos: ['banheira'], tempoSugerido: '10 min' },
  { id: 'X021', categoria: 'Suíte', nivel: 'picante', texto: 'Sexo oral dentro da banheira, com os jatos ligados.', requisitos: ['hidromassagem'], tempoSugerido: '5 min' },
  { id: 'X022', categoria: 'Suíte', nivel: 'picante', texto: 'Sexo na cadeira erótica: descubram uma posição que só dá ali.', requisitos: ['cadeira_erotica'], tempoSugerido: '10 min' },
  { id: 'X023', categoria: 'Suíte', nivel: 'picante', texto: 'Preliminares na sauna. O sexo termina na cama.', requisitos: ['sauna'], tempoSugerido: '15 min' },
  { id: 'X024', categoria: 'Suíte', nivel: 'picante', texto: 'Strip na barra até ficar sem nada. Depois, sexo ali mesmo.', requisitos: ['pole_dance'], tempoSugerido: '10 min' },
  { id: 'X025', categoria: 'Suíte', nivel: 'picante', texto: 'Escolham um filme quente na TV e recriem a cena mais explícita.', requisitos: ['tv_smart'], tempoSugerido: '15 min' },
  { id: 'X026', categoria: 'Suíte', nivel: 'picante', texto: 'Gelo do frigobar na boca. Sexo oral gelado.', requisitos: ['frigobar'], tempoSugerido: '5 min' },
  { id: 'X027', categoria: 'Suíte', nivel: 'picante', texto: 'Luz no mínimo. Sexo só pelo tato.', requisitos: ['cenas_iluminacao'], tempoSugerido: '10 min' },
]

// Faces explícitas dos dados — só nível picante. Lugares são os mesmos.
export const DADOS_EXPLICITOS_ACOES = [
  { id: 'XA001', nivel: 'picante', texto: 'Chupe', requisitos: [] },
  { id: 'XA002', nivel: 'picante', texto: 'Lamba devagar', requisitos: [] },
  { id: 'XA003', nivel: 'picante', texto: 'Masturbe devagar', requisitos: [] },
  { id: 'XA004', nivel: 'picante', texto: 'Provoque com a língua', requisitos: [] },
  { id: 'XA005', nivel: 'picante', texto: 'Beije com vontade', requisitos: [] },
  { id: 'XA006', nivel: 'picante', texto: 'Gele com gelo e esquente com a língua', requisitos: ['frigobar'] },
]

export const DADOS_EXPLICITOS_PARTES = [
  { id: 'XP001', nivel: 'picante', texto: 'entre as pernas', requisitos: [] },
  { id: 'XP002', nivel: 'picante', texto: 'os mamilos', requisitos: [] },
  { id: 'XP003', nivel: 'picante', texto: 'a bunda', requisitos: [] },
  { id: 'XP004', nivel: 'picante', texto: 'a parte de dentro das coxas', requisitos: [] },
  { id: 'XP005', nivel: 'picante', texto: 'a virilha', requisitos: [] },
  { id: 'XP006', nivel: 'picante', texto: 'onde a outra pessoa pedir', requisitos: [] },
]

// Grande final: fecha o roteiro. Sempre explícita.
export const FINAIS = [
  { id: 'F001', categoria: 'Final', nivel: 'picante', texto: 'Chega de cartas. Agora é sexo: comecem com sexo oral, um de cada vez, e terminem como quiserem.', requisitos: [] },
  { id: 'F002', categoria: 'Final', nivel: 'picante', texto: 'Transem em três posições diferentes, trocando toda vez que um dos dois pedir.', requisitos: [] },
  { id: 'F003', categoria: 'Final', nivel: 'picante', texto: 'Cada um diz uma coisa que quer receber agora. Façam as duas, sem pressa, até os dois gozarem.', requisitos: [] },
  { id: 'F004', categoria: 'Final', nivel: 'picante', texto: 'Começa na banheira e termina na cama. Sem regras.', requisitos: ['banheira'] },
  { id: 'F005', categoria: 'Final', nivel: 'picante', texto: 'Na cama, olhando o espelho do teto, até os dois gozarem.', requisitos: ['espelho_teto'] },
  { id: 'F006', categoria: 'Final', nivel: 'picante', texto: 'Cadeira erótica: sexo oral primeiro, depois a posição que vocês descobriram nela.', requisitos: ['cadeira_erotica'] },
]

export const CONTEUDO_EXPLICITO = [...CARTAS_EXPLICITAS, ...DADOS_EXPLICITOS_ACOES, ...DADOS_EXPLICITOS_PARTES, ...FINAIS]

/** Cartas de uma etapa: baralho aprovado + explícitas quando o nível é picante. */
export function cartasDaCasa(suite, nivel) {
  const base = filtrarConteudo(CARTAS, suite, { nivel })
  return nivel === 'picante' ? [...base, ...filtrarConteudo(CARTAS_EXPLICITAS, suite, { nivel })] : base
}

/** Faces dos dados de uma etapa: faces normais + explícitas no picante. */
export function facesDaCasa(suite, nivel) {
  const f = facesDosDados(suite, nivel)
  if (nivel !== 'picante') return f
  return {
    acoes: [...f.acoes, ...filtrarConteudo(DADOS_EXPLICITOS_ACOES, suite, { nivel })],
    partes: [...f.partes, ...filtrarConteudo(DADOS_EXPLICITOS_PARTES, suite, { nivel })],
    lugares: f.lugares,
  }
}

/** Verdade ou Desejo de uma etapa, a partir de cartasDaCasa. */
export function verdadeDesejoDaCasa(suite, nivel) {
  const cartas = cartasDaCasa(suite, nivel)
  return {
    verdades: cartas.filter((c) => c.categoria === 'Verdade'),
    desejos: cartas.filter((c) => CATEGORIAS_DESEJO.includes(c.categoria)),
  }
}

/** Finais compatíveis com a suíte. */
export function finaisDaCasa(suite) {
  return filtrarConteudo(FINAIS, suite)
}
