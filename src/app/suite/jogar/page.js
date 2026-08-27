'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shuffle, Info } from 'lucide-react'
import { useSuite } from '../ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina, Botao } from '../componentes'
import { baralhoDaSuite, NIVEIS } from '@/lib/suite/baralho'

// ─────────────────────────────────────────────────────────────
// O jogo aqui existe para provar o filtro do F1: só entram cartas cujos
// requisitos a suíte atende. A mecânica definitiva (tipos de carta,
// progressão, o que conta como "uma jogada" para o F5) é do cliente —
// seção 14 da especificação.
// ─────────────────────────────────────────────────────────────

const ROTULO_NIVEL = {
  leve: { texto: 'Leve', cor: 'text-sky-300 border-sky-900 bg-sky-950/50' },
  medio: { texto: 'Médio', cor: 'text-amber-300 border-amber-900 bg-amber-950/50' },
  picante: { texto: 'Picante', cor: 'text-rose-300 border-rose-900 bg-rose-950/50' },
}

export default function Jogar() {
  const router = useRouter()
  const { suite, recursos, carregando, jogadas, registrarJogada } = useSuite()
  const [niveis, setNiveis] = useState(NIVEIS)
  const [carta, setCarta] = useState(null)

  const baralho = useMemo(() => baralhoDaSuite(recursos, niveis), [recursos, niveis])

  if (carregando) return <Carregando />
  if (!suite) {
    router.replace('/suite')
    return <Carregando texto="Identificando a suíte..." />
  }

  function tirarCarta() {
    if (baralho.length === 0) return
    let proxima = baralho[Math.floor(Math.random() * baralho.length)]
    // nunca repete a carta imediatamente anterior
    if (baralho.length > 1) {
      while (proxima.id === carta?.id) {
        proxima = baralho[Math.floor(Math.random() * baralho.length)]
      }
    }
    setCarta(proxima)
    registrarJogada()
  }

  const nivel = carta ? ROTULO_NIVEL[carta.nivel] : null

  return (
    <>
      <CabecalhoSuite />
      <Pagina>
        <div className="mb-5 flex flex-wrap gap-2">
          {NIVEIS.map((n) => {
            const ativo = niveis.includes(n)
            return (
              <button
                key={n}
                onClick={() =>
                  setNiveis((atual) => {
                    const novo = ativo ? atual.filter((x) => x !== n) : [...atual, n]
                    return novo.length ? novo : atual // pelo menos um nível ligado
                  })
                }
                className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors ${
                  ativo
                    ? ROTULO_NIVEL[n].cor
                    : 'border-slate-800 bg-slate-900 text-slate-500'
                }`}
              >
                {ROTULO_NIVEL[n].texto}
              </button>
            )
          })}
        </div>

        {baralho.length === 0 ? (
          // Nunca deixar tela vazia (caso de borda da seção 4.4)
          <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
            <Info className="h-8 w-8 text-slate-600" aria-hidden />
            <p className="text-base text-slate-300">
              Nenhuma carta para esta combinação de níveis.
            </p>
            <p className="text-sm text-slate-500">Ligue outro nível ali em cima.</p>
          </div>
        ) : (
          <div className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8 text-center">
            {carta ? (
              <>
                <span
                  className={`mx-auto mb-5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${nivel.cor}`}
                >
                  {nivel.texto}
                </span>
                <p className="text-2xl font-semibold leading-relaxed text-white">{carta.texto}</p>
              </>
            ) : (
              <>
                <p className="text-xl text-slate-300">
                  {baralho.length} cartas escolhidas para a suíte {suite.numero}.
                </p>
                <p className="mt-2 text-base text-slate-500">Tirem a primeira quando quiserem.</p>
              </>
            )}
          </div>
        )}

        <Botao onClick={tirarCarta} className="mt-6 flex w-full items-center justify-center gap-2">
          <Shuffle className="h-5 w-5" aria-hidden />
          {carta ? 'Próxima carta' : 'Tirar a primeira carta'}
        </Botao>

        <p className="mt-4 text-center text-xs text-slate-600">
          {jogadas} carta{jogadas === 1 ? '' : 's'} nesta sessão · qualquer uma pode ser recusada
        </p>
      </Pagina>
      <BarraMenu />
    </>
  )
}
