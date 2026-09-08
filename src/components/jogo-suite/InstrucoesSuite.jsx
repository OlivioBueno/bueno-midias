'use client'

import { useMemo, useState } from 'react'
import { INSTRUCOES, filtrarConteudo, agruparPorCategoria } from '@/lib/conteudo'
import { Cabecalho, Pagina, BlocoRamal } from './ui'

// "Como usar sua suíte" — lista (não sorteada) de instruções, já
// filtrada pela suíte com o mesmo motor das cartas e sugestões.
export default function InstrucoesSuite({ suite, onTrocarSuite, onVoltarMenu }) {
  const grupos = useMemo(() => agruparPorCategoria(filtrarConteudo(INSTRUCOES, suite)), [suite])

  return (
    <>
      <Cabecalho suite={suite} onTrocarSuite={onTrocarSuite} onVoltarMenu={onVoltarMenu} />
      <Pagina>
        <h1 className="text-2xl font-bold text-white">Como usar sua suíte</h1>
        <p className="mt-1 text-base text-slate-400">Só o que existe no quarto {suite.numero}.</p>

        <BlocoRamal className="mt-5" />

        {grupos.length === 0 ? (
          <p className="mt-8 text-center text-base text-slate-400">Nenhuma instrução para esta suíte.</p>
        ) : (
          <div className="mt-6 space-y-6">
            {grupos.map((grupo) => (
              <section key={grupo.categoria} aria-labelledby={`grupo-${grupo.categoria}`}>
                <h2
                  id={`grupo-${grupo.categoria}`}
                  className="mb-2 text-xs font-semibold uppercase tracking-wider text-rose-300/80"
                >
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
    </>
  )
}

function Item({ item }) {
  const [aberto, setAberto] = useState(false)
  return (
    <li className="rounded-xl border border-slate-800 bg-slate-900/60">
      <button
        type="button"
        onClick={() => setAberto((a) => !a)}
        aria-expanded={aberto}
        className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <span className="text-base font-medium text-slate-100">{item.titulo}</span>
        <span
          aria-hidden
          className={`shrink-0 text-slate-500 transition-transform ${aberto ? 'rotate-180' : ''}`}
        >
          ⌄
        </span>
      </button>
      {aberto && <p className="px-4 pb-4 text-base leading-relaxed text-slate-300">{item.texto}</p>}
    </li>
  )
}
