import { CARTAS } from './cartas.js'
import { filtrarConteudo } from './filtro.js'

// Verdade ou Desejo usa SÓ o baralho aprovado: "Verdade" tira das cartas
// de categoria Verdade; "Desejo" tira das cartas de Ação, Desafio e
// Suíte. Tudo filtrado por suíte + nível como no baralho.
export const CATEGORIAS_DESEJO = ['Ação', 'Desafio', 'Suíte']

export function separarVerdadeDesejo(suite, nivel) {
  const cartas = filtrarConteudo(CARTAS, suite, { nivel })
  return {
    verdades: cartas.filter((c) => c.categoria === 'Verdade'),
    desejos: cartas.filter((c) => CATEGORIAS_DESEJO.includes(c.categoria)),
  }
}
