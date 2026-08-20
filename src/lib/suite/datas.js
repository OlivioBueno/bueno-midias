// ─────────────────────────────────────────────────────────────
// Toda formatação de data/hora do produto acontece aqui, sempre no
// fuso America/Sao_Paulo e sempre a partir de um Date gerado no
// servidor (RF-7.2). O relógio do celular do hóspede nunca é fonte
// de verdade — ele só entra como `preenchido_em`, informativo.
// ─────────────────────────────────────────────────────────────

export const FUSO = 'America/Sao_Paulo'

const DIAS = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
]

function partes(data) {
  const fmt = new Intl.DateTimeFormat('pt-BR', {
    timeZone: FUSO,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    weekday: 'long',
  })
  const mapa = {}
  for (const p of fmt.formatToParts(data)) mapa[p.type] = p.value
  // hour12:false pode devolver "24" à meia-noite em alguns runtimes
  if (mapa.hour === '24') mapa.hour = '00'
  return mapa
}

// Offset real do fuso naquele instante (ex.: "-03:00").
// Calculado, não fixo — se o horário de verão voltar, continua correto.
function offset(data) {
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: FUSO, timeZoneName: 'longOffset' })
  const nome = fmt.formatToParts(data).find((p) => p.type === 'timeZoneName')?.value ?? 'GMT-03:00'
  const bruto = nome.replace('GMT', '').trim()
  if (!bruto) return '+00:00'
  return bruto.length === 3 ? `${bruto}:00` : bruto // "-3" → "-3:00"
}

/**
 * Devolve o bloco de data/hora já pronto para o payload do webhook,
 * com os campos em português para a automação usar sem tratar nada.
 */
export function carimbo(data = new Date()) {
  const p = partes(data)
  return {
    data: `${p.day}/${p.month}/${p.year}`,
    hora: `${p.hour}:${p.minute}`,
    dia_semana: DIAS[new Date(`${p.year}-${p.month}-${p.day}T12:00:00Z`).getUTCDay()],
    timestamp_iso: `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${offset(data)}`,
  }
}

/** "19/08/2026 às 23:41" — para telas do painel. */
export function dataHoraLegivel(entrada) {
  if (!entrada) return '—'
  const p = partes(new Date(entrada))
  return `${p.day}/${p.month}/${p.year} às ${p.hour}:${p.minute}`
}

/** "19/08/2026" — para filtros e CSV. */
export function dataLegivel(entrada) {
  if (!entrada) return '—'
  const p = partes(new Date(entrada))
  return `${p.day}/${p.month}/${p.year}`
}
