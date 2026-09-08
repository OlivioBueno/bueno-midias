'use client'

import { useMemo } from 'react'
import { CARTAS, INSTRUCOES, RECURSOS_UNIVERSAIS, filtrarConteudo, rotuloRecurso, facesDosDados } from '@/lib/conteudo'
import { Cabecalho, Pagina, AvisoLimites, BlocoRamal } from './ui'
import { NOME_BARALHO } from './Baralho'
import { NOME_DADOS } from './DadosEroticos'
import { NOME_VERDADE } from './VerdadeOuDesejo'
import { NOME_CASA, DESCRICAO_CASA } from './JogoDaCasa'

// Tela [3] — menu do jogo. Mostra só o que a suíte permite: as contagens
// já vêm filtradas, e os recursos do quarto aparecem como chips para o
// casal conferir que está no quarto certo. A Sugestão da Casa aparece
// em pop-up a cada 3 jogadas (ver Sugestoes.jsx), não aqui.
export default function MenuJogo({ suite, onJogar, onInstrucoes, onTrocarSuite }) {
  const totalCartas = useMemo(() => filtrarConteudo(CARTAS, suite).length, [suite])
  const totalInstrucoes = useMemo(() => filtrarConteudo(INSTRUCOES, suite).length, [suite])
  const cenarios = useMemo(() => facesDosDados(suite, 'leve').lugares.length, [suite])
  const diferenciais = suite.recursos.filter((r) => !RECURSOS_UNIVERSAIS.includes(r))

  const jogos = [
    { id: 'baralho', titulo: NOME_BARALHO, desc: `${totalCartas} cartas escolhidas para esta suíte`, icone: '🃏' },
    { id: 'dados', titulo: NOME_DADOS, desc: `Ação, lugar e cenário · ${cenarios} cenários nesta suíte`, icone: '🎲' },
    { id: 'verdade', titulo: NOME_VERDADE, desc: 'Um pergunta, o outro escolhe', icone: '💬' },
  ]

  const cartao =
    'flex min-h-[84px] w-full items-center gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 px-5 text-left transition-colors hover:border-rose-600'

  return (
    <>
      <Cabecalho suite={suite} onTrocarSuite={onTrocarSuite} />
      <Pagina>
        <h1 className="text-2xl font-bold text-white">Boa estadia.</h1>
        <p className="mt-1 text-base text-slate-400">A gente já sabe o que vocês estão pensando. Por onde começam?</p>

        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-slate-500">Jogo da Casa</p>
        <button
          type="button"
          onClick={() => onJogar('casa')}
          className="mt-2 flex min-h-[96px] w-full items-center gap-4 rounded-2xl border border-rose-600 bg-gradient-to-br from-rose-950/80 via-[#1a0f1d] to-slate-950 px-5 text-left shadow-lg shadow-rose-950/40 transition-colors hover:border-rose-400"
        >
          <span aria-hidden className="text-3xl">
            🔥
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-semibold text-white">{NOME_CASA}</span>
            <span className="block text-sm text-rose-100/80">{DESCRICAO_CASA}</span>
          </span>
        </button>

        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-slate-500">Jogos avulsos</p>
        <ul className="mt-2 grid gap-3">
          {jogos.map((j) => (
            <li key={j.id}>
              <button type="button" onClick={() => onJogar(j.id)} className={cartao}>
                <span aria-hidden className="text-3xl">
                  {j.icone}
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-white">{j.titulo}</span>
                  <span className="block text-sm text-slate-400">{j.desc}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-slate-500">Sua suíte</p>
        <button type="button" onClick={onInstrucoes} className={`${cartao} mt-2`}>
          <span aria-hidden className="text-3xl">
            📖
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-semibold text-white">Como usar sua suíte</span>
            <span className="block text-sm text-slate-400">{totalInstrucoes} instruções rápidas</span>
          </span>
        </button>

        {diferenciais.length > 0 && (
          <div className="mt-6">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Nesta suíte vocês têm</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {diferenciais.map((r) => (
                <li key={r} className="rounded-full border border-rose-900/60 bg-rose-950/30 px-3 py-1.5 text-sm text-rose-100">
                  {rotuloRecurso(r)}
                </li>
              ))}
            </ul>
          </div>
        )}

        <BlocoRamal className="mt-6" />
        <AvisoLimites className="mt-6" />
      </Pagina>
    </>
  )
}
