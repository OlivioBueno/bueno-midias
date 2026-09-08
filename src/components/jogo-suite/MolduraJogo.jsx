'use client'

import { useEffect, useRef } from 'react'
import { Cabecalho, Pagina, AvisoLimites, ROTULO_NIVEL } from './ui'
import { useSugestoes } from './Sugestoes'

// Moldura comum das telas de jogo (tela [5] do briefing): cabeçalho com
// a suíte, chip do jogo + chip do nível, um `cabecalho` opcional (o
// Jogo da Casa põe o progresso aqui), o palco (children), a ação
// principal, um contador e os atalhos trocar nível / trocar suíte / menu.
//
// `gatilho` sobe a cada jogada; cada subida é registrada no provedor de
// sugestões, que abre o pop-up da Sugestão da Casa a cada 3 jogadas.
//
// Sem `onTrocarNivel` (roteiro da Casa, nível fixo) os atalhos de nível
// somem.
export default function MolduraJogo({
  suite,
  nivel,
  jogo,
  cabecalho,
  children,
  acao,
  contador,
  gatilho = 0,
  onTrocarNivel,
  onTrocarSuite,
  onVoltarMenu,
}) {
  const rotulo = ROTULO_NIVEL[nivel]
  const atalho = 'min-h-[44px] text-sm text-slate-400 underline underline-offset-4 hover:text-white'

  const sugestoes = useSugestoes()
  const gatilhoAnterior = useRef(gatilho)
  useEffect(() => {
    if (gatilho === gatilhoAnterior.current) return
    gatilhoAnterior.current = gatilho
    if (gatilho > 0) sugestoes?.registrarJogada()
  }, [gatilho, sugestoes])

  return (
    <>
      <Cabecalho suite={suite} onTrocarSuite={onTrocarSuite} onVoltarMenu={onVoltarMenu} />
      <Pagina>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {jogo && (
              <span className="truncate rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-sm font-semibold text-slate-200">
                {jogo}
              </span>
            )}
            <span className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${rotulo.chip}`}>{rotulo.texto}</span>
          </div>
          {onTrocarNivel && (
            <button type="button" onClick={onTrocarNivel} className={`${atalho} shrink-0 rounded-lg px-3`}>
              trocar nível
            </button>
          )}
        </div>

        {cabecalho && <div className="mb-5">{cabecalho}</div>}

        {children}

        {acao && <div className="mt-6">{acao}</div>}

        {contador && <p className="mt-3 text-center text-xs text-slate-600">{contador}</p>}

        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {onTrocarNivel && (
            <button type="button" onClick={onTrocarNivel} className={atalho}>
              trocar nível
            </button>
          )}
          <button type="button" onClick={onTrocarSuite} className={atalho}>
            trocar suíte
          </button>
          <button type="button" onClick={onVoltarMenu} className={atalho}>
            voltar ao menu
          </button>
        </div>

        <AvisoLimites className="mt-4" />
      </Pagina>
    </>
  )
}

/** Palco padrão: caixa escura em degradê onde a carta/jogada aparece. */
export function Palco({ children, className = '' }) {
  return (
    <div
      className={`flex min-h-[300px] flex-col justify-center rounded-3xl border border-rose-800/60 bg-gradient-to-br from-rose-950/70 via-[#1a0f1d] to-[#0c0a12] p-8 text-center shadow-2xl shadow-rose-950/40 ${className}`}
    >
      {children}
    </div>
  )
}

/** Palco vazio: aviso amigável quando o filtro não deixou nada. */
export function PalcoVazio({ children }) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 text-center">
      {children}
    </div>
  )
}
