import { atendeRequisitos, filtrarPorRecursos } from './recursos'

// ─────────────────────────────────────────────────────────────
// Baralho do jogo.
//
// Conteúdo revisado a partir da planilha de aprovação do cliente
// ("Cartas do Jogo", 49 cartas propostas). IDs seguem os da planilha
// (C001–C049). Removidas: C013 e C027 (STATUS = Remover). Ajustadas
// conforme o comentário do cliente: C010, C038, C041, C042.
//
// Duas pendências do cliente ainda em aberto (marcadas abaixo com TODO
// porque a resposta muda o texto da carta, e inventar a resposta seria
// pior que deixar como está):
//   - C017: pediu para esclarecer se "lugar mais inusitado" é lugar do
//     corpo ou lugar físico.
//   - C034 vs C026: o cliente comentou "essa não repetiu?" — são
//     parecidas (vendar os olhos e conduzir), mas o cliente aprovou as
//     duas sem decidir se quer remover uma.
//
// Cada carta tem `requisitos`: lista de recursos que a suíte precisa ter
// para a carta aparecer. Lista vazia = aparece em qualquer suíte.
//
// A spec pede pelo menos 60% do baralho sem requisitos, para que uma
// suíte simples nunca fique sem cartas. O teste em
// `proporcaoGenerica()` avisa no console se essa proporção cair.
// ─────────────────────────────────────────────────────────────

export const NIVEIS = ['leve', 'medio', 'picante']

export const BARALHO = [
  // ── Conexão / Verdade / Ação / Desafio — sem requisitos ───
  { id: 'c001', nivel: 'leve', texto: 'Olhem nos olhos um do outro por 30 segundos, sem falar nada.', requisitos: [] },
  { id: 'c002', nivel: 'leve', texto: 'Diga três coisas que você achou irresistível na outra pessoa hoje.', requisitos: [] },
  { id: 'c003', nivel: 'leve', texto: 'Conte qual foi o momento exato em que você percebeu que estava a fim.', requisitos: [] },
  { id: 'c004', nivel: 'leve', texto: 'Descreva o primeiro beijo de vocês com o máximo de detalhes que conseguir lembrar.', requisitos: [] },
  { id: 'c005', nivel: 'leve', texto: 'Diga uma coisa que você sempre pensou e nunca elogiou em voz alta.', requisitos: [] },
  { id: 'c006', nivel: 'leve', texto: 'Cada um conta a melhor lembrança que tem do último mês juntos.', requisitos: [] },
  { id: 'c007', nivel: 'leve', texto: 'Qual foi a coisa mais corajosa que você já fez por alguém?', requisitos: [] },
  { id: 'c008', nivel: 'leve', texto: 'Se pudesse repetir um dia da vida de vocês dois, qual seria?', requisitos: [] },
  { id: 'c009', nivel: 'leve', texto: 'Qual mania da outra pessoa você acha graça mas nunca admitiu?', requisitos: [] },
  { id: 'c010', nivel: 'leve', texto: 'Massagem nos ombros por 3 minutos. Sem pressa.', requisitos: [] },
  { id: 'c011', nivel: 'leve', texto: 'Escolha uma música que lembra vocês dois e coloque para tocar agora.', requisitos: [] },
  { id: 'c012', nivel: 'leve', texto: 'Façam um brinde. Cada um diz um motivo para comemorar hoje.', requisitos: [] },
  // C013 removida (STATUS = Remover — "sem juntar provas contra você mesmo")
  { id: 'c014', nivel: 'leve', texto: 'Fiquem 2 minutos sem falar. Só se comuniquem por gestos e olhares.', requisitos: [] },
  { id: 'c015', nivel: 'medio', texto: 'Sussurre no ouvido da outra pessoa algo que você gostaria que acontecesse depois.', requisitos: [] },
  { id: 'c016', nivel: 'medio', texto: 'Descreva em voz alta o que mais te atrai no corpo da outra pessoa.', requisitos: [] },
  // TODO (pendência do cliente): confirmar se é "lugar do corpo" ou lugar físico antes de publicar.
  { id: 'c017', nivel: 'medio', texto: 'Qual foi o lugar mais inusitado em que você já quis beijar alguém?', requisitos: [] },
  { id: 'c018', nivel: 'medio', texto: 'Conte uma fantasia sua que a outra pessoa ainda não conhece.', requisitos: [] },
  { id: 'c019', nivel: 'medio', texto: 'O que a outra pessoa faz que te desmonta na hora?', requisitos: [] },
  { id: 'c020', nivel: 'medio', texto: 'Beije a outra pessoa em três lugares diferentes. Sem repetir.', requisitos: [] },
  { id: 'c021', nivel: 'medio', texto: 'Dancem uma música lenta, bem colados, até ela acabar.', requisitos: [] },
  { id: 'c022', nivel: 'medio', texto: 'Massagem nas costas com creme ou óleo por 3 minutos.', requisitos: [] },
  { id: 'c023', nivel: 'medio', texto: 'Escolha uma peça de roupa para a outra pessoa tirar.', requisitos: [] },
  { id: 'c024', nivel: 'medio', texto: 'Beije lentamente onde a outra pessoa apontar.', requisitos: [] },
  { id: 'c025', nivel: 'medio', texto: 'Fiquem 1 minuto sem poder encostar um no outro. Só olhar.', requisitos: [] },
  // TODO (pendência do cliente): possível duplicidade com C034 — cliente comentou "essa não repetiu?" sem decidir.
  { id: 'c026', nivel: 'medio', texto: 'Vendem os olhos da outra pessoa e conduzam ela pela suíte por 2 minutos.', requisitos: [] },
  // C027 removida (STATUS = Remover — a suíte não tem cores de luz diferentes, só intensidades)
  { id: 'c028', nivel: 'picante', texto: 'Uma peça de roupa a menos. Para os dois.', requisitos: [] },
  { id: 'c029', nivel: 'picante', texto: 'Beijo demorado, contando até 30 mentalmente. Sem interromper.', requisitos: [] },
  { id: 'c030', nivel: 'picante', texto: 'Cinco minutos de preliminares. Sem pressa e sem pular etapas.', requisitos: [] },
  { id: 'c031', nivel: 'picante', texto: 'Diga em voz alta o que você quer que aconteça a seguir.', requisitos: [] },
  { id: 'c032', nivel: 'picante', texto: 'Quem tirou a carta comanda. A outra pessoa obedece pelos próximos 3 minutos.', requisitos: [] },
  { id: 'c033', nivel: 'picante', texto: 'Troquem o comando. Quem estava no controle passa a obedecer.', requisitos: [] },
  { id: 'c034', nivel: 'picante', texto: 'Deixe a outra pessoa te guiar de olhos fechados por 2 minutos.', requisitos: [] },
  { id: 'c035', nivel: 'picante', texto: 'Escolham juntos uma fantasia para realizar ainda hoje.', requisitos: [] },
  { id: 'c036', nivel: 'picante', texto: 'O que você sempre quis pedir e nunca teve coragem?', requisitos: [] },
  { id: 'c037', nivel: 'picante', texto: 'Qual foi a vez mais marcante de vocês dois? Conte do seu ponto de vista.', requisitos: [] },

  // ── Suíte — dependem do recurso do quarto ─────────────────
  { id: 'c038', nivel: 'leve', texto: 'Coloque a banheira para encher. Enquanto isso, um retira a roupa do outro de forma sensual.', requisitos: ['banheira'] },
  { id: 'c039', nivel: 'leve', texto: 'Liguem os jatos e fiquem 5 minutos em silêncio, só relaxando.', requisitos: ['hidromassagem'] },
  { id: 'c040', nivel: 'leve', texto: 'Peçam uma bebida gelada pelo #9 e brindem dentro da banheira.', requisitos: ['banheira'] },
  { id: 'c041', nivel: 'leve', texto: 'Quinze minutos de sauna juntos. Celular fica de fora.', requisitos: ['sauna'] },
  { id: 'c042', nivel: 'leve', texto: 'Entrem na banheira e disputem quem fica mais tempo sem rir.', requisitos: ['banheira'] },
  { id: 'c043', nivel: 'leve', texto: 'Cada um escolhe uma música. As próximas duas rodadas têm trilha sonora.', requisitos: ['som_bluetooth'] },
  { id: 'c044', nivel: 'medio', texto: 'Fiquem um minuto olhando o reflexo de vocês dois.', requisitos: ['espelho_teto'] },
  { id: 'c045', nivel: 'medio', texto: 'Peguem algo gelado no frigobar e usem com criatividade.', requisitos: ['frigobar'] },
  { id: 'c046', nivel: 'medio', texto: 'Escolham juntos um clipe na TV e imitem a coreografia.', requisitos: ['tv_smart'] },
  { id: 'c047', nivel: 'picante', texto: 'Descubram juntos duas posições novas na cadeira.', requisitos: ['cadeira_erotica'] },
  { id: 'c048', nivel: 'picante', texto: 'Um minuto de apresentação na barra. Do seu jeito, sem julgamento.', requisitos: ['pole_dance'] },
  { id: 'c049', nivel: 'picante', texto: 'A próxima carta vocês cumprem dentro da banheira.', requisitos: ['banheira'] },

  // ── Cartas dinâmicas — condicionadas ao diferencial da suíte ──
  // Nível é uma decisão nossa (o cliente não especificou): TV entra em
  // "médio" por ser só um estímulo visual; a de garagem entra em
  // "picante" por descrever um ato sexual explícito.
  {
    id: 'c050',
    nivel: 'medio',
    texto: 'Coloquem a TV num canal erótico e assistam por 5 minutos. Peguem uma ideia e reproduzam agora.',
    requisitos: ['tv_erotica'],
  },
  {
    id: 'c051',
    nivel: 'picante',
    texto:
      'Vieram de carro? Vão até ele agora: um de vocês faz sexo oral no outro por 3 minutos ali dentro, depois voltem para a suíte.',
    requisitos: ['garagem_privativa'],
  },
]

export { atendeRequisitos, filtrarPorRecursos }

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
