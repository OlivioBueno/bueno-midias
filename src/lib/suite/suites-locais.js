import { SUITES, buscarSuite } from '@/lib/conteudo/suites'

// ─────────────────────────────────────────────────────────────
// Fallback sem banco para o app /suite.
//
// Quando o Supabase não está configurado (sem .env.local) ou a tabela
// `suites` ainda está vazia, o seletor ficava em branco. Aqui as 40
// suítes reais do briefing (src/lib/conteudo/suites.js) são adaptadas
// ao formato que o /suite espera: `recursos` como objeto { chave: true }
// e `numero` como string.
// ─────────────────────────────────────────────────────────────

function adaptar(s) {
  return {
    id: `local-${s.numero}`,
    numero: String(s.numero),
    nome: s.categoria === 'Suíte' ? 'Suíte' : `Suíte ${s.categoria}`,
    categoria: s.categoria,
    ativo: true,
    ordem: s.numero,
    recursos: Object.fromEntries(s.recursos.map((r) => [r, true])),
    local: true,
  }
}

export const SUITES_LOCAIS = SUITES.map(adaptar)

export function suiteLocal(numero) {
  const s = buscarSuite(numero)
  return s ? adaptar(s) : null
}
