'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shuffle, Info, Martini, Dice5, Heart, Sparkles } from 'lucide-react'
import { useSuite } from '../ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina, Botao } from '../componentes'
import { baralhoDaSuite, NIVEIS } from '@/lib/suite/baralho'
import { sugestoesDaSuite, sortearSugestao } from '@/lib/suite/sugestoes'

// ─────────────────────────────────────────────────────────────
// Regra de ouro do cliente: não importa o nível escolhido no início,
// a cada 10 cartas jogadas o sistema sobe um estágio, até travar em
// "picante". `cartasReais` conta só as cartas de fato reveladas — as
// telas de sugestão não contam, senão a escalada e o intervalo de 3
// ficariam fora de ritmo (menos cartas reais do que o cliente pediu).
//
// Sugestão da casa entra sozinha a cada 3 cartas reais, direto na tela
// do jogo — não é preciso ir até o Cardápio para ver o empurrão de
// consumo.
// ─────────────────────────────────────────────────────────────

const JOGADAS_ANTES_DA_SUGESTAO = 3
const CHANCE_DE_SUGESTAO = 0.35
const CARTAS_POR_ESCALADA = 10

const MODOS = [
  { id: 'cartas', titulo: 'Baralho de cartas', desc: 'Desafios e perguntas para entrar no clima.', Icone: Shuffle },
  { id: 'dado', titulo: 'Dado erótico', desc: 'Role o dado e descubra quem faz o quê.', Icone: Dice5 },
  { id: 'verdade', titulo: 'Verdade ou desejo', desc: 'Escolham entre uma pergunta ou um pedido.', Icone: Heart },
  { id: 'sorte', titulo: 'Roleta do clima', desc: 'Uma ação rápida para mudar o ritmo.', Icone: Sparkles },
]

const JOGADAS_RAPIDAS = {
  dado: [
    'Quem tirar o maior número escolhe onde receber um beijo.',
    'O número sorteado é a quantidade de segundos de um beijo lento.',
    'Quem tirou o menor número faz uma massagem por 2 minutos.',
    'Cada um rola: a diferença entre os números vira tempo de carinho.',
    'O número sorteado indica quantos elogios sinceros devem ser trocados.',
    'Escolham juntos uma carta do baralho para cumprir agora.',
  ],
  verdade: [
    'Verdade: conte uma fantasia que ainda não compartilhou.',
    'Desejo: peça algo que gostaria de receber agora.',
    'Verdade: qual toque da outra pessoa mais te arrepia?',
    'Desejo: escolha uma música e dancem bem juntos.',
    'Verdade: o que você quer repetir hoje?',
    'Desejo: conduza a outra pessoa por um minuto, sem falar.',
  ],
  sorte: [
    'Beijo demorado. Quem interromper primeiro faz uma massagem.',
    'Um minuto olhando nos olhos, sem falar.',
    'Escolham uma peça de roupa para tirar, de comum acordo.',
    'Troquem um elogio que nunca disseram em voz alta.',
    'Abracem-se por 30 segundos antes da próxima rodada.',
    'Quem começou a rodada escolhe o próximo desafio.',
  ],
}

const ROTULO_NIVEL = {
  leve: { texto: 'Leve', cor: 'text-sky-300 border-sky-900 bg-sky-950/50' },
  medio: { texto: 'Médio', cor: 'text-amber-300 border-amber-900 bg-amber-950/50' },
  picante: { texto: 'Picante', cor: 'text-rose-300 border-rose-900 bg-rose-950/50' },
}

export default function Jogar() {
  const router = useRouter()
  const { suite, recursos, carregando, jogadas, registrarJogada } = useSuite()
  const [modo, setModo] = useState(null)
  const [nivelInicial, setNivelInicial] = useState(null)
  const [cartasReais, setCartasReais] = useState(0)
  const [carta, setCarta] = useState(null)
  const [sugestao, setSugestao] = useState(null)
  const [resultado, setResultado] = useState(null)
  const [jogadasDesdeSugestao, setJogadasDesdeSugestao] = useState(0)

  const nivelAtual = nivelInicial
    ? NIVEIS[
        Math.min(NIVEIS.indexOf(nivelInicial) + Math.floor(cartasReais / CARTAS_POR_ESCALADA), NIVEIS.length - 1)
      ]
    : null

  const baralho = useMemo(
    () => (nivelAtual ? baralhoDaSuite(recursos, [nivelAtual]) : []),
    [recursos, nivelAtual]
  )
  const sugestoesDisponiveis = useMemo(() => sugestoesDaSuite(recursos), [recursos])

  if (carregando) return <Carregando />
  if (!suite) {
    router.replace('/suite')
    return <Carregando texto="Identificando a suíte..." />
  }

  function comecar(nivel) {
    setNivelInicial(nivel)
    setCartasReais(0)
    setCarta(null)
    setSugestao(null)
    setResultado(null)
    setJogadasDesdeSugestao(0)
  }

  function trocarNivel() {
    setNivelInicial(null)
    setCarta(null)
    setSugestao(null)
    setResultado(null)
  }

  function escolherModo(novoModo) {
    setModo(novoModo)
    setNivelInicial(null)
    setCarta(null)
    setSugestao(null)
    setResultado(null)
    setJogadasDesdeSugestao(0)
  }

  function sortearCarta(baralhoAtual, cartaAnterior) {
    if (baralhoAtual.length === 0) return null
    let proxima = baralhoAtual[Math.floor(Math.random() * baralhoAtual.length)]
    if (baralhoAtual.length > 1) {
      while (proxima.id === cartaAnterior?.id) {
        proxima = baralhoAtual[Math.floor(Math.random() * baralhoAtual.length)]
      }
    }
    return proxima
  }

  function registrarJogadaComResultado(novoResultado) {
    const novaContagem = jogadasDesdeSugestao + 1
    registrarJogada()
    setSugestao(null)

    if (novaContagem >= JOGADAS_ANTES_DA_SUGESTAO && Math.random() < CHANCE_DE_SUGESTAO && sugestoesDisponiveis.length > 0) {
      setSugestao(sortearSugestao(sugestoesDisponiveis, sugestao?.id))
      setResultado(null)
      setJogadasDesdeSugestao(0)
      return true
    }

    setJogadasDesdeSugestao(novaContagem)
    setResultado(novoResultado)
    return false
  }

  function tirarCarta() {
    const proxima = sortearCarta(baralho, carta)
    if (!proxima) return
    const exibiuSugestao = registrarJogadaComResultado(proxima)
    if (!exibiuSugestao) {
      setCarta(proxima)
      setCartasReais((n) => n + 1)
    }
  }

  function jogarModoRapido() {
    const opcoes = JOGADAS_RAPIDAS[modo]
    registrarJogadaComResultado(opcoes[Math.floor(Math.random() * opcoes.length)])
  }

  if (!modo) {
    return (
      <>
        <CabecalhoSuite />
        <Pagina>
          <h1 className="text-2xl font-bold text-white">Escolham um jogo</h1>
          <p className="mt-1 text-base text-slate-400">Quatro jeitos de começar, no ritmo de vocês.</p>
          <div className="mt-6 grid gap-3">
            {MODOS.map(({ id, titulo, desc, Icone }) => (
              <button
                key={id}
                type="button"
                onClick={() => escolherModo(id)}
                className="flex min-h-[84px] w-full items-center gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 px-5 text-left transition-colors hover:border-rose-600"
              >
                <Icone className="h-7 w-7 shrink-0 text-rose-300" aria-hidden />
                <span>
                  <span className="block text-lg font-semibold text-white">{titulo}</span>
                  <span className="block text-sm text-slate-400">{desc}</span>
                </span>
              </button>
            ))}
          </div>
        </Pagina>
        <BarraMenu />
      </>
    )
  }

  if (modo === 'cartas' && !nivelInicial) {
    return (
      <>
        <CabecalhoSuite />
        <Pagina>
          <h1 className="text-2xl font-bold text-white">Em qual nível vocês começam?</h1>
          <p className="mt-1 text-base text-slate-400">
            A cada {CARTAS_POR_ESCALADA} cartas o jogo sobe o clima sozinho, até chegar em Picante.
          </p>
          <div className="mt-6 grid gap-3">
            {NIVEIS.map((nivel) => (
              <button
                key={nivel}
                onClick={() => comecar(nivel)}
                className={`min-h-[64px] rounded-xl border px-5 text-left text-lg font-bold transition-colors ${ROTULO_NIVEL[nivel].cor}`}
              >
                {ROTULO_NIVEL[nivel].texto}
              </button>
            ))}
          </div>
        </Pagina>
        <BarraMenu />
      </>
    )
  }

  if (modo !== 'cartas') {
    return (
      <>
        <CabecalhoSuite />
        <Pagina>
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="rounded-full border border-rose-800 bg-rose-950/60 px-4 py-1 text-sm font-semibold text-rose-200">
              {MODOS.find((item) => item.id === modo)?.titulo}
            </span>
            <button onClick={() => setModo(null)} className="text-sm text-slate-500 underline underline-offset-4 hover:text-slate-300">
              trocar jogo
            </button>
          </div>

          {sugestao ? (
            <div className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-amber-900/60 bg-gradient-to-b from-amber-950/40 to-slate-950 p-8 text-center">
              <Martini className="mx-auto mb-4 h-8 w-8 text-amber-400" aria-hidden />
              <span className="mx-auto mb-3 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">Sugestão da casa</span>
              <p className="text-xl font-semibold leading-relaxed text-white">{sugestao.texto}</p>
              <p className="mt-3 text-sm text-slate-500">Peça pelo ramal 9</p>
            </div>
          ) : (
            <div className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-rose-800/60 bg-gradient-to-b from-rose-950/50 to-slate-950 p-8 text-center">
              {resultado ? <p className="text-2xl font-semibold leading-relaxed text-white">{resultado}</p> : <p className="text-xl text-slate-300">Prontos para a primeira rodada?</p>}
            </div>
          )}

          <Botao onClick={jogarModoRapido} className="mt-6 flex w-full items-center justify-center gap-2">
            <Shuffle className="h-5 w-5" aria-hidden />
            {sugestao ? 'Continuar jogo' : 'Jogar agora'}
          </Botao>
          <p className="mt-4 text-center text-xs text-slate-600">{jogadas} jogada{jogadas === 1 ? '' : 's'} nesta sessão</p>
        </Pagina>
        <BarraMenu />
      </>
    )
  }

  const rotulo = ROTULO_NIVEL[nivelAtual]
  const faltamParaEscalar = CARTAS_POR_ESCALADA - (cartasReais % CARTAS_POR_ESCALADA)
  const noMaximo = nivelAtual === NIVEIS[NIVEIS.length - 1]

  return (
    <>
      <CabecalhoSuite />
      <Pagina>
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className={`rounded-full border px-4 py-1 text-sm font-semibold ${rotulo.cor}`}>{rotulo.texto}</span>
          <button
            onClick={trocarNivel}
            className="text-sm text-slate-500 underline underline-offset-4 hover:text-slate-300"
          >
            recomeçar
          </button>
        </div>

        {sugestao ? (
          <div className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-amber-900/60 bg-gradient-to-b from-amber-950/40 to-slate-950 p-8 text-center">
            <Martini className="mx-auto mb-4 h-8 w-8 text-amber-400" aria-hidden />
            <span className="mx-auto mb-3 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              Sugestão da casa
            </span>
            <p className="text-xl font-semibold leading-relaxed text-white">{sugestao.texto}</p>
            <p className="mt-3 text-sm text-slate-500">Peça pelo #9</p>
          </div>
        ) : baralho.length === 0 ? (
          <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
            <Info className="h-8 w-8 text-slate-600" aria-hidden />
            <p className="text-base text-slate-300">Nenhuma carta para este nível ainda.</p>
          </div>
        ) : (
          <div className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8 text-center">
            {carta ? (
              <p className="text-2xl font-semibold leading-relaxed text-white">{carta.texto}</p>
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
          {sugestao ? 'Continuar jogo' : carta ? 'Próxima carta' : 'Tirar a primeira carta'}
        </Botao>

        <p className="mt-4 text-center text-xs text-slate-600">
          {jogadas} carta{jogadas === 1 ? '' : 's'} nesta sessão · qualquer uma pode ser recusada
          {!noMaximo && <> · sobe de nível em {faltamParaEscalar}</>}
        </p>
      </Pagina>
      <BarraMenu />
    </>
  )
}
