'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen, ChevronDown } from 'lucide-react'
import { useSuite } from '../ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina } from '../componentes'
import { instrucoesDaSuite } from '@/lib/suite/instrucoes'

function agruparPorCategoria(itens) {
  const grupos = []
  for (const item of itens) {
    let grupo = grupos.find((g) => g.categoria === item.categoria)
    if (!grupo) {
      grupo = { categoria: item.categoria, itens: [] }
      grupos.push(grupo)
    }
    grupo.itens.push(item)
  }
  return grupos
}

function Item({ item }) {
  const [aberto, setAberto] = useState(false)
  return (
    <li className="rounded-xl border border-slate-800 bg-slate-900/60">
      <button
        onClick={() => setAberto((a) => !a)}
        className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
        aria-expanded={aberto}
      >
        <span className="text-base font-medium text-slate-100">{item.titulo}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${aberto ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      {aberto && <p className="px-4 pb-4 text-base leading-relaxed text-slate-300">{item.texto}</p>}
    </li>
  )
}

export default function Instrucoes() {
  const router = useRouter()
  const { suite, recursos, carregando } = useSuite()

  const grupos = useMemo(() => agruparPorCategoria(instrucoesDaSuite(recursos)), [recursos])

  if (carregando) return <Carregando />
  if (!suite) {
    router.replace('/suite')
    return <Carregando texto="Identificando a suíte..." />
  }

  return (
    <>
      <CabecalhoSuite />
      <Pagina>
        {/* RF-2.4 — o bloco do #9 fica sempre visível no topo da aba */}
        <div className="sticky top-[57px] z-30 mb-6 rounded-xl border border-amber-900/60 bg-amber-950/40 p-4 text-center">
          <p className="text-base text-amber-100">Precisa de algo?</p>
          <p className="text-xl font-bold text-amber-400">Disque #9 no telefone da suíte</p>
          <p className="mt-1 text-xs text-amber-200/70">
            O #9 é um ramal interno — funciona no telefone do quarto, não no celular.
          </p>
        </div>

        {grupos.length === 0 ? (
          <div className="flex min-h-[30dvh] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
            <BookOpen className="h-8 w-8 text-slate-600" aria-hidden />
            <p className="text-base text-slate-300">Nenhuma instrução para esta suíte ainda.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {grupos.map((grupo) => (
              <section key={grupo.categoria}>
                <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                  {grupo.categoria}
                </h2>
                <ul className="space-y-2">
                  {grupo.itens.map((item) => (
                    <Item key={item.id} item={item} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </Pagina>
      <BarraMenu />
    </>
  )
}
