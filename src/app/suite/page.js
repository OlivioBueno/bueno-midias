'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Gamepad2, BookOpen, Martini, Star, Search, AlertCircle } from 'lucide-react'
import { useSuite } from './ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina } from './componentes'

// ─────────────────────────────────────────────────────────────
// Entrada do app (F1).
//
// Com ?suite=12 na URL (o QR da parede) o seletor nem aparece.
// Sem o parâmetro, cai no seletor manual com busca por número.
// ─────────────────────────────────────────────────────────────

function Seletor() {
  const { trocarSuite, erro } = useSuite()
  const [suites, setSuites] = useState(null)
  const [busca, setBusca] = useState('')
  const [enviando, setEnviando] = useState(null)

  useEffect(() => {
    fetch('/api/suite/suites')
      .then((r) => (r.ok ? r.json() : { suites: [] }))
      .then((d) => setSuites(d.suites ?? []))
      .catch(() => setSuites([]))
  }, [])

  const filtradas = (suites ?? []).filter((s) =>
    `${s.numero} ${s.nome ?? ''}`.toLowerCase().includes(busca.trim().toLowerCase())
  )

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-lg flex-col px-5 py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-amber-500">Bem-vindos</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Em qual suíte você está?</h1>
        <p className="mt-2 text-base text-slate-400">
          Assim mostramos só o que existe no seu quarto.
        </p>
      </div>

      {erro && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-900/60 bg-red-950/40 p-4 text-sm text-red-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p>{erro}</p>
        </div>
      )}

      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden />
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          inputMode="numeric"
          placeholder="Buscar pelo número"
          aria-label="Buscar suíte pelo número"
          className="min-h-[52px] w-full rounded-xl border border-slate-800 bg-slate-900 pl-12 pr-4 text-base text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
        />
      </div>

      {suites === null ? (
        <Carregando texto="Buscando as suítes..." />
      ) : filtradas.length === 0 ? (
        <p className="py-10 text-center text-base text-slate-500">
          {suites.length === 0
            ? 'Nenhuma suíte cadastrada ainda. Fale com a recepção.'
            : 'Nenhuma suíte com esse número.'}
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3">
          {filtradas.map((s) => (
            <li key={s.id}>
              <button
                onClick={async () => {
                  setEnviando(s.numero)
                  await trocarSuite(s.numero)
                  setEnviando(null)
                }}
                disabled={enviando !== null}
                className="flex min-h-[92px] w-full flex-col justify-center rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-left transition-colors hover:border-amber-500 disabled:opacity-50"
              >
                <span className="text-2xl font-bold text-white">{s.numero}</span>
                <span className="mt-1 line-clamp-2 text-sm text-slate-400">{s.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

const ATALHOS = [
  { href: '/suite/jogar', rotulo: 'Jogar', desc: 'O jogo do casal', Icone: Gamepad2 },
  { href: '/suite/instrucoes', rotulo: 'Instruções', desc: 'Banheira, som, luz...', Icone: BookOpen },
  { href: '/suite/cardapio', rotulo: 'Cardápio', desc: 'Drinks e petiscos', Icone: Martini },
  { href: '/suite/avaliar', rotulo: 'Avaliar', desc: 'Conte como foi', Icone: Star },
]

function Menu() {
  const { suite } = useSuite()

  return (
    <>
      <CabecalhoSuite />
      <Pagina>
        <h1 className="text-2xl font-bold text-white">Boa estadia 🖤</h1>
        <p className="mt-1 text-base text-slate-400">O que vocês querem fazer agora?</p>

        <ul className="mt-6 grid gap-3">
          {ATALHOS.map(({ href, rotulo, desc, Icone }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex min-h-[76px] items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 px-5 transition-colors hover:border-amber-500"
              >
                <Icone className="h-6 w-6 shrink-0 text-amber-400" aria-hidden />
                <span>
                  <span className="block text-base font-semibold text-white">{rotulo}</span>
                  <span className="block text-sm text-slate-400">{desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/60 p-5 text-center">
          <p className="text-base text-slate-300">Precisa de algo?</p>
          <p className="mt-1 text-xl font-bold text-amber-400">Disque #9 no telefone da suíte</p>
        </div>

        <p className="mt-6 text-center text-xs text-slate-600">
          Suíte {suite?.numero} · seus dados são apagados sozinhos ao fim da estadia
        </p>
      </Pagina>
      <BarraMenu />
    </>
  )
}

export default function EntradaSuite() {
  const { suite, carregando } = useSuite()
  if (carregando) return <Carregando />
  return suite ? <Menu /> : <Seletor />
}
