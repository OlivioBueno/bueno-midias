'use client'

import { useMemo, useState } from 'react'
import { CARTAS, EXPLICITO_NOS_JOGOS_AVULSOS, cartasDaCasa, filtrarConteudo, sortearInedito } from '@/lib/conteudo'
import { Botao } from './ui'
import EscolhaNivel from './EscolhaNivel'
import MolduraJogo, { Palco, PalcoVazio } from './MolduraJogo'

export const NOME_BARALHO = 'Baralho de cartas'

// Baralho avulso: só o aprovado, salvo se a chave em lib/conteudo/casa.js
// liberar o conteúdo explícito também aqui.
const baralhoAvulso = (suite, nivel) =>
  EXPLICITO_NOS_JOGOS_AVULSOS ? cartasDaCasa(suite, nivel) : filtrarConteudo(CARTAS, suite, { nivel })

// Jogo 1 — baralho de cartas (telas [4] e [5] do briefing).
//
// O baralho é sempre o já filtrado por suíte + nível; o sorteio nunca
// repete a carta imediatamente anterior. Se o baralho filtrado ficar
// vazio, avisa e sugere trocar de nível.
export default function Baralho({ suite, nivel, onEscolherNivel, onTrocarNivel, onTrocarSuite, onVoltarMenu }) {
  if (!nivel) {
    return (
      <EscolhaNivel
        suite={suite}
        jogo={NOME_BARALHO}
        detalhe={(n) => `${baralhoAvulso(suite, n).length} cartas`}
        onEscolher={onEscolherNivel}
        onTrocarSuite={onTrocarSuite}
        onVoltarMenu={onVoltarMenu}
      />
    )
  }
  return (
    <JogoDeCartas
      key={nivel}
      suite={suite}
      nivel={nivel}
      cartas={baralhoAvulso(suite, nivel)}
      onTrocarNivel={onTrocarNivel}
      onTrocarSuite={onTrocarSuite}
      onVoltarMenu={onVoltarMenu}
    />
  )
}

// Tela de jogo reutilizável: recebe o baralho pronto (`cartas`). O Jogo
// da Casa passa o baralho da etapa, um `cabecalho` com o progresso e
// `onJogada` para contar as cartas reveladas.
export function JogoDeCartas({ suite, nivel, cartas, jogo = NOME_BARALHO, cabecalho, onJogada, ...navegacao }) {
  const baralho = useMemo(() => cartas ?? [], [cartas])
  const [carta, setCarta] = useState(null)
  const [reveladas, setReveladas] = useState(0)
  // Sem repetição na sessão: ids que já saíram. Quando todas saírem, o
  // baralho reembaralha e a tela avisa.
  const [usados, setUsados] = useState([])
  const [reembaralhou, setReembaralhou] = useState(false)

  function proxima() {
    const r = sortearInedito(baralho, usados)
    if (!r) return
    setCarta(r.item)
    setUsados(r.usados)
    setReembaralhou(r.reiniciou)
    setReveladas((n) => n + 1)
    onJogada?.()
  }

  const restantes = baralho.length - usados.length

  return (
    <MolduraJogo
      suite={suite}
      nivel={nivel}
      jogo={jogo}
      cabecalho={cabecalho}
      gatilho={reveladas}
      contador={`${reveladas} carta${reveladas === 1 ? '' : 's'} nesta rodada · ${restantes} inédita${restantes === 1 ? '' : 's'} no baralho`}
      acao={
        baralho.length > 0 && (
          <Botao onClick={proxima} className="w-full">
            {carta ? 'Próxima carta' : 'Tirar a primeira carta'}
          </Botao>
        )
      }
      {...navegacao}
    >
      {baralho.length === 0 ? (
        <PalcoVazio>
          <p className="text-lg font-medium text-slate-200">Sem cartas para este nível nesta suíte.</p>
          <p className="text-base text-slate-400">Experimentem outro nível, que o jogo continua.</p>
          {navegacao.onTrocarNivel && (
            <Botao variante="contorno" onClick={navegacao.onTrocarNivel}>
              Trocar nível
            </Botao>
          )}
        </PalcoVazio>
      ) : (
        <Palco>
          {carta ? (
            <>
              <span className="mx-auto mb-5 inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-rose-100">
                {carta.categoria}
              </span>
              <p className="text-2xl font-semibold leading-relaxed text-white">{carta.texto}</p>
              {carta.tempoSugerido && <p className="mt-5 text-sm text-rose-200/70">Tempo sugerido: {carta.tempoSugerido}</p>}
              {reembaralhou && (
                <p className="mt-4 text-xs text-amber-200/80" aria-live="polite">
                  Todas as cartas já saíram. Embaralhamos de novo.
                </p>
              )}
            </>
          ) : (
            <>
              <p className="text-xl text-slate-200">
                {baralho.length} cartas prontas para a suíte {suite.numero}.
              </p>
              <p className="mt-2 text-base text-slate-400">Tirem a primeira quando quiserem.</p>
            </>
          )}
        </Palco>
      )}
    </MolduraJogo>
  )
}
