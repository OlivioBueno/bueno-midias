'use client'

import { useCallback, useEffect, useState } from 'react'
import { Plus, QrCode, Save, Trash2, X } from 'lucide-react'
import { RECURSOS, CATEGORIAS } from '@/lib/suite/recursos'

// ─────────────────────────────────────────────────────────────
// F6 — Suítes: cadastro, recursos e QR Code por suíte.
// Os recursos marcados aqui é que decidem o que o hóspede vê no app.
// ─────────────────────────────────────────────────────────────

const VAZIA = { numero: '', nome: '', categoria: 'standard', ativo: true, recursos: {}, ordem: 0 }

function Editor({ suite, aoSalvar, aoFechar, aoExcluir }) {
  const [form, setForm] = useState({ ...VAZIA, ...suite })
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState(null)
  const novo = !suite?.id

  async function salvar() {
    setErro(null)
    if (!String(form.numero).trim()) return setErro('Informe o número da suíte.')
    setSalvando(true)
    const erroApi = await aoSalvar(form)
    setSalvando(false)
    if (erroApi) setErro(erroApi)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6">
      <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-slate-800 bg-slate-900 p-6 sm:rounded-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {novo ? 'Nova suíte' : `Suíte ${suite.numero}`}
          </h2>
          <button onClick={aoFechar} className="rounded-lg p-2 text-slate-400 hover:text-white">
            <X className="h-5 w-5" aria-hidden />
            <span className="sr-only">Fechar</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-300">
            Número
            <input
              value={form.numero}
              onChange={(e) => setForm({ ...form, numero: e.target.value })}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-white"
            />
          </label>
          <label className="text-sm text-slate-300">
            Nome
            <input
              value={form.nome ?? ''}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Suíte Luxo Hidro"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-white placeholder:text-slate-600"
            />
          </label>
          <label className="text-sm text-slate-300">
            Categoria
            <select
              value={form.categoria ?? 'standard'}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-white"
            >
              {CATEGORIAS.map((c) => (
                <option key={c} value={c}>
                  {c.replace('_', ' ')}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-slate-300">
            Ordem na lista
            <input
              type="number"
              value={form.ordem ?? 0}
              onChange={(e) => setForm({ ...form, ordem: Number(e.target.value) })}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-white"
            />
          </label>
        </div>

        <label className="mt-4 flex items-center gap-3 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={form.ativo !== false}
            onChange={(e) => setForm({ ...form, ativo: e.target.checked })}
            className="h-5 w-5 accent-amber-500"
          />
          Suíte ativa (aparece para o hóspede)
        </label>

        <fieldset className="mt-6">
          <legend className="mb-3 text-sm font-medium text-slate-300">
            Recursos — decidem o que aparece no app
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {RECURSOS.map(({ chave, rotulo }) => (
              <label
                key={chave}
                className="flex min-h-[44px] items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 px-3 text-sm text-slate-300"
              >
                <input
                  type="checkbox"
                  checked={form.recursos?.[chave] === true}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      recursos: { ...form.recursos, [chave]: e.target.checked },
                    })
                  }
                  className="h-5 w-5 accent-amber-500"
                />
                {rotulo}
              </label>
            ))}
          </div>
        </fieldset>

        {erro && (
          <p className="mt-4 rounded-lg border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-200">
            {erro}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={salvar}
            disabled={salvando}
            className="flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-500 px-5 text-sm font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50"
          >
            <Save className="h-4 w-4" aria-hidden />
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
          {!novo && (
            <button
              onClick={() => aoExcluir(suite)}
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-red-900 px-5 text-sm text-red-300 hover:bg-red-950/40"
            >
              <Trash2 className="h-4 w-4" aria-hidden />
              Excluir
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Suites() {
  const [suites, setSuites] = useState(null)
  const [editando, setEditando] = useState(null)
  const [qr, setQr] = useState(null)
  const [aviso, setAviso] = useState(null)

  const carregar = useCallback(async () => {
    const r = await fetch('/api/suite/suites?todas=1')
    setSuites(r.ok ? (await r.json()).suites : [])
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  async function salvar(form) {
    const novo = !form.id
    const r = await fetch(novo ? '/api/suite/suites' : `/api/suite/suites/${form.id}`, {
      method: novo ? 'POST' : 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (!r.ok) return (await r.json().catch(() => ({}))).erro ?? 'Não foi possível salvar.'
    setEditando(null)
    carregar()
    return null
  }

  async function excluir(suite) {
    if (!confirm(`Excluir a suíte ${suite.numero}? Isso não pode ser desfeito.`)) return
    const r = await fetch(`/api/suite/suites/${suite.id}`, { method: 'DELETE' })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) {
      setAviso(d.erro ?? 'Não foi possível excluir.')
      return
    }
    setEditando(null)
    setAviso(null)
    carregar()
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Suítes</h1>
          <p className="text-sm text-slate-500">
            {suites ? `${suites.length} cadastrada(s)` : 'Carregando...'}
          </p>
        </div>
        <button
          onClick={() => setEditando({ ...VAZIA })}
          className="flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-500 px-4 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Nova suíte
        </button>
      </div>

      {aviso && (
        <p className="mb-4 rounded-lg border border-amber-900 bg-amber-950/40 px-4 py-3 text-sm text-amber-200">
          {aviso}
        </p>
      )}

      {!suites ? (
        <p className="py-12 text-center text-sm text-slate-500">Carregando...</p>
      ) : suites.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500">
          Nenhuma suíte ainda. Cadastre a primeira.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {suites.map((s) => {
            const ligados = RECURSOS.filter((r) => s.recursos?.[r.chave] === true)
            return (
              <li
                key={s.id}
                className={`rounded-xl border bg-slate-900 p-4 ${
                  s.ativo ? 'border-slate-800' : 'border-slate-800/50 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-lg font-bold text-white">
                      Suíte {s.numero}
                      {!s.ativo && <span className="ml-2 text-xs text-slate-500">(inativa)</span>}
                    </p>
                    <p className="text-sm text-slate-400">{s.nome}</p>
                  </div>
                  <button
                    onClick={() => setQr(s)}
                    title="Gerar QR Code"
                    className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:border-amber-500 hover:text-amber-400"
                  >
                    <QrCode className="h-4 w-4" aria-hidden />
                    <span className="sr-only">QR Code da suíte {s.numero}</span>
                  </button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  {ligados.length
                    ? ligados.map((r) => r.rotulo).join(' · ')
                    : 'Nenhum recurso marcado'}
                </p>

                <button
                  onClick={() => setEditando(s)}
                  className="mt-4 min-h-[40px] w-full rounded-lg border border-slate-700 text-sm text-slate-300 hover:border-slate-500 hover:text-white"
                >
                  Editar
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {editando && (
        <Editor
          suite={editando}
          aoSalvar={salvar}
          aoFechar={() => setEditando(null)}
          aoExcluir={excluir}
        />
      )}

      {qr && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
          onClick={() => setQr(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold text-white">QR da suíte {qr.numero}</h2>
            <p className="mt-1 text-sm text-slate-400">
              Imprima e deixe no quarto. Quem escanear já entra com a suíte identificada.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/api/suite/qrcode?numero=${encodeURIComponent(qr.numero)}`}
              alt={`QR Code da suíte ${qr.numero}`}
              className="mx-auto mt-5 w-full max-w-[260px] rounded-xl bg-white p-3"
            />
            <div className="mt-5 flex gap-3">
              <a
                href={`/api/suite/qrcode?numero=${encodeURIComponent(qr.numero)}&fmt=svg`}
                download={`qrcode-suite-${qr.numero}.svg`}
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-amber-500 text-sm font-semibold text-slate-950 hover:bg-amber-400"
              >
                Baixar SVG
              </a>
              <button
                onClick={() => setQr(null)}
                className="min-h-[44px] flex-1 rounded-lg border border-slate-700 text-sm text-slate-300 hover:border-slate-500"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
