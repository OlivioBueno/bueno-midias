'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  RefreshCw,
  Download,
  Send,
  ChevronDown,
  Star,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react'
import { dataHoraLegivel } from '@/lib/suite/datas'

// ─────────────────────────────────────────────────────────────
// F6 — Avaliações: listar, filtrar, exportar CSV, ver o log de
// entrega do webhook e reenviar manualmente (RF-4.2 e RF-4.7).
// ─────────────────────────────────────────────────────────────

const SELO = {
  enviado: { texto: 'Enviado', cor: 'text-emerald-300 bg-emerald-950/60 border-emerald-900', Icone: CheckCircle2 },
  pendente: { texto: 'Na fila', cor: 'text-amber-300 bg-amber-950/60 border-amber-900', Icone: Clock },
  falha_envio: { texto: 'Falhou', cor: 'text-red-300 bg-red-950/60 border-red-900', Icone: XCircle },
}

function entregaDe(avaliacao) {
  const e = avaliacao.webhook_entregas
  return Array.isArray(e) ? e[0] : e
}

function Estrelas({ nota }) {
  return (
    <span className="flex gap-0.5" aria-label={`${nota} de 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-4 w-4 ${n <= nota ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`}
          aria-hidden
        />
      ))}
    </span>
  )
}

function Log({ avaliacaoId }) {
  const [dados, setDados] = useState(null)

  useEffect(() => {
    fetch(`/api/suite/avaliacoes/${avaliacaoId}/tentativas`)
      .then((r) => r.json())
      .then(setDados)
      .catch(() => setDados({ tentativas: [] }))
  }, [avaliacaoId])

  if (!dados) return <p className="p-4 text-sm text-slate-500">Carregando log...</p>
  if (!dados.tentativas?.length) {
    return <p className="p-4 text-sm text-slate-500">Nenhuma tentativa registrada ainda.</p>
  }

  return (
    <table className="w-full text-left text-xs">
      <thead className="text-slate-500">
        <tr>
          <th className="px-4 py-2 font-medium">Quando</th>
          <th className="px-4 py-2 font-medium">Tentativa</th>
          <th className="px-4 py-2 font-medium">HTTP</th>
          <th className="px-4 py-2 font-medium">Duração</th>
          <th className="px-4 py-2 font-medium">Resposta / erro</th>
        </tr>
      </thead>
      <tbody className="text-slate-300">
        {dados.tentativas.map((t) => (
          <tr key={t.id} className="border-t border-slate-800">
            <td className="whitespace-nowrap px-4 py-2">{dataHoraLegivel(t.criado_em)}</td>
            <td className="px-4 py-2">#{t.tentativa}</td>
            <td className="px-4 py-2">{t.status_http ?? '—'}</td>
            <td className="px-4 py-2">{t.duracao_ms}ms</td>
            <td className="max-w-md truncate px-4 py-2 text-slate-400">
              {t.erro ?? t.corpo_resposta ?? '—'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Avaliacoes() {
  const [dados, setDados] = useState(null)
  const [filtros, setFiltros] = useState({ suite: '', nota: '', de: '', ate: '' })
  const [aberta, setAberta] = useState(null)
  const [reenviando, setReenviando] = useState(null)
  const [aviso, setAviso] = useState(null)

  const parametros = useCallback(() => {
    const p = new URLSearchParams()
    for (const [k, v] of Object.entries(filtros)) if (v) p.set(k, v)
    return p
  }, [filtros])

  const carregar = useCallback(async () => {
    setDados(null)
    const r = await fetch(`/api/suite/avaliacoes?${parametros()}`)
    setDados(r.ok ? await r.json() : { avaliacoes: [], total: 0 })
  }, [parametros])

  useEffect(() => {
    carregar()
  }, [carregar])

  async function processarFila() {
    setAviso('Processando fila...')
    const r = await fetch('/api/suite/webhooks/processar', { method: 'POST' })
    const d = await r.json().catch(() => ({}))
    setAviso(r.ok ? `${d.processadas ?? 0} entrega(s) processada(s).` : d.erro ?? 'Falhou.')
    carregar()
  }

  async function reenviar(id) {
    setReenviando(id)
    const r = await fetch(`/api/suite/avaliacoes/${id}/reenviar`, { method: 'POST' })
    const d = await r.json().catch(() => ({}))
    setAviso(r.ok ? 'Reenviado com sucesso.' : `Falhou: ${d.erro ?? 'erro desconhecido'}`)
    setReenviando(null)
    carregar()
  }

  const lista = dados?.avaliacoes ?? []
  const media = lista.length
    ? (lista.reduce((s, a) => s + a.nota_geral, 0) / lista.length).toFixed(1)
    : '—'

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Avaliações</h1>
          <p className="text-sm text-slate-500">
            {dados ? `${dados.total} no filtro atual · média ${media}` : 'Carregando...'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={processarFila}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 px-4 text-sm text-slate-300 hover:border-slate-500 hover:text-white"
          >
            <RefreshCw className="h-4 w-4" aria-hidden />
            Processar fila
          </button>
          <a
            href={`/api/suite/avaliacoes/exportar?${parametros()}`}
            className="flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-500 px-4 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            <Download className="h-4 w-4" aria-hidden />
            Exportar CSV
          </a>
        </div>
      </div>

      {aviso && (
        <p className="mb-4 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-300">
          {aviso}
        </p>
      )}

      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        <input
          value={filtros.suite}
          onChange={(e) => setFiltros({ ...filtros, suite: e.target.value })}
          placeholder="Suíte"
          className="min-h-[44px] rounded-lg border border-slate-800 bg-slate-900 px-3 text-sm text-white placeholder:text-slate-600"
        />
        <select
          value={filtros.nota}
          onChange={(e) => setFiltros({ ...filtros, nota: e.target.value })}
          className="min-h-[44px] rounded-lg border border-slate-800 bg-slate-900 px-3 text-sm text-white"
        >
          <option value="">Todas as notas</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} estrela{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={filtros.de}
          onChange={(e) => setFiltros({ ...filtros, de: e.target.value })}
          className="min-h-[44px] rounded-lg border border-slate-800 bg-slate-900 px-3 text-sm text-white"
        />
        <input
          type="date"
          value={filtros.ate}
          onChange={(e) => setFiltros({ ...filtros, ate: e.target.value })}
          className="min-h-[44px] rounded-lg border border-slate-800 bg-slate-900 px-3 text-sm text-white"
        />
      </div>

      {!dados ? (
        <p className="py-12 text-center text-sm text-slate-500">Carregando...</p>
      ) : lista.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500">Nenhuma avaliação por aqui.</p>
      ) : (
        <ul className="space-y-3">
          {lista.map((a) => {
            const entrega = entregaDe(a)
            const selo = SELO[entrega?.status ?? 'pendente']
            const expandida = aberta === a.id
            return (
              <li key={a.id} className="rounded-xl border border-slate-800 bg-slate-900">
                <div className="flex flex-wrap items-start gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-md bg-slate-800 px-2 py-1 text-sm font-bold text-white">
                        Suíte {a.suite_numero}
                      </span>
                      <Estrelas nota={a.nota_geral} />
                      <span className="text-sm text-slate-400">{a.nome}</span>
                      <span
                        className={`flex items-center gap-1 rounded-md border px-2 py-1 text-xs ${selo.cor}`}
                      >
                        <selo.Icone className="h-3 w-3" aria-hidden />
                        {selo.texto}
                        {entrega?.tentativas > 0 ? ` (${entrega.tentativas})` : ''}
                      </span>
                    </div>

                    {a.observacao && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">“{a.observacao}”</p>
                    )}

                    <p className="mt-2 text-xs text-slate-500">
                      Recebida em {dataHoraLegivel(a.recebido_em)}
                      {a.preenchido_em &&
                      Math.abs(new Date(a.preenchido_em) - new Date(a.recebido_em)) > 120_000
                        ? ` · preenchida em ${dataHoraLegivel(a.preenchido_em)} (ficou offline)`
                        : ''}
                    </p>

                    {Object.keys(a.notas_detalhadas ?? {}).length > 0 && (
                      <p className="mt-1 text-xs text-slate-500">
                        {Object.entries(a.notas_detalhadas)
                          .map(([k, v]) => `${k.replace('_', '-')}: ${v}`)
                          .join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => reenviar(a.id)}
                      disabled={reenviando === a.id}
                      className="flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 px-3 text-xs text-slate-300 hover:border-slate-500 hover:text-white disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden />
                      {reenviando === a.id ? 'Enviando...' : 'Reenviar'}
                    </button>
                    <button
                      onClick={() => setAberta(expandida ? null : a.id)}
                      className="flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-700 px-3 text-xs text-slate-300 hover:border-slate-500 hover:text-white"
                    >
                      Log
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${expandida ? 'rotate-180' : ''}`}
                        aria-hidden
                      />
                    </button>
                  </div>
                </div>

                {expandida && (
                  <div className="overflow-x-auto border-t border-slate-800 bg-slate-950/60">
                    <Log avaliacaoId={a.id} />
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
