'use client'

import { forwardRef } from 'react'

// Peças compartilhadas pelas telas do jogo. Alvos de toque ≥ 44px e
// texto ≥ 16px (briefing, seção 13). Paleta rose sobre fundo escuro,
// herdada do modelo /jogofogo e ajustada ao clima do Viva (seção 12).

export { TITULO_JOGO, NOME_MARCA, VERSAO_JOGO } from './marca'

export const ROTULO_NIVEL = {
  leve: {
    texto: 'Leve',
    desc: 'Conexão, conversa e carinho.',
    chip: 'border-sky-800 bg-sky-950/60 text-sky-200',
    botao: 'border-sky-800 bg-sky-950/40 text-sky-100 hover:border-sky-500',
  },
  medio: {
    texto: 'Médio',
    desc: 'O clima esquenta, sem pressa.',
    chip: 'border-amber-800 bg-amber-950/60 text-amber-200',
    botao: 'border-amber-800 bg-amber-950/40 text-amber-100 hover:border-amber-500',
  },
  picante: {
    texto: 'Picante',
    desc: 'Para quem já sabe o que quer.',
    chip: 'border-rose-700 bg-rose-950/60 text-rose-200',
    botao: 'border-rose-700 bg-rose-950/40 text-rose-100 hover:border-rose-400',
  },
}

export const Botao = forwardRef(function Botao({ children, variante = 'primario', className = '', ...props }, ref) {
  const estilos = {
    primario:
      'bg-gradient-to-r from-rose-600 to-rose-700 text-white shadow-lg shadow-rose-950/50 hover:from-rose-500 hover:to-rose-600 active:scale-[0.98] disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:shadow-none',
    contorno: 'border border-slate-700 bg-slate-900/60 text-slate-100 hover:border-rose-500',
    fantasma: 'text-slate-400 underline underline-offset-4 hover:text-white',
  }
  return (
    <button
      ref={ref}
      type="button"
      {...props}
      className={`min-h-[52px] rounded-xl px-6 text-base font-semibold transition-all disabled:cursor-not-allowed ${estilos[variante]} ${className}`}
    >
      {children}
    </button>
  )
})

export function Cabecalho({ suite, onTrocarSuite, onVoltarMenu }) {
  return (
    <header className="sticky top-0 z-40 border-b border-rose-950/60 bg-[#0c0a12]/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {onVoltarMenu && (
            <button
              type="button"
              onClick={onVoltarMenu}
              aria-label="Trocar de jogo (voltar ao menu)"
              className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-rose-700/70 bg-rose-950/40 px-3 text-sm font-semibold text-rose-100 hover:border-rose-400 hover:bg-rose-900/50"
            >
              <span aria-hidden className="text-lg leading-none">
                ‹
              </span>
              Trocar jogo
            </button>
          )}
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-white">Suíte {suite.numero}</p>
            <p className="truncate text-xs uppercase tracking-wider text-rose-300/80">{suite.categoria}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onTrocarSuite}
          className="min-h-[44px] shrink-0 rounded-lg px-3 text-sm text-slate-400 underline underline-offset-4 hover:text-white"
        >
          trocar suíte
        </button>
      </div>
    </header>
  )
}

export function Pagina({ children, className = '' }) {
  return <main className={`mx-auto w-full max-w-lg px-4 pb-12 pt-6 ${className}`}>{children}</main>
}

export function AvisoLimites({ className = '' }) {
  return (
    <p className={`text-center text-sm leading-relaxed text-slate-500 ${className}`}>
      Qualquer desafio pode ser recusado. Respeitem sempre os limites um do outro.
    </p>
  )
}

export function BlocoRamal({ className = '' }) {
  return (
    <div className={`rounded-xl border border-rose-950/70 bg-rose-950/20 p-4 text-center ${className}`}>
      <p className="text-sm text-slate-300">Precisa de algo?</p>
      <p className="mt-1 text-lg font-bold text-rose-200">Disque 9 no telefone da suíte</p>
      <p className="mt-1 text-xs text-slate-500">O Ramal 9 é interno: funciona no telefone do quarto, não no celular.</p>
    </div>
  )
}
