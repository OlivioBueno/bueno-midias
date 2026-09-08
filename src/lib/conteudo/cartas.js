// ─────────────────────────────────────────────────────────────
// Cartas do Jogo (briefing, seção 9.1). Fonte: aba "Cartas do Jogo" da
// planilha, com o STATUS do cliente já aplicado.
//
// Removidas (não incluir): C013 (foto — vetada) e C027 (cores de luz —
// recurso inexistente).
//
// Pendências abertas (seção 14) — o texto fica como está até o cliente
// responder; é só editar aqui:
//   P2  C017: "lugar mais inusitado" é lugar do corpo ou local físico?
//   P3  C026 x C034: possível duplicidade; decidir se uma sai.
//
// `requisitos` vazio = aparece em qualquer suíte.
// ─────────────────────────────────────────────────────────────

export const NIVEIS = ['leve', 'medio', 'picante']

export const CATEGORIAS_CARTA = ['Conexão', 'Verdade', 'Ação', 'Desafio', 'Suíte']

export const CARTAS = [
  { id: 'C001', categoria: 'Conexão', nivel: 'leve', texto: 'Olhem nos olhos um do outro por 30 segundos, sem falar nada.', requisitos: [], tempoSugerido: '30 s' },
  { id: 'C002', categoria: 'Conexão', nivel: 'leve', texto: 'Diga três coisas que você achou irresistível na outra pessoa hoje.', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C003', categoria: 'Conexão', nivel: 'leve', texto: 'Conte qual foi o momento exato em que você percebeu que estava a fim.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C004', categoria: 'Conexão', nivel: 'leve', texto: 'Descreva o primeiro beijo de vocês com o máximo de detalhes que conseguir lembrar.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C005', categoria: 'Conexão', nivel: 'leve', texto: 'Diga uma coisa que você sempre pensou e nunca elogiou em voz alta.', requisitos: [], tempoSugerido: '1 min' },
  { id: 'C006', categoria: 'Conexão', nivel: 'leve', texto: 'Cada um conta a melhor lembrança que tem do último mês juntos.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C007', categoria: 'Verdade', nivel: 'leve', texto: 'Qual foi a coisa mais corajosa que você já fez por alguém?', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C008', categoria: 'Verdade', nivel: 'leve', texto: 'Se pudesse repetir um dia da vida de vocês dois, qual seria?', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C009', categoria: 'Verdade', nivel: 'leve', texto: 'Qual mania da outra pessoa você acha graça mas nunca admitiu?', requisitos: [], tempoSugerido: '1 min' },
  { id: 'C010', categoria: 'Ação', nivel: 'leve', texto: 'Massagem nos ombros por 3 minutos. Sem pressa.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C011', categoria: 'Ação', nivel: 'leve', texto: 'Escolha uma música que lembra vocês dois e coloque para tocar agora.', requisitos: ['som_bluetooth'], tempoSugerido: '5 min' },
  { id: 'C012', categoria: 'Ação', nivel: 'leve', texto: 'Façam um brinde. Cada um diz um motivo para comemorar hoje.', requisitos: [], tempoSugerido: '2 min' },
  // C013 removida (STATUS = Remover — carta de foto, vetada pelo cliente)
  { id: 'C014', categoria: 'Desafio', nivel: 'leve', texto: 'Fiquem 2 minutos sem falar. Só se comuniquem por gestos e olhares.', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C015', categoria: 'Conexão', nivel: 'medio', texto: 'Sussurre no ouvido da outra pessoa algo que você gostaria que acontecesse depois.', requisitos: [], tempoSugerido: '1 min' },
  { id: 'C016', categoria: 'Conexão', nivel: 'medio', texto: 'Descreva em voz alta o que mais te atrai no corpo da outra pessoa.', requisitos: [], tempoSugerido: '2 min' },
  // P2 — cliente perguntou: lugar do corpo ou local físico? Confirmar texto final.
  { id: 'C017', categoria: 'Verdade', nivel: 'medio', texto: 'Qual foi o lugar mais inusitado em que você já quis beijar alguém?', requisitos: [], tempoSugerido: '2 min', pendencia: 'P2' },
  { id: 'C018', categoria: 'Verdade', nivel: 'medio', texto: 'Conte uma fantasia sua que a outra pessoa ainda não conhece.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C019', categoria: 'Verdade', nivel: 'medio', texto: 'O que a outra pessoa faz que te desmonta na hora?', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C020', categoria: 'Ação', nivel: 'medio', texto: 'Beije a outra pessoa em três lugares diferentes. Sem repetir.', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C021', categoria: 'Ação', nivel: 'medio', texto: 'Dancem uma música lenta, bem colados, até ela acabar.', requisitos: ['som_bluetooth'], tempoSugerido: '4 min' },
  { id: 'C022', categoria: 'Ação', nivel: 'medio', texto: 'Massagem nas costas com creme ou óleo por 3 minutos.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C023', categoria: 'Ação', nivel: 'medio', texto: 'Escolha uma peça de roupa para a outra pessoa tirar.', requisitos: [], tempoSugerido: '1 min' },
  { id: 'C024', categoria: 'Ação', nivel: 'medio', texto: 'Beije lentamente onde a outra pessoa apontar.', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C025', categoria: 'Desafio', nivel: 'medio', texto: 'Fiquem 1 minuto sem poder encostar um no outro. Só olhar.', requisitos: [], tempoSugerido: '1 min' },
  // P3 — possível duplicidade com C034.
  { id: 'C026', categoria: 'Desafio', nivel: 'medio', texto: 'Vende os olhos da outra pessoa e conduza ela pela suíte por 2 minutos.', requisitos: [], tempoSugerido: '2 min', pendencia: 'P3' },
  // C027 removida (STATUS = Remover — cores de luz não existem, só intensidade)
  { id: 'C028', categoria: 'Ação', nivel: 'picante', texto: 'Uma peça de roupa a menos. Para os dois.', requisitos: [], tempoSugerido: '1 min' },
  { id: 'C029', categoria: 'Ação', nivel: 'picante', texto: 'Beijo demorado, contando até 30 mentalmente. Sem interromper.', requisitos: [], tempoSugerido: '1 min' },
  { id: 'C030', categoria: 'Ação', nivel: 'picante', texto: 'Cinco minutos de preliminares. Sem pressa e sem pular etapas.', requisitos: [], tempoSugerido: '5 min' },
  { id: 'C031', categoria: 'Ação', nivel: 'picante', texto: 'Diga em voz alta o que você quer que aconteça a seguir.', requisitos: [], tempoSugerido: '1 min' },
  { id: 'C032', categoria: 'Desafio', nivel: 'picante', texto: 'Quem tirou a carta comanda. A outra pessoa obedece pelos próximos 3 minutos.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C033', categoria: 'Desafio', nivel: 'picante', texto: 'Troquem o comando. Quem estava no controle passa a obedecer.', requisitos: [], tempoSugerido: '3 min' },
  // P3 — possível duplicidade com C026.
  { id: 'C034', categoria: 'Desafio', nivel: 'picante', texto: 'Deixe a outra pessoa te guiar de olhos fechados por 2 minutos.', requisitos: [], tempoSugerido: '2 min', pendencia: 'P3' },
  { id: 'C035', categoria: 'Desafio', nivel: 'picante', texto: 'Escolham juntos uma fantasia para realizar ainda hoje.', requisitos: [], tempoSugerido: '3 min' },
  { id: 'C036', categoria: 'Verdade', nivel: 'picante', texto: 'O que você sempre quis pedir e nunca teve coragem?', requisitos: [], tempoSugerido: '2 min' },
  { id: 'C037', categoria: 'Verdade', nivel: 'picante', texto: 'Qual foi a vez mais marcante de vocês dois? Conte do seu ponto de vista.', requisitos: [], tempoSugerido: '3 min' },

  // ── Cartas de Suíte — dependem do recurso do quarto ───────
  { id: 'C038', categoria: 'Suíte', nivel: 'leve', texto: 'Coloque a banheira para encher. Enquanto isso, um retira a roupa do outro de forma sensual.', requisitos: ['banheira'], tempoSugerido: '12 min' },
  { id: 'C039', categoria: 'Suíte', nivel: 'leve', texto: 'Liguem os jatos e fiquem 5 minutos em silêncio, só relaxando.', requisitos: ['hidromassagem'], tempoSugerido: '5 min' },
  { id: 'C040', categoria: 'Suíte', nivel: 'leve', texto: 'Peçam uma bebida gelada pelo Ramal 9 e brindem dentro da banheira.', requisitos: ['banheira'], tempoSugerido: '10 min' },
  { id: 'C041', categoria: 'Suíte', nivel: 'leve', texto: 'Quinze minutos de sauna juntos. Celular fica de fora.', requisitos: ['sauna'], tempoSugerido: '15 min' },
  { id: 'C042', categoria: 'Suíte', nivel: 'leve', texto: 'Entrem na banheira e disputem quem fica mais tempo sem rir.', requisitos: ['banheira'], tempoSugerido: '5 min' },
  { id: 'C043', categoria: 'Suíte', nivel: 'leve', texto: 'Cada um escolhe uma música. As próximas duas rodadas têm trilha sonora.', requisitos: ['som_bluetooth'], tempoSugerido: '1 min' },
  { id: 'C044', categoria: 'Suíte', nivel: 'medio', texto: 'Fiquem um minuto olhando o reflexo de vocês dois.', requisitos: ['espelho_teto'], tempoSugerido: '1 min' },
  { id: 'C045', categoria: 'Suíte', nivel: 'medio', texto: 'Peguem algo gelado no frigobar e usem com criatividade.', requisitos: ['frigobar'], tempoSugerido: '3 min' },
  { id: 'C046', categoria: 'Suíte', nivel: 'medio', texto: 'Escolham juntos um clipe na TV e imitem a coreografia.', requisitos: ['tv_smart'], tempoSugerido: '4 min' },
  { id: 'C047', categoria: 'Suíte', nivel: 'picante', texto: 'Descubram juntos duas posições novas na cadeira.', requisitos: ['cadeira_erotica'], tempoSugerido: '5 min' },
  { id: 'C048', categoria: 'Suíte', nivel: 'picante', texto: 'Um minuto de apresentação na barra. Do seu jeito, sem julgamento.', requisitos: ['pole_dance'], tempoSugerido: '1 min' },
  { id: 'C049', categoria: 'Suíte', nivel: 'picante', texto: 'A próxima carta vocês cumprem dentro da banheira.', requisitos: ['banheira'], tempoSugerido: '5 min' },
]
