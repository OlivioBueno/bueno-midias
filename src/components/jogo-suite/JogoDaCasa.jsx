'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ROTEIRO_CASA,
  NOMES_JOGOS_CASA,
  NIVEIS,
  cartasDaCasa,
  facesDaCasa,
  verdadeDesejoDaCasa,
  finaisDaCasa,
  sortearInedito,
} from '@/lib/conteudo'
import { Botao, Cabecalho, Pagina, AvisoLimites, ROTULO_NIVEL } from './ui'
import MolduraJogo, { Palco, PalcoVazio } from './MolduraJogo'
import { JogoDeCartas } from './Baralho'
import { Rolagem } from './DadosEroticos'
import { Rodada } from './VerdadeOuDesejo'

export const NOME_CASA = 'Jogo da Casa'
export const DESCRICAO_CASA = 'Comece do mais leve para o mais picante, deixando fluir.'

// Jogo 4 — Jogo da Casa: o roteiro do Viva. Etapas em lib/conteudo/casa.js:
// Verdade ou Desejo → Dados → Cartas, no Leve, depois no Médio, depois no
// Picante (com o conteúdo explícito), e a Grande Final.
//
// Cada etapa tem uma cota de jogadas. Cumprida a cota, aparece "Próxima
// etapa"; o casal pode continuar jogando a etapa quanto quiser, e também
// pode pular a qualquer momento. O nível é o da etapa (não dá para
// trocar aqui — é justamente o ponto do roteiro).
export default function JogoDaCasa({ suite, onTrocarSuite, onVoltarMenu }) {
  const [comecou, setComecou] = useState(false)
  const [indice, setIndice] = useState(0)
  const [feitas, setFeitas] = useState(0)
  const etapa = ROTEIRO_CASA[indice]

  // Conteúdo da etapa, filtrado pela suíte + nível da etapa. Memoizado
  // para não ser refeito a cada jogada.
  const conteudo = useMemo(() => {
    if (etapa.jogo === 'verdade') return verdadeDesejoDaCasa(suite, etapa.nivel)
    if (etapa.jogo === 'dados') return facesDaCasa(suite, etapa.nivel)
    if (etapa.jogo === 'baralho') return cartasDaCasa(suite, etapa.nivel)
    return null
  }, [suite, etapa])

  function avancar() {
    if (indice >= ROTEIRO_CASA.length - 1) return
    setIndice(indice + 1)
    setFeitas(0)
  }

  function recomecar() {
    setIndice(0)
    setFeitas(0)
    setComecou(false)
  }

  if (!comecou) return <Abertura suite={suite} onComecar={() => setComecou(true)} onTrocarSuite={onTrocarSuite} onVoltarMenu={onVoltarMenu} />

  if (etapa.jogo === 'final') {
    return <GrandeFinal suite={suite} onRecomecar={recomecar} onTrocarSuite={onTrocarSuite} onVoltarMenu={onVoltarMenu} />
  }

  const chave = `${indice}-${suite.numero}`
  const comum = {
    suite,
    nivel: etapa.nivel,
    jogo: `${NOME_CASA} · ${NOMES_JOGOS_CASA[etapa.jogo]}`,
    cabecalho: <Progresso indice={indice} feitas={feitas} onAvancar={avancar} />,
    onJogada: () => setFeitas((n) => n + 1),
    onTrocarSuite,
    onVoltarMenu,
  }

  if (etapa.jogo === 'verdade') return <Rodada key={chave} {...comum} listas={conteudo} />
  if (etapa.jogo === 'dados') return <Rolagem key={chave} {...comum} faces={conteudo} />
  return <JogoDeCartas key={chave} {...comum} cartas={conteudo} />
}

// Tela de abertura: explica o roteiro antes de começar.
function Abertura({ suite, onComecar, onTrocarSuite, onVoltarMenu }) {
  const etapas = ROTEIRO_CASA.filter((e) => e.jogo !== 'final')
  return (
    <>
      <Cabecalho suite={suite} onTrocarSuite={onTrocarSuite} onVoltarMenu={onVoltarMenu} />
      <Pagina>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300/80">{NOME_CASA}</p>
        <h1 className="mt-1 text-2xl font-bold text-white">{DESCRICAO_CASA}</h1>
        <p className="mt-2 text-base text-slate-400">
          A casa conduz. Vocês só jogam. São {etapas.length} etapas curtas e uma grande final, subindo o clima aos poucos.
        </p>

        <ol className="mt-6 space-y-3">
          {NIVEIS.map((nivel) => {
            const r = ROTULO_NIVEL[nivel]
            const doNivel = etapas.filter((e) => e.nivel === nivel)
            return (
              <li key={nivel} className={`rounded-2xl border p-4 ${r.botao}`}>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">{r.texto}</span>
                  <span className="text-xs opacity-70">{doNivel.reduce((s, e) => s + e.jogadas, 0)} jogadas</span>
                </div>
                <p className="mt-1 text-sm opacity-80">{doNivel.map((e) => NOMES_JOGOS_CASA[e.jogo]).join(' → ')}</p>
              </li>
            )
          })}
          <li className="rounded-2xl border border-rose-600 bg-gradient-to-r from-rose-900/60 to-rose-950/60 p-4 text-rose-100">
            <span className="text-lg font-bold">Grande final</span>
            <p className="mt-1 text-sm opacity-80">A última carta da noite. Sem rodeios.</p>
          </li>
        </ol>

        <div className="mt-6 rounded-xl border border-rose-950/70 bg-rose-950/20 p-4 text-sm leading-relaxed text-slate-300">
          No Picante as cartas falam de sexo sem economizar palavras. É para os dois se divertirem e tirarem o sexo da rotina. Qualquer carta
          pode ser recusada, sempre.
        </div>

        <Botao onClick={onComecar} className="mt-6 w-full">
          Começar pelo Leve
        </Botao>
        <AvisoLimites className="mt-6" />
      </Pagina>
    </>
  )
}

// Barra de progresso: uma bolinha por etapa, colorida pelo nível, mais o
// texto da etapa atual e o botão de avançar quando a cota foi cumprida.
function Progresso({ indice, feitas, onAvancar }) {
  const etapa = ROTEIRO_CASA[indice]
  const total = ROTEIRO_CASA.length
  const cumpriu = feitas >= etapa.jogadas
  const cor = { leve: 'bg-sky-400', medio: 'bg-amber-400', picante: 'bg-rose-500' }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex items-center gap-1.5" aria-hidden>
        {ROTEIRO_CASA.map((e, i) => (
          <motion.span
            key={i}
            layout
            className={`h-2 flex-1 rounded-full ${i < indice ? cor[e.nivel] : i === indice ? cor[e.nivel] : 'bg-slate-800'} ${
              i === indice ? 'ring-2 ring-white/60' : ''
            } ${i > indice ? 'opacity-60' : ''}`}
            animate={i === indice ? { scaleY: [1, 1.6, 1] } : {}}
            transition={{ duration: 0.6 }}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">
            Etapa {indice + 1} de {total} · {NOMES_JOGOS_CASA[etapa.jogo]}
          </p>
          <p className="text-xs text-slate-400" aria-live="polite">
            {cumpriu ? 'Cota cumprida. Continuem ou avancem.' : `${feitas} de ${etapa.jogadas} jogadas`}
          </p>
        </div>
        {cumpriu ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <Botao onClick={onAvancar} className="min-h-[44px] shrink-0 px-4 text-sm">
              Próxima etapa →
            </Botao>
          </motion.div>
        ) : (
          <button
            type="button"
            onClick={onAvancar}
            className="min-h-[44px] shrink-0 rounded-lg px-3 text-sm text-slate-500 underline underline-offset-4 hover:text-white"
          >
            pular
          </button>
        )}
      </div>
    </div>
  )
}

// Grande final: uma carta explícita, sorteada entre as compatíveis com a
// suíte. "Outra ideia" re-sorteia; "Encerrar" volta ao menu.
function GrandeFinal({ suite, onRecomecar, onTrocarSuite, onVoltarMenu }) {
  const finais = useMemo(() => finaisDaCasa(suite), [suite])
  const [carta, setCarta] = useState(null)
  const [ideias, setIdeias] = useState(0)
  const [usados, setUsados] = useState([]) // sem repetição na sessão

  function sortear() {
    const r = sortearInedito(finais, usados)
    if (!r) return
    setCarta(r.item)
    setUsados(r.usados)
    setIdeias((n) => n + 1)
  }

  return (
    <MolduraJogo
      suite={suite}
      nivel="picante"
      jogo={`${NOME_CASA} · Grande final`}
      gatilho={ideias}
      acao={
        finais.length > 0 && (
          <div className="grid gap-3">
            <Botao onClick={sortear} className="w-full">
              {carta ? 'Outra ideia' : 'Revelar a grande final'}
            </Botao>
            {carta && (
              <div className="grid grid-cols-2 gap-3">
                <Botao variante="contorno" onClick={onRecomecar}>
                  Jogar de novo
                </Botao>
                <Botao variante="contorno" onClick={onVoltarMenu}>
                  Encerrar por hoje
                </Botao>
              </div>
            )}
          </div>
        )
      }
      onTrocarSuite={onTrocarSuite}
      onVoltarMenu={onVoltarMenu}
    >
      {finais.length === 0 ? (
        <PalcoVazio>
          <p className="text-lg font-medium text-slate-200">Sem final para esta suíte.</p>
        </PalcoVazio>
      ) : (
        <Palco className="border-rose-500/70 shadow-rose-900/60">
          {carta ? (
            <motion.div key={carta.id} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
              <span className="mx-auto mb-5 inline-block rounded-full bg-rose-500/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-rose-100">
                Grande final
              </span>
              <p className="text-2xl font-semibold leading-relaxed text-white">{carta.texto}</p>
            </motion.div>
          ) : (
            <>
              <p className="text-5xl" aria-hidden>
                🔥
              </p>
              <p className="mt-4 text-xl text-slate-200">Chegaram até aqui. Agora a casa entrega a última carta.</p>
              <p className="mt-2 text-base text-slate-400">Celular na mesa depois desta.</p>
            </>
          )}
        </Palco>
      )}
    </MolduraJogo>
  )
}
