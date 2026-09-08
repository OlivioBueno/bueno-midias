// ─────────────────────────────────────────────────────────────
// Ritmo do pop-up da Sugestão da Casa: ALEATÓRIO, com guarda-corpos.
//
// A cada 3 jogadas ficou previsível e chato (Olívio, 08/09/2026). Agora:
//   - nunca antes de MINIMO jogadas desde o último pop-up;
//   - a partir daí, cada jogada tem CHANCE de abrir;
//   - nunca depois de MAXIMO jogadas sem pop-up (garante que aparece).
//
// Com CHANCE 0,25 e MINIMO 2, o intervalo médio fica perto de 5 jogadas,
// variando entre 2 e 8. Para mudar o ritmo é só mexer nas constantes.
// ─────────────────────────────────────────────────────────────

export const RITMO_SUGESTOES = { MINIMO: 2, CHANCE: 0.25, MAXIMO: 8 }

/**
 * Decide se esta jogada abre o pop-up.
 * `desdeUltima` = jogadas feitas desde o último pop-up (inclui a atual).
 */
export function deveSugerir(desdeUltima, aleatorio = Math.random, ritmo = RITMO_SUGESTOES) {
  if (desdeUltima < ritmo.MINIMO) return false
  if (desdeUltima >= ritmo.MAXIMO) return true
  return aleatorio() < ritmo.CHANCE
}
