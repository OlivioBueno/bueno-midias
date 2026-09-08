'use client'

import { useState } from 'react'
import { SUITES, buscarSuite } from '@/lib/conteudo'
import { Botao } from './ui'

// Tela [2] — seleção da suíte pelo número (1 a 40), mostrando a
// categoria ao lado (briefing, seções 5 e 8). O hóspede sabe o número
// do quarto; é mais preciso do que pedir a categoria.
//
// Dois caminhos: digitar o número (rápido no celular) ou tocar no
// quarto na grade (bom no tablet). Os dois levam ao mesmo lugar.
export default function SelecaoSuite({ sugerido = null, onEscolher }) {
  const [digitado, setDigitado] = useState(sugerido ? String(sugerido) : '')
  const encontrada = buscarSuite(digitado)
  const invalido = digitado.trim() !== '' && !encontrada

  function confirmar(e) {
    e.preventDefault()
    if (encontrada) onEscolher(encontrada)
  }

  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col px-5 py-10">
      <p className="text-xs uppercase tracking-[0.3em] text-rose-300/80">Bem-vindos</p>
      <h1 className="mt-3 text-3xl font-bold text-white">Em qual suíte vocês estão?</h1>
      <p className="mt-2 text-base text-slate-400">
        O número está na porta e na chave. Assim mostramos só o que existe no seu quarto.
      </p>

      <form onSubmit={confirmar} className="mt-8">
        <label htmlFor="numero-suite" className="block text-sm font-medium text-slate-300">
          Número da suíte
        </label>
        <div className="mt-2 flex gap-3">
          <input
            id="numero-suite"
            value={digitado}
            onChange={(e) => setDigitado(e.target.value.replace(/\D/g, '').slice(0, 2))}
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            placeholder="1 a 40"
            aria-invalid={invalido}
            aria-describedby="categoria-suite"
            className="min-h-[56px] w-28 rounded-xl border border-slate-700 bg-slate-900 px-4 text-center text-2xl font-bold text-white placeholder:text-base placeholder:font-normal placeholder:text-slate-600 focus:border-rose-500 focus:outline-none"
          />
          <Botao type="submit" disabled={!encontrada} className="flex-1">
            Continuar
          </Botao>
        </div>
        <p id="categoria-suite" className="mt-3 min-h-[24px] text-base" aria-live="polite">
          {encontrada ? (
            <span className="text-rose-200">
              Suíte {encontrada.numero} · <strong>{encontrada.categoria}</strong>
            </span>
          ) : invalido ? (
            <span className="text-amber-300">Não temos essa suíte. Os quartos vão de 1 a 40.</span>
          ) : (
            <span className="text-slate-600">A categoria aparece aqui.</span>
          )}
        </p>
      </form>

      <p className="mt-6 text-sm font-medium uppercase tracking-wider text-slate-500">Ou toque no seu quarto</p>
      <ul className="mt-3 grid grid-cols-4 gap-2 min-[360px]:grid-cols-5">
        {SUITES.map((s) => {
          const ativa = encontrada?.numero === s.numero
          return (
            <li key={s.numero}>
              <button
                type="button"
                onClick={() => onEscolher(s)}
                aria-label={`Suíte ${s.numero}, ${s.categoria}`}
                className={`flex min-h-[64px] w-full flex-col items-center justify-center rounded-xl border px-1 py-2 transition-colors ${
                  ativa
                    ? 'border-rose-500 bg-rose-950/60'
                    : 'border-slate-800 bg-slate-900/60 hover:border-rose-700'
                }`}
              >
                <span className="text-xl font-bold text-white">{s.numero}</span>
                <span className="mt-0.5 line-clamp-1 text-[11px] leading-tight text-slate-400">{s.categoria}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
