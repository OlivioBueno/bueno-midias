'use client'

import { useRouter } from 'next/navigation'
import { BookOpen } from 'lucide-react'
import { useSuite } from '../ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina } from '../componentes'

// F2 entra na fase 2 (depende dos textos que o cliente vai escrever).
// A aba já existe para o menu não ter link quebrado na demonstração.
export default function Instrucoes() {
  const router = useRouter()
  const { suite, carregando } = useSuite()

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

        <div className="flex min-h-[40dvh] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
          <BookOpen className="h-8 w-8 text-slate-600" aria-hidden />
          <p className="text-base text-slate-300">As instruções chegam em breve.</p>
          <p className="text-sm text-slate-500">
            Enquanto isso, a recepção resolve tudo pelo #9.
          </p>
        </div>
      </Pagina>
      <BarraMenu />
    </>
  )
}
