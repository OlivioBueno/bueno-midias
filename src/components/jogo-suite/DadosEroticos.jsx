'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EXPLICITO_NOS_JOGOS_AVULSOS, facesDaCasa, facesDosDados, rolarFaces } from '@/lib/conteudo'
import { Botao } from './ui'
import EscolhaNivel from './EscolhaNivel'
import MolduraJogo, { PalcoVazio } from './MolduraJogo'

export const NOME_DADOS = 'Dados eróticos'

// Jogo 2 — dados eróticos. Três dados: ação + parte do corpo + lugar
// da suíte. Ação e parte seguem o nível; o lugar segue os recursos do
// quarto (banheira só sai em suíte com banheira, etc.).
//
// Animação da rolagem: os três dados tremem e passam por faces
// aleatórias (flicker) e param um de cada vez — Ação, depois Onde,
// depois Cenário — com um "pulo" de aterrissagem. A frase completa
// aparece quando o último para. O resultado é sorteado ANTES da
// animação começar (rolarDados), então a animação é só visual: nada
// muda no que a suíte/nível permitem.
//
// Quem prefere menos movimento (prefers-reduced-motion) recebe o
// resultado na hora, sem tremer.
const facesAvulsas = (suite, nivel) => (EXPLICITO_NOS_JOGOS_AVULSOS ? facesDaCasa(suite, nivel) : facesDosDados(suite, nivel))

export default function DadosEroticos({ suite, nivel, onEscolherNivel, onTrocarNivel, onTrocarSuite, onVoltarMenu }) {
  if (!nivel) {
    return (
      <EscolhaNivel
        suite={suite}
        jogo={NOME_DADOS}
        detalhe={(n) => {
          const f = facesAvulsas(suite, n)
          return `${f.acoes.length * f.partes.length * f.lugares.length} combinações`
        }}
        onEscolher={onEscolherNivel}
        onTrocarSuite={onTrocarSuite}
        onVoltarMenu={onVoltarMenu}
      />
    )
  }
  return (
    <Rolagem
      key={nivel}
      suite={suite}
      nivel={nivel}
      faces={facesAvulsas(suite, nivel)}
      onTrocarNivel={onTrocarNivel}
      onTrocarSuite={onTrocarSuite}
      onVoltarMenu={onVoltarMenu}
    />
  )
}

// Sem repetição na sessão: cada dado só mostra faces inéditas até esgotar
// (aí reembaralha sozinho), e a frase completa não se repete enquanto
// der. A regra vive em lib/conteudo/dados.js (rolarFaces), testada.
const USADOS_INICIAL = { acao: [], parte: [], lugar: [], frases: [] }

// Ordem e ritmo da parada de cada dado (ms depois do toque em "Rolar").
const DADOS = [
  { chave: 'acao', lista: 'acoes', rotulo: 'Ação', para: 700 },
  { chave: 'parte', lista: 'partes', rotulo: 'Onde', para: 1050 },
  { chave: 'lugar', lista: 'lugares', rotulo: 'Cenário', para: 1400 },
]
const INTERVALO_FLICKER_MS = 70

const aleatoria = (lista) => lista[Math.floor(Math.random() * lista.length)]

// Tela de jogo reutilizável: recebe as `faces` prontas. O Jogo da Casa
// passa as da etapa + `cabecalho` + `onJogada`.
export function Rolagem({ suite, nivel, faces: facesRecebidas, jogo = NOME_DADOS, cabecalho, onJogada, ...navegacao }) {
  const faces = useMemo(() => facesRecebidas ?? { acoes: [], partes: [], lugares: [] }, [facesRecebidas])
  const possivel = faces.acoes.length > 0 && faces.partes.length > 0 && faces.lugares.length > 0
  const menosMovimento = useReducedMotion()

  const [jogada, setJogada] = useState(null) // resultado final da última rolagem
  const [rolagens, setRolagens] = useState(0)
  const [rolando, setRolando] = useState(false)
  const [parados, setParados] = useState([true, true, true]) // um por dado
  const [flicker, setFlicker] = useState(null) // faces temporárias enquanto roda
  const [usados, setUsados] = useState(USADOS_INICIAL)
  const temporizadores = useRef([])

  useEffect(() => () => temporizadores.current.forEach(clearTimeout), [])

  function rolar() {
    if (rolando) return
    const nova = rolarFaces(faces, usados)
    if (!nova) return
    setUsados(nova.usados)

    if (menosMovimento) {
      setJogada(nova)
      setRolagens((n) => n + 1)
      onJogada?.()
      return
    }

    setRolando(true)
    setParados([false, false, false])
    setJogada(nova)

    // Flicker: troca as faces visíveis rapidamente enquanto o dado roda.
    const flickerId = setInterval(() => {
      setFlicker({ acao: aleatoria(faces.acoes), parte: aleatoria(faces.partes), lugar: aleatoria(faces.lugares) })
    }, INTERVALO_FLICKER_MS)

    // Cada dado para na sua vez, com um toque de vibração no celular.
    const paradas = DADOS.map((d, i) =>
      setTimeout(() => {
        setParados((p) => p.map((v, j) => (j === i ? true : v)))
        try {
          navigator.vibrate?.(i === DADOS.length - 1 ? 40 : 15)
        } catch {
          /* sem vibração, sem problema */
        }
        if (i === DADOS.length - 1) {
          clearInterval(flickerId)
          setFlicker(null)
          setRolando(false)
          setRolagens((n) => n + 1)
          onJogada?.()
        }
      }, d.para)
    )
    temporizadores.current = [...paradas, flickerId]
  }

  const terminou = jogada && !rolando

  return (
    <MolduraJogo
      suite={suite}
      nivel={nivel}
      jogo={jogo}
      cabecalho={cabecalho}
      gatilho={rolagens}
      contador={`${rolagens} rolagem${rolagens === 1 ? '' : 'ns'} nesta rodada · nenhuma jogada se repete`}
      acao={
        possivel && (
          <Botao onClick={rolar} disabled={rolando} className="w-full">
            {rolando ? 'Rolando…' : jogada ? 'Rolar de novo' : 'Rolar os dados'}
          </Botao>
        )
      }
      {...navegacao}
    >
      {!possivel ? (
        <PalcoVazio>
          <p className="text-lg font-medium text-slate-200">Sem dados para este nível nesta suíte.</p>
          {navegacao.onTrocarNivel && (
            <Botao variante="contorno" onClick={navegacao.onTrocarNivel}>
              Trocar nível
            </Botao>
          )}
        </PalcoVazio>
      ) : (
        <div
          role="button"
          tabIndex={0}
          aria-label={rolando ? 'Rolando os dados' : 'Rolar os dados'}
          aria-busy={rolando}
          onClick={rolar}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), rolar())}
          className="flex min-h-[300px] cursor-pointer select-none flex-col justify-center rounded-3xl border border-rose-800/60 bg-gradient-to-br from-rose-950/70 via-[#1a0f1d] to-[#0c0a12] p-6 text-center shadow-2xl shadow-rose-950/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          {jogada ? (
            <>
              <div className="grid gap-3">
                {DADOS.map((d, i) => (
                  <Dado
                    key={d.chave}
                    rotulo={d.rotulo}
                    rolando={!parados[i]}
                    texto={(parados[i] ? jogada[d.chave] : flicker?.[d.chave] ?? jogada[d.chave]).texto}
                    faceId={parados[i] ? jogada[d.chave].id : 'flicker'}
                  />
                ))}
              </div>
              <div className="mt-5 min-h-[56px]" aria-live="polite">
                <AnimatePresence mode="wait">
                  {terminou ? (
                    <motion.p
                      key={jogada.texto}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="text-lg leading-relaxed text-rose-100"
                    >
                      {jogada.texto}
                    </motion.p>
                  ) : (
                    <motion.p key="rolando" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-slate-500">
                      Rolando…
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <motion.p
                className="text-5xl"
                aria-hidden
                animate={menosMovimento ? {} : { rotate: [0, -6, 6, -4, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
              >
                🎲🎲🎲
              </motion.p>
              <p className="mt-4 text-xl text-slate-200">Três dados: o que fazer, onde e em que cenário.</p>
              <p className="mt-2 text-base text-slate-400">Quem rola, faz. Quem não rolou, recebe. Toque para rolar.</p>
            </>
          )}
        </div>
      )}
    </MolduraJogo>
  )
}

// Um dado: enquanto roda, treme, gira levemente e mostra a face em
// flicker desfocada; ao parar, "aterrissa" com um pulo e a face final
// entra nítida.
function Dado({ rotulo, texto, rolando, faceId }) {
  return (
    <motion.div
      animate={
        rolando
          ? { rotate: [0, -7, 7, -5, 5, 0], y: [0, -8, 0, -5, 0], scale: [1, 1.04, 0.98, 1.03, 1] }
          : { rotate: 0, y: 0, scale: 1 }
      }
      transition={rolando ? { duration: 0.45, repeat: Infinity, ease: 'easeInOut' } : { type: 'spring', stiffness: 380, damping: 18 }}
      className={`flex min-h-[96px] flex-col justify-center rounded-2xl border px-4 py-3 ${
        rolando ? 'border-rose-500/50 bg-rose-950/40' : 'border-white/10 bg-black/30'
      }`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-300/80">{rotulo}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={faceId}
          initial={rolando ? false : { scale: 0.6, opacity: 0, filter: 'blur(4px)' }}
          animate={{ scale: 1, opacity: 1, filter: rolando ? 'blur(1.5px)' : 'blur(0px)' }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          className={`mt-1 text-lg font-semibold leading-snug ${rolando ? 'text-rose-200/70' : 'text-white'}`}
        >
          {texto}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  )
}
