'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Gamepad2, BookOpen, Martini, Star, Loader2 } from 'lucide-react'
import { useSuite } from './ContextoSuite'

// Alvos de toque ≥ 44px e fonte ≥ 16px em tudo (RNF de acessibilidade).

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-slate-400">
      <Loader2 className="h-8 w-8 animate-spin" aria-hidden />
      <p className="text-base">{texto}</p>
    </div>
  )
}

export function Botao({ children, className = '', variante = 'primario', ...props }) {
  const estilos = {
    primario: 'bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-400',
    contorno: 'border border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-500',
    fantasma: 'text-slate-300 hover:text-white',
  }
  return (
    <button
      {...props}
      className={`min-h-[52px] rounded-xl px-6 text-base font-semibold transition-colors disabled:cursor-not-allowed ${estilos[variante]} ${className}`}
    >
      {children}
    </button>
  )
}

export function CabecalhoSuite() {
  const { suite, sair } = useSuite()
  if (!suite) return null

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0a0a0f]/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-white">
            Suíte {suite.numero}
            {suite.nome ? <span className="font-normal text-slate-400"> · {suite.nome}</span> : null}
          </p>
        </div>
        <button
          onClick={sair}
          className="shrink-0 rounded-lg px-3 py-2 text-sm text-slate-400 underline underline-offset-4 hover:text-white"
        >
          não é essa?
        </button>
      </div>
    </header>
  )
}

const ITENS = [
  { href: '/suite/jogar', rotulo: 'Jogar', Icone: Gamepad2 },
  { href: '/suite/instrucoes', rotulo: 'Instruções', Icone: BookOpen },
  { href: '/suite/cardapio', rotulo: 'Cardápio', Icone: Martini },
  { href: '/suite/avaliar', rotulo: 'Avaliar', Icone: Star },
]

export function BarraMenu() {
  const caminho = usePathname()
  const { suite } = useSuite()
  if (!suite) return null

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800 bg-[#0a0a0f]/95 backdrop-blur"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-lg">
        {ITENS.map(({ href, rotulo, Icone }) => {
          const ativo = caminho === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex min-h-[60px] flex-1 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
                ativo ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icone className="h-5 w-5" aria-hidden />
              {rotulo}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

// Espaço para a barra fixa não cobrir o conteúdo.
export function Pagina({ children, className = '' }) {
  return (
    <main className={`mx-auto max-w-lg px-4 pb-28 pt-6 ${className}`}>{children}</main>
  )
}
