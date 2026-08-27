import { filtrarPorRecursos } from './recursos'

// ─────────────────────────────────────────────────────────────
// Conteúdo revisado da aba "Instruções de Uso" da planilha de aprovação
// do cliente (F2). IDs seguem os da planilha (I001–I016).
//
// Duas pendências do cliente ainda em aberto (o texto abaixo evita
// inventar o dado que falta):
//   - I010: o comentário do cliente só confirmou a frase de higienização,
//     não informou o peso máximo suportado pela cadeira erótica.
//   - I014: o comentário do cliente não listou as formas de pagamento
//     aceitas — o texto original tinha [FORMAS DE PAGAMENTO] em aberto.
//
// Mesma filtragem por recurso da suíte usada no baralho: requisitos
// vazio = aparece para qualquer suíte.
// ─────────────────────────────────────────────────────────────

export const INSTRUCOES = [
  {
    id: 'i001',
    categoria: 'Pedidos',
    titulo: 'Precisa falar conosco?',
    texto: 'Através do telefone da sua suíte, disque "9" para falar com a nossa recepção.',
    requisitos: [],
  },
  {
    id: 'i002',
    categoria: 'Banheira',
    titulo: 'Como encher a banheira',
    texto:
      '1. Feche o ralo. 2. Abra as duas torneiras juntas. 3. O tempo médio de enchimento varia conforme o tamanho da banheira. 4. A temperatura ideal fica entre 37 e 39 graus. 5. O nível ideal de água é até sobrepor os jatos — cuidado para não encher demais e a água transbordar ao entrar na banheira.',
    requisitos: ['banheira'],
  },
  {
    id: 'i003',
    categoria: 'Banheira',
    titulo: 'Como ligar a hidromassagem',
    texto:
      'Com a banheira cheia acima do nível dos jatos, aperte o botão na borda. Nunca ligue os jatos com a banheira vazia.',
    requisitos: ['hidromassagem'],
  },
  {
    id: 'i004',
    categoria: 'Banheira',
    titulo: 'O que não colocar na água',
    texto:
      'Evite sabonete líquido comum, óleo corporal e espuma de banho não indicada — eles danificam o sistema de jatos. Não entre com comida e cuidado para não derramar bebidas na água.',
    requisitos: ['hidromassagem'],
  },
  {
    id: 'i005',
    categoria: 'Sauna',
    titulo: 'Como usar a sauna',
    texto:
      'Ligue o painel e aguarde de 10 a 15 minutos para aquecer. Recomendamos sessões de até 15 minutos, com hidratação antes e depois.',
    requisitos: ['sauna'],
  },
  {
    id: 'i006',
    categoria: 'Climatização',
    titulo: 'Ar-condicionado',
    texto:
      'Use o controle sobre a cabeceira. Ao ligar o aparelho, aguarde alguns instantes para o início do funcionamento. Temperatura sugerida: 23 graus. Mantenha portas e janelas fechadas para melhor rendimento do aparelho.',
    requisitos: [],
  },
  {
    id: 'i007',
    categoria: 'Áudio e Vídeo',
    titulo: 'Conectar o som Bluetooth',
    texto: 'Ative o Bluetooth do celular, procure a rede e conecte. Não precisa de senha.',
    requisitos: ['som_bluetooth'],
  },
  {
    id: 'i008',
    categoria: 'Áudio e Vídeo',
    titulo: 'Usar a TV e o streaming',
    texto:
      'Ligue pelo controle e escolha o aplicativo na tela inicial. Em caso de não funcionamento, certifique-se de que a rede Wi-Fi está conectada (Rede: Cliente · Senha: Viva1800).',
    requisitos: ['tv_smart'],
  },
  {
    id: 'i009',
    categoria: 'Iluminação',
    titulo: 'Ajustar a intensidade das luzes',
    texto: 'Use o painel ao lado da cama ou segure os interruptores do quarto para ajustar a intensidade.',
    requisitos: ['luz_rgb'],
  },
  {
    id: 'i010',
    categoria: 'Cadeira',
    titulo: 'Como usar a cadeira',
    texto:
      'A cadeira suporta até [peso máximo a confirmar com o estabelecimento]. Os apoios laterais são reguláveis. Higienizamos a peça entre cada hóspede.',
    requisitos: ['cadeira_erotica'],
  },
  {
    id: 'i011',
    categoria: 'Pole dance',
    titulo: 'Antes de usar a barra',
    texto: 'A barra está fixada do chão ao teto e suporta até 80 kg. Não use com as mãos oleosas nem com calçado.',
    requisitos: ['pole_dance'],
  },
  {
    id: 'i012',
    categoria: 'Consumo',
    titulo: 'Como funciona o frigobar',
    texto:
      'Tudo o que for consumido é registrado e cobrado no check-out. Precisando de reposição, disque "9" e solicite à recepção.',
    requisitos: ['frigobar'],
  },
  {
    id: 'i013',
    categoria: 'Wi-Fi',
    titulo: 'Conectar à internet',
    texto: 'Rede: Cliente · Senha: Viva1800. Se cair, desligue e ligue o Wi-Fi do aparelho antes de chamar a recepção.',
    requisitos: [],
  },
  {
    id: 'i014',
    categoria: 'Saída',
    titulo: 'Check-out e pagamento',
    texto:
      'Os pernoites duram 12 horas a partir da entrada do hóspede. Para pedir a conta ou agilizar o check-out, disque "9" e avise a recepção que está de saída.',
    requisitos: [],
  },
  {
    id: 'i015',
    categoria: 'Emergência',
    titulo: 'Se algo não funcionar',
    texto: 'Disque "9" e descreva o problema. Nossa recepção está pronta para auxiliar.',
    requisitos: [],
  },
  {
    id: 'i016',
    categoria: 'Café da manhã',
    titulo: 'Como funciona o café cortesia?',
    texto: 'Basta solicitar junto à recepção (ramal 9).',
    requisitos: [],
  },
]

export function instrucoesDaSuite(recursos) {
  return filtrarPorRecursos(INSTRUCOES, recursos)
}
