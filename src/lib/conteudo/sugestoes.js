// ─────────────────────────────────────────────────────────────
// Sugestões da Casa (briefing, seção 9.2). Fonte: aba "Sugestões da
// Casa" da planilha, STATUS do cliente aplicado.
//
// Removida (não incluir): S011 ("Combo do dia" — não existe).
//
// `peso` 1–5: chance relativa no sorteio (5 sai 5x mais que 1).
// `janelaHorario`: "qualquer" ou { inicio: "HH:MM", fim: "HH:MM" },
// comparado com o horário do dispositivo.
// ─────────────────────────────────────────────────────────────

export const SUGESTOES = [
  { id: 'S001', texto: 'Que tal uma caipirinha para esquentar?', itemCardapio: 'Caipirinha de Limão', requisitos: [], janelaHorario: 'qualquer', peso: 3 },
  { id: 'S002', texto: 'Uma porção de pastéis sortidos cai bem agora.', itemCardapio: 'Porção de Pastéis Sortidos', requisitos: [], janelaHorario: 'qualquer', peso: 3 },
  { id: 'S003', texto: 'Espumante gelado combina demais com hidromassagem.', itemCardapio: 'Espumante', requisitos: ['hidromassagem'], janelaHorario: 'qualquer', peso: 4 },
  { id: 'S004', texto: 'Café da manhã na cama? É só pedir pelo Ramal 9.', itemCardapio: 'Café da manhã', requisitos: [], janelaHorario: { inicio: '06:00', fim: '11:00' }, peso: 3 },
  { id: 'S005', texto: 'Que tal um ataque à nossa bomboniere agora?', itemCardapio: 'Bomboniere', requisitos: [], janelaHorario: 'qualquer', peso: 2 },
  { id: 'S006', texto: 'Água gelada também é cuidado. Peça uma.', itemCardapio: 'Água mineral', requisitos: [], janelaHorario: 'qualquer', peso: 1 },
  { id: 'S007', texto: 'Uma batatinha frita bem gostosa para acompanhar a conversa.', itemCardapio: 'Porção de Batata Frita', requisitos: [], janelaHorario: 'qualquer', peso: 2 },
  { id: 'S008', texto: 'Gin tônica bem gelado para renovar o clima.', itemCardapio: 'Gin Tônica', requisitos: [], janelaHorario: 'qualquer', peso: 3 },
  { id: 'S009', texto: 'Alguém aqui falou "pizza"?', itemCardapio: 'Pizza', requisitos: [], janelaHorario: 'qualquer', peso: 2 },
  { id: 'S010', texto: 'Champanhe na banheira é clichê porque funciona.', itemCardapio: 'Champanhe', requisitos: ['hidromassagem'], janelaHorario: 'qualquer', peso: 4 },
  // S011 removida (STATUS = Remover — "Combo do dia" não existe)
  { id: 'S012', texto: 'Energético para quem vai esquecer do horário hoje.', itemCardapio: 'Energético', requisitos: [], janelaHorario: 'qualquer', peso: 2 },
]
