// ─────────────────────────────────────────────────────────────
// Instruções de Uso (briefing, seção 9.3). Fonte: aba "Instruções de
// Uso" da planilha, STATUS do cliente aplicado.
//
// Regras globais (seção 10): sempre "Ramal 9" / "disque 9", nunca "#9".
// Wi-Fi: rede Cliente, senha Viva1800. Pernoite: 12 h a partir da entrada.
// Não são sorteadas — viram a lista "Como usar sua suíte", filtrada.
// ─────────────────────────────────────────────────────────────

export const INSTRUCOES = [
  { id: 'I001', categoria: 'Pedidos', titulo: 'Precisa falar conosco?', texto: 'Através do telefone da sua suíte, disque 9 para falar com a nossa recepção. Vale para comida, bebida, toalha extra ou qualquer dúvida.', requisitos: [] },
  { id: 'I002', categoria: 'Banheira', titulo: 'Como encher a banheira', texto: '1. Feche o ralo. 2. Abra as duas torneiras juntas. 3. O tempo médio de enchimento varia conforme o tamanho da banheira. 4. A temperatura ideal fica entre 37 e 39 graus. 5. O nível ideal de água é até sobrepor os jatos. Cuidado para não encher demais e a água transbordar ao entrar na banheira.', requisitos: ['banheira'] },
  { id: 'I003', categoria: 'Banheira', titulo: 'Como ligar a hidromassagem', texto: 'Com a banheira cheia acima do nível dos jatos, aperte o botão na borda. Nunca ligue os jatos com a banheira vazia.', requisitos: ['hidromassagem'] },
  { id: 'I004', categoria: 'Banheira', titulo: 'O que não colocar na água', texto: 'Evite sabonete líquido comum, óleo corporal e espuma de banho não indicada — eles danificam o sistema de jatos. Não entre com comida e cuidado para não derramar bebidas na água.', requisitos: ['hidromassagem'] },
  { id: 'I005', categoria: 'Sauna', titulo: 'Como usar a sauna', texto: 'Ligue o painel e aguarde de 10 a 15 minutos para aquecer. Recomendamos sessões de até 15 minutos, com hidratação antes e depois.', requisitos: ['sauna'] },
  { id: 'I006', categoria: 'Climatização', titulo: 'Ar-condicionado', texto: 'Ao ligar o aparelho, aguarde alguns instantes para início de funcionamento. Ajuste de temperatura sugerida de 23 graus. Mantenha portas e janelas fechadas para melhor rendimento do aparelho.', requisitos: [] },
  { id: 'I007', categoria: 'Áudio e Vídeo', titulo: 'Conectar o som Bluetooth', texto: 'Ative o Bluetooth do celular, procure a rede e conecte. Não precisa de senha.', requisitos: ['som_bluetooth'] },
  { id: 'I008', categoria: 'Áudio e Vídeo', titulo: 'Usar a TV e o streaming', texto: 'Ligue pelo controle e escolha o aplicativo na tela inicial. As contas já estão logadas — não é preciso inserir dados pessoais. Em caso de não funcionamento, certifique-se que a rede Wi-Fi está conectada. (Rede: Cliente / Senha: Viva1800)', requisitos: ['tv_smart'] },
  { id: 'I009', categoria: 'Iluminação', titulo: 'Ajustar a intensidade das luzes', texto: 'Use o painel ao lado da cama ou segure os interruptores do quarto para ajustar a intensidade. Válido para todas as suítes Viva / Viva Hidro / Viva Super Luxo / Viva Lounge e Viva SPA.', requisitos: ['cenas_iluminacao'] },
  { id: 'I010', categoria: 'Cadeira', titulo: 'Como usar a cadeira', texto: 'Os apoios laterais são reguláveis. Higienizamos a peça entre cada hóspede.', requisitos: ['cadeira_erotica'] },
  { id: 'I011', categoria: 'Pole dance', titulo: 'Antes de usar a barra', texto: 'A barra está fixada do chão ao teto e suporta até 80 kg. Não use com as mãos oleosas nem com calçado.', requisitos: ['pole_dance'] },
  { id: 'I012', categoria: 'Consumo', titulo: 'Como funciona o frigobar', texto: 'Tudo o que for consumido é registrado e cobrado no check-out. Necessitando de reposição, disque 9 e solicite para a Recepção.', requisitos: ['frigobar'] },
  { id: 'I013', categoria: 'Wi-Fi', titulo: 'Conectar à internet', texto: 'Rede: Cliente. Senha: Viva1800. Se cair, desligue e ligue o Wi-Fi do aparelho antes de chamar a recepção.', requisitos: [] },
  { id: 'I014', categoria: 'Saída', titulo: 'Check-out e pagamento', texto: 'Nossos pernoites duram 12 horas a partir da entrada do hóspede. Para agilizar seu check-out, avise a recepção que está de saída.', requisitos: [] },
  { id: 'I015', categoria: 'Emergência', titulo: 'Se algo não funcionar', texto: 'Disque 9 e descreva o problema. Nossa recepção está pronta para auxiliar.', requisitos: [] },
  { id: 'I016', categoria: 'Café da Manhã', titulo: 'Como funciona o café cortesia?', texto: 'Basta solicitar junto da Recepção (Ramal 9).', requisitos: [] },
]
