'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SUGESTOES, filtrarSugestoes, sortearInedito, deveSugerir } from '@/lib/conteudo'
import { Botao } from './ui'

// ─────────────────────────────────────────────────────────────
// Sugestão da Casa em POP-UP (pedido do Olívio, 08/09/2026): nada no
// rodapé. Em momentos ALEATÓRIOS — somando cartas, dados, verdade/desejo
// e Jogo da Casa — abre um pop-up com uma sugestão de consumo. O ritmo
// (mínimo, chance, máximo) está em lib/conteudo/ritmo-sugestoes.js.
//
// Regras (briefing, seção 7):
//   - filtrada pela suíte (mesmo motor das cartas) e pela janelaHorario;
//   - sorteio ponderado por `peso`;
//   - SEM REPETIR na sessão: só volta a sair quando todas já saíram.
//
// O contador de jogadas e o histórico vivem aqui, no provedor, para
// valerem para a sessão inteira e não por tela. Trocar de suíte zera.
// ─────────────────────────────────────────────────────────────

const Contexto = createContext(null)

export function ProvedorSugestoes({ suite, children }) {
  const usados = useRef([])
  const desdeUltima = useRef(0) // jogadas desde o último pop-up
  const [aberta, setAberta] = useState(null)

  useEffect(() => {
    usados.current = []
    desdeUltima.current = 0
    setAberta(null)
  }, [suite?.numero])

  const registrarJogada = useCallback(() => {
    desdeUltima.current += 1
    if (!deveSugerir(desdeUltima.current)) return
    const r = sortearInedito(filtrarSugestoes(SUGESTOES, suite, new Date()), usados.current, Math.random, { ponderado: true })
    if (!r) return // nada compatível com a suíte/horário: sem pop-up
    usados.current = r.usados
    desdeUltima.current = 0
    setAberta(r.item)
  }, [suite])

  const valor = useMemo(() => ({ registrarJogada }), [registrarJogada])

  return (
    <Contexto.Provider value={valor}>
      {children}
      <PopupSugestao sugestao={aberta} onFechar={() => setAberta(null)} />
    </Contexto.Provider>
  )
}

export function useSugestoes() {
  return useContext(Contexto)
}

function PopupSugestao({ sugestao, onFechar }) {
  const botaoFechar = useRef(null)

  useEffect(() => {
    if (!sugestao) return
    botaoFechar.current?.focus()
    const aoTeclar = (e) => e.key === 'Escape' && onFechar()
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [sugestao, onFechar])

  return (
    <AnimatePresence>
      {sugestao && (
        <motion.div
          key="fundo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onFechar}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-sugestao"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="w-full max-w-md rounded-3xl border border-amber-700/60 bg-gradient-to-b from-amber-950/80 to-[#0c0a12] p-6 text-center shadow-2xl shadow-black/60"
            style={{ marginBottom: 'calc(2.25rem + env(safe-area-inset-bottom))' }}
          >
            <p className="text-4xl" aria-hidden>
              🍸
            </p>
            <p id="titulo-sugestao" className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Sugestão da casa
            </p>
            <p className="mt-3 text-2xl font-semibold leading-snug text-white" aria-live="polite">
              {sugestao.texto}
            </p>
            <p className="mt-3 text-base text-amber-100/80">{sugestao.itemCardapio}</p>
            <p className="mt-1 text-sm text-slate-400">Peça pelo Ramal 9, no telefone da suíte.</p>

            <Botao ref={botaoFechar} onClick={onFechar} className="mt-6 w-full">
              Voltar ao jogo
            </Botao>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
