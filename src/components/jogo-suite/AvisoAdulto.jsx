'use client'

import { Botao, TITULO_JOGO } from './ui'

// Tela [1] — aviso 18+ e consentimento (briefing, seções 8 e 13).
// Nada de conteúdo aparece antes daqui. Quem não confirma não entra.
export default function AvisoAdulto({ onConfirmar }) {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-10">
      <div className="rounded-3xl border border-rose-900/50 bg-gradient-to-b from-rose-950/60 to-[#0c0a12] p-8 shadow-2xl shadow-rose-950/40">
        <p className="text-xs uppercase tracking-[0.3em] text-rose-300/80">{TITULO_JOGO}</p>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-white">
          Um jogo só para vocês dois.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Cartas de conexão, verdade, ação e desafio, feitas sob medida para a suíte em que vocês estão.
        </p>

        <div className="mt-6 rounded-2xl border border-rose-900/60 bg-black/30 p-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-rose-200">Antes de começar</p>
          <ul className="mt-3 space-y-2 text-base leading-relaxed text-slate-200">
            <li>Conteúdo adulto, exclusivo para maiores de 18 anos.</li>
            <li>Qualquer desafio pode ser recusado. Respeitem sempre os limites um do outro.</li>
            <li>Nada aqui é salvo, fotografado ou compartilhado.</li>
          </ul>
        </div>

        <Botao onClick={onConfirmar} className="mt-6 w-full">
          Somos maiores de 18 e concordamos
        </Botao>
        <p className="mt-4 text-center text-xs text-slate-500">
          Se não for o caso, é só fechar esta página.
        </p>
      </div>
    </main>
  )
}
