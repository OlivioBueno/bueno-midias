'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { supabaseNavegador } from '@/lib/suite/supabase-navegador'

export function SairDoPainel() {
  const router = useRouter()

  async function sair() {
    await supabaseNavegador().auth.signOut()
    router.replace('/painel-suite/login')
    router.refresh()
  }

  return (
    <button
      onClick={sair}
      className="flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-300 hover:border-slate-500 hover:text-white"
    >
      <LogOut className="h-4 w-4" aria-hidden />
      Sair
    </button>
  )
}
