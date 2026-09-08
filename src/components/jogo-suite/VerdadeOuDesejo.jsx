'use client'

import { useMemo, useState } from 'react'
import { EXPLICITO_NOS_JOGOS_AVULSOS, sortearInedito, separarVerdadeDesejo, verdadeDesejoDaCasa } from '@/lib/conteudo'
import { Botao } from './ui'
import EscolhaNivel from './EscolhaNivel'
import MolduraJogo, { Palco } from './MolduraJogo'

export const NOME_VERDADE = 'Verdade ou Desejo'

// Jogo 3 — Verdade ou Desejo. Usa SÓ o baralho aprovado: "Verdade" tira
// das cartas de categoria Verdade; "Desejo" tira das de Ação, Desafio e
// Suíte. A separação (pura, testada) vive em lib/conteudo/verdade-desejo.js.
const listasAvulsas = (suite, nivel) =>
  EXPLICITO_NOS_JOGOS_AVULSOS ? verdadeDesejoDaCasa(suite, nivel) : separarVerdadeDesejo(suite, nivel)

export default function VerdadeOuDesejo({ suite, nivel, onEscolherNivel, onTrocarNivel, onTrocarSuite, onVoltarMenu }) {
  if (!nivel) {
    return (
      <EscolhaNivel
        suite={suite}
        jogo={NOME_VERDADE}
        detalhe={(n) => {
          const { verdades, desejos } = listasAvulsas(suite, n)
          return `${verdades.length} verdades · ${desejos.length} desejos`
        }}
        onEscolher={onEscolherNivel}
        onTrocarSuite={onTrocarSuite}
        onVoltarMenu={onVoltarMenu}
      />
    )
  }
  return (
    <Rodada
      key={nivel}
      suite={suite}
      nivel={nivel}
      listas={listasAvulsas(suite, nivel)}
      onTrocarNivel={onTrocarNivel}
      onTrocarSuite={onTrocarSuite}
      onVoltarMenu={onVoltarMenu}
    />
  )
}

// Tela de jogo reutilizável: recebe `listas` = { verdades, desejos } já
// filtradas. O Jogo da Casa passa as da etapa + `cabecalho` + `onJogada`.
export function Rodada({ suite, nivel, listas, jogo = NOME_VERDADE, cabecalho, onJogada, ...navegacao }) {
  const { verdades, desejos } = useMemo(() => listas ?? { verdades: [], desejos: [] }, [listas])
  const [carta, setCarta] = useState(null)
  const [tipo, setTipo] = useState(null) // 'verdade' | 'desejo'
  const [rodadas, setRodadas] = useState(0)
  // Sem repetição na sessão, uma lista de usados por pilha.
  const [usados, setUsados] = useState({ verdade: [], desejo: [] })
  const [reembaralhou, setReembaralhou] = useState(false)

  function tirar(escolha) {
    const lista = escolha === 'verdade' ? verdades : desejos
    const r = sortearInedito(lista, usados[escolha])
    if (!r) return
    setCarta(r.item)
    setTipo(escolha)
    setUsados({ ...usados, [escolha]: r.usados })
    setReembaralhou(r.reiniciou)
    setRodadas((n) => n + 1)
    onJogada?.()
  }

  const restantes = (lista, chave) => lista.length - usados[chave].length

  return (
    <MolduraJogo
      suite={suite}
      nivel={nivel}
      jogo={jogo}
      cabecalho={cabecalho}
      gatilho={rodadas}
      contador={`${rodadas} rodada${rodadas === 1 ? '' : 's'} · ${restantes(verdades, 'verdade')} verdades e ${restantes(desejos, 'desejo')} desejos inéditos`}
      acao={
        <div className="grid grid-cols-2 gap-3">
          <Botao variante="contorno" onClick={() => tirar('verdade')} disabled={verdades.length === 0}>
            Verdade
          </Botao>
          <Botao onClick={() => tirar('desejo')} disabled={desejos.length === 0}>
            Desejo
          </Botao>
        </div>
      }
      {...navegacao}
    >
      <Palco>
        {carta ? (
          <>
            <span className="mx-auto mb-5 inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-rose-100">
              {tipo === 'verdade' ? 'Verdade' : 'Desejo'}
            </span>
            <p className="text-2xl font-semibold leading-relaxed text-white">{carta.texto}</p>
            {carta.tempoSugerido && <p className="mt-5 text-sm text-rose-200/70">Tempo sugerido: {carta.tempoSugerido}</p>}
            {reembaralhou && (
              <p className="mt-4 text-xs text-amber-200/80" aria-live="polite">
                {tipo === 'verdade' ? 'Todas as verdades' : 'Todos os desejos'} já saíram. Embaralhamos de novo.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-xl text-slate-200">Um pergunta. O outro escolhe: verdade ou desejo?</p>
            <p className="mt-2 text-base text-slate-400">Quem responde, escolhe. Quem escolheu, cumpre.</p>
          </>
        )}
      </Palco>
    </MolduraJogo>
  )
}
