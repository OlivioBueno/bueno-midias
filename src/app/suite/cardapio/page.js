'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Martini, Shuffle } from 'lucide-react'
import { useSuite } from '../ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina, Botao } from '../componentes'
import { sugestoesDaSuite, sortearSugestao } from '@/lib/suite/sugestoes'

// F3 completo (fotos e preços do cardápio) ainda depende do cliente.
// Enquanto isso, mostramos as sugestões de consumo já revisadas —
// sorteio ponderado por `peso`, respeitando o recurso da suíte e a
// janela de horário de cada sugestão.
export default function Cardapio() {
  const router = useRouter()
  const { suite, recursos, carregando } = useSuite()
  const [sugestao, setSugestao] = useState(null)

  const disponiveis = useMemo(() => sugestoesDaSuite(recursos), [recursos])

  if (carregando) return <Carregando />
  if (!suite) {
    router.replace('/suite')
    return <Carregando texto="Identificando a suíte..." />
  }

  function sortear() {
    setSugestao((atual) => sortearSugestao(disponiveis, atual?.id))
  }

  return (
    <>
      <CabecalhoSuite />
      <Pagina>
        {disponiveis.length === 0 ? (
          <div className="flex min-h-[40dvh] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
            <Martini className="h-8 w-8 text-slate-600" aria-hidden />
            <p className="text-base text-slate-300">Nenhuma sugestão disponível agora.</p>
          </div>
        ) : (
          <div className="flex min-h-[240px] flex-col justify-center rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8 text-center">
            {sugestao ? (
              <>
                <Martini className="mx-auto mb-4 h-8 w-8 text-amber-400" aria-hidden />
                <p className="text-xl font-semibold leading-relaxed text-white">{sugestao.texto}</p>
              </>
            ) : (
              <p className="text-lg text-slate-300">Toque para receber uma sugestão da casa.</p>
            )}
          </div>
        )}

        <Botao onClick={sortear} className="mt-6 flex w-full items-center justify-center gap-2">
          <Shuffle className="h-5 w-5" aria-hidden />
          {sugestao ? 'Outra sugestão' : 'Ver sugestão'}
        </Botao>

        <p className="mt-4 text-center text-sm text-slate-500">
          Gostou? Peça pelo #9. O cardápio completo, com fotos e preços, chega em breve.
        </p>
      </Pagina>
      <BarraMenu />
    </>
  )
}
