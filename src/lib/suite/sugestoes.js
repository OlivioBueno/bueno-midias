import { filtrarPorRecursos } from './recursos'

// ─────────────────────────────────────────────────────────────
// Conteúdo revisado da aba "Sugestões da Casa" da planilha de aprovação
// do cliente (F3). IDs seguem os da planilha (S001–S012, sem o S011 —
// STATUS = Remover: "não temos isso de Combo do Dia").
//
// `peso` é a chance relativa de a sugestão sair no sorteio ponderado —
// o cliente pediu para usar isso para empurrar o que tem melhor margem.
// `janela` restringe o horário em que a sugestão é elegível (null = a
// qualquer hora).
//
// O cardápio com fotos e preços é fase 2 (depende do cliente); isto é
// só o empurrão de consumo, que já pode ir ao ar.
// ─────────────────────────────────────────────────────────────

export const SUGESTOES = [
  { id: 's001', texto: 'Que tal uma caipirinha para esquentar?', item: 'Caipirinha de Limão', requisitos: [], janela: null, peso: 3 },
  { id: 's002', texto: 'Uma porção de pastéis sortidos cai bem agora.', item: 'Porção de Pastéis Sortidos', requisitos: [], janela: null, peso: 3 },
  { id: 's003', texto: 'Espumante gelado combina demais com hidromassagem.', item: 'Espumante', requisitos: ['hidromassagem'], janela: null, peso: 4 },
  { id: 's004', texto: 'Café da manhã na cama? É só pedir pelo Ramal 9.', item: 'Café da manhã', requisitos: [], janela: { inicio: 6, fim: 11 }, peso: 3 },
  { id: 's005', texto: 'Que tal um ataque a nossa Bomboniere agora?', item: 'Bomboniere', requisitos: [], janela: null, peso: 2 },
  { id: 's006', texto: 'Água gelada também é cuidado. Peça uma.', item: 'Água mineral', requisitos: [], janela: null, peso: 1 },
  { id: 's007', texto: 'Uma batatinha frita bem gostosa para acompanhar a conversa.', item: 'Porção de Batata Frita', requisitos: [], janela: null, peso: 2 },
  { id: 's008', texto: 'Gin tônica bem gelado para renovar o clima.', item: 'Gin Tônica', requisitos: [], janela: null, peso: 3 },
  { id: 's009', texto: 'Alguém aqui falou "Pizza"??', item: 'Pizza', requisitos: [], janela: null, peso: 2 },
  { id: 's010', texto: 'Champanhe na banheira é clichê porque funciona.', item: 'Champanhe', requisitos: ['hidromassagem'], janela: null, peso: 4 },
  // s011 removida (STATUS = Remover — "não temos isso de Combo do Dia")
  { id: 's012', texto: 'Energético para quem vai esquecer do horário hoje.', item: 'Energético', requisitos: [], janela: null, peso: 2 },
]

function dentroDaJanela(janela, agora = new Date()) {
  if (!janela) return true
  const hora = agora.getHours()
  const { inicio, fim } = janela
  return inicio <= fim ? hora >= inicio && hora < fim : hora >= inicio || hora < fim
}

export function sugestoesDaSuite(recursos, agora = new Date()) {
  return filtrarPorRecursos(SUGESTOES, recursos).filter((s) => dentroDaJanela(s.janela, agora))
}

/** Sorteio ponderado por `peso` — nunca repete a sugestão imediatamente anterior. */
export function sortearSugestao(lista, atualId = null) {
  if (lista.length === 0) return null
  const candidatos = lista.length > 1 ? lista.filter((s) => s.id !== atualId) : lista
  const total = candidatos.reduce((soma, s) => soma + s.peso, 0)
  let alvo = Math.random() * total
  for (const s of candidatos) {
    alvo -= s.peso
    if (alvo <= 0) return s
  }
  return candidatos[candidatos.length - 1]
}
