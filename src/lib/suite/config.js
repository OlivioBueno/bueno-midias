import { servidor } from './supabase'

// Valores usados quando a tabela ainda não foi populada.
export const PADROES = {
  webhook_url: '',
  webhook_secret: '',
  sessao_ttl_horas: '2',
  antispam_minutos: '30',
  notas_detalhadas: 'true',
  convite_google: 'false',
  google_review_url: '',
  politica_url: '',
  versao_app: '1.1.0',
}

// Chaves que o app do hóspede pode conhecer. O resto (url e secret do
// webhook) nunca sai do servidor.
export const CHAVES_PUBLICAS = [
  'sessao_ttl_horas',
  'notas_detalhadas',
  'convite_google',
  'google_review_url',
  'politica_url',
  'versao_app',
]

export async function lerConfig() {
  const { data, error } = await servidor().from('configuracoes').select('chave, valor')
  if (error) throw error
  const mapa = { ...PADROES }
  for (const { chave, valor } of data ?? []) {
    if (valor !== null && valor !== '') mapa[chave] = valor
  }
  return mapa
}

export async function lerConfigPublica() {
  const tudo = await lerConfig()
  return Object.fromEntries(CHAVES_PUBLICAS.map((k) => [k, tudo[k]]))
}

export async function gravarConfig(pares) {
  const linhas = Object.entries(pares).map(([chave, valor]) => ({
    chave,
    valor: valor === null || valor === undefined ? '' : String(valor),
    atualizado_em: new Date().toISOString(),
  }))
  const { error } = await servidor().from('configuracoes').upsert(linhas, { onConflict: 'chave' })
  if (error) throw error
}

export const ehVerdadeiro = (valor) => valor === 'true' || valor === true
