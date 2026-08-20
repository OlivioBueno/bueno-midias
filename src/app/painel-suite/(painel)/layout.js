import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { usuarioLogado, supabaseConfigurado } from '@/lib/suite/supabase'
import { SairDoPainel } from './SairDoPainel'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Painel da Suíte',
  robots: { index: false, follow: false, nocache: true },
}

const ABAS = [
  { href: '/painel-suite', rotulo: 'Avaliações' },
  { href: '/painel-suite/suites', rotulo: 'Suítes' },
  { href: '/painel-suite/configuracoes', rotulo: 'Configurações' },
]

// Este layout protege tudo dentro do grupo (painel). A tela de login mora
// em admin/login, fora do grupo, justamente para não cair no próprio guard.
export default async function LayoutAdmin({ children }) {
  if (!supabaseConfigurado()) {
    return (
      <div className="min-h-[100dvh] bg-slate-950 p-8 text-slate-200">
        <div className="mx-auto max-w-lg rounded-xl border border-amber-800 bg-amber-950/40 p-6">
          <h1 className="text-lg font-bold text-amber-200">Supabase não configurado</h1>
          <p className="mt-2 text-sm text-amber-100/80">
            Defina <code>NEXT_PUBLIC_SUPABASE_URL</code>,{' '}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> e{' '}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> nas variáveis de ambiente e rode o
            <code> supabase/schema.sql</code>.
          </p>
        </div>
      </div>
    )
  }

  const sessao = await usuarioLogado(cookies())
  if (!sessao) redirect('/painel-suite/login')

  return (
    <div className="min-h-[100dvh] bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="text-base font-bold text-white">Painel da Suíte</p>
            <p className="text-xs text-slate-500">
              {sessao.user.email} · {sessao.papel}
            </p>
          </div>
          <SairDoPainel />
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 pb-2">
          {ABAS.map((aba) => (
            <Link
              key={aba.href}
              href={aba.href}
              className="whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              {aba.rotulo}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>
    </div>
  )
}
