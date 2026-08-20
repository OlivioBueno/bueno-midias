import { servidor } from './supabase'
import { lerConfig } from './config'
import { carimbo } from './datas'

// ─────────────────────────────────────────────────────────────
// Entrega da avaliação para a automação (n8n / Make / Zapier).
//
// Regra de ouro (RF-4.1): a avaliação já está salva no banco antes de
// qualquer tentativa de envio. Webhook fora do ar nunca perde dado.
//
// Tentativas: 1 envio inicial + 3 retentativas com espera de 5s, 30s e
// 5min (RF-4.2). Esgotado isso, a entrega vira `falha_envio` e fica
// aguardando reenvio manual pelo painel.
// ─────────────────────────────────────────────────────────────

const ESPERA_SEGUNDOS = [5, 30, 300]
const MAX_TENTATIVAS = ESPERA_SEGUNDOS.length + 1
const TIMEOUT_MS = 10_000 // RF-4.6

/**
 * Monta o corpo exato da seção 7.3 da especificação.
 * `data`, `hora` e `dia_semana` vão prontos em português para a
 * automação usar direto na mensagem/planilha.
 */
export function montarPayload(avaliacao, config) {
  const quando = carimbo(new Date(avaliacao.recebido_em))

  return {
    evento: 'avaliacao_suite',
    id_avaliacao: avaliacao.id, // RF-4.5 — idempotência
    nome: avaliacao.nome,
    suite: {
      id: avaliacao.suite_id,
      numero: avaliacao.suite_numero,
      nome: avaliacao.suite_nome,
    },
    avaliacao: {
      nota_geral: avaliacao.nota_geral,
      notas_detalhadas: avaliacao.notas_detalhadas ?? {},
    },
    observacao: avaliacao.observacao ?? '',
    ...quando,
    // Divergem quando a avaliação ficou em fila offline: preenchido_em é
    // quando o hóspede respondeu, timestamp_iso é quando o servidor recebeu.
    preenchido_em: avaliacao.preenchido_em
      ? carimbo(new Date(avaliacao.preenchido_em)).timestamp_iso
      : null,
    origem: {
      versao_app: avaliacao.versao_app ?? config.versao_app,
      user_agent: avaliacao.user_agent ?? '',
    },
  }
}

async function registrarTentativa(entregaId, dados) {
  await servidor()
    .from('webhook_tentativas')
    .insert({ entrega_id: entregaId, ...dados })
}

/**
 * Processa UMA entrega. Devolve { ok, status, erro }.
 * `forcar` ignora o teto de tentativas (usado pelo reenvio manual).
 */
export async function processarEntrega(entregaId, { forcar = false } = {}) {
  const db = servidor()
  const config = await lerConfig()

  const { data: entrega, error } = await db
    .from('webhook_entregas')
    .select('*, avaliacoes(*)')
    .eq('id', entregaId)
    .maybeSingle()

  if (error) throw error
  if (!entrega) return { ok: false, erro: 'entrega não encontrada' }
  if (entrega.status === 'enviado') return { ok: true, erro: null }

  if (!config.webhook_url) {
    await db
      .from('webhook_entregas')
      .update({ ultimo_erro: 'webhook_url não configurada no painel' })
      .eq('id', entregaId)
    return { ok: false, erro: 'webhook_url não configurada' }
  }

  const tentativa = entrega.tentativas + 1
  const payload = montarPayload(entrega.avaliacoes, config)

  const controlador = new AbortController()
  const corta = setTimeout(() => controlador.abort(), TIMEOUT_MS)
  const inicio = Date.now()

  let statusHttp = null
  let corpo = null
  let erro = null

  try {
    const resposta = await fetch(config.webhook_url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // RF-4.4 — a automação valida a origem por este header
        ...(config.webhook_secret ? { 'X-Webhook-Secret': config.webhook_secret } : {}),
      },
      body: JSON.stringify(payload),
      signal: controlador.signal,
    })
    statusHttp = resposta.status
    corpo = (await resposta.text()).slice(0, 2000)
    if (!resposta.ok) erro = `HTTP ${statusHttp}`
  } catch (e) {
    erro = e.name === 'AbortError' ? `timeout após ${TIMEOUT_MS / 1000}s` : String(e.message ?? e)
  } finally {
    clearTimeout(corta)
  }

  const duracao = Date.now() - inicio
  await registrarTentativa(entregaId, {
    tentativa,
    status_http: statusHttp,
    corpo_resposta: corpo,
    erro,
    duracao_ms: duracao,
  })

  if (!erro) {
    await db
      .from('webhook_entregas')
      .update({
        status: 'enviado',
        tentativas: tentativa,
        enviado_em: new Date().toISOString(),
        ultimo_status_http: statusHttp,
        ultimo_erro: null,
      })
      .eq('id', entregaId)
    return { ok: true, status: statusHttp, erro: null }
  }

  const esgotou = tentativa >= MAX_TENTATIVAS && !forcar
  const espera = ESPERA_SEGUNDOS[Math.min(tentativa - 1, ESPERA_SEGUNDOS.length - 1)]

  await db
    .from('webhook_entregas')
    .update({
      status: esgotou ? 'falha_envio' : 'pendente',
      tentativas: tentativa,
      ultimo_status_http: statusHttp,
      ultimo_erro: erro,
      proxima_tentativa_em: new Date(Date.now() + espera * 1000).toISOString(),
    })
    .eq('id', entregaId)

  return { ok: false, status: statusHttp, erro }
}

/**
 * Varre a fila e processa o que estiver vencido.
 * Chamada pelo cron (/api/suite/webhooks/processar).
 */
export async function processarFila({ limite = 20 } = {}) {
  const db = servidor()

  const { data: pendentes, error } = await db
    .from('webhook_entregas')
    .select('id, tentativas')
    .eq('status', 'pendente')
    .lte('proxima_tentativa_em', new Date().toISOString())
    .order('proxima_tentativa_em', { ascending: true })
    .limit(limite)

  if (error) throw error

  const resultados = []
  for (const item of pendentes ?? []) {
    // Reserva a linha antes de enviar: se duas execuções do cron se
    // sobrepuserem, só uma consegue o claim e o webhook não recebe duplicata.
    const { data: reservada } = await db
      .from('webhook_entregas')
      .update({ proxima_tentativa_em: new Date(Date.now() + 120_000).toISOString() })
      .eq('id', item.id)
      .eq('tentativas', item.tentativas)
      .eq('status', 'pendente')
      .select('id')

    if (!reservada?.length) continue

    try {
      const r = await processarEntrega(item.id)
      resultados.push({ id: item.id, ...r })
    } catch (e) {
      resultados.push({ id: item.id, ok: false, erro: String(e.message ?? e) })
    }
  }

  return { processadas: resultados.length, resultados }
}
