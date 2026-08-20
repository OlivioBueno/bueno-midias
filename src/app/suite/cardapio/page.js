'use client'

import { useRouter } from 'next/navigation'
import { Martini } from 'lucide-react'
import { useSuite } from '../ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina } from '../componentes'

// F3 entra na fase 2 (depende das fotos e dos preços do cliente).
export default function Cardapio() {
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
        <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
          <Martini className="h-8 w-8 text-slate-600" aria-hidden />
          <p className="text-base text-slate-300">O cardápio chega em breve.</p>
          <p className="text-sm text-slate-500">Por enquanto, peça pelo #9.</p>
        </div>
      </Pagina>
      <BarraMenu />
    </>
  )
}
