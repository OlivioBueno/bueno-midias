'use client'

import { useEffect, useState } from 'react'
import { buscarSuite } from '@/lib/conteudo'
import AvisoAdulto from '@/components/jogo-suite/AvisoAdulto'
import SelecaoSuite from '@/components/jogo-suite/SelecaoSuite'
import MenuJogo from '@/components/jogo-suite/MenuJogo'
import Baralho from '@/components/jogo-suite/Baralho'
import DadosEroticos from '@/components/jogo-suite/DadosEroticos'
import VerdadeOuDesejo from '@/components/jogo-suite/VerdadeOuDesejo'
import JogoDaCasa from '@/components/jogo-suite/JogoDaCasa'
import { ProvedorSugestoes } from '@/components/jogo-suite/Sugestoes'
import InstrucoesSuite from '@/components/jogo-suite/InstrucoesSuite'

// ─────────────────────────────────────────────────────────────
// Shell do jogo (briefing, seção 8):
//
//   [1] aviso 18+  →  [2] seleção da suíte  →  [3] menu
//                                                ├── baralho de cartas   (nível → cartas)
//                                                ├── dados eróticos      (nível → dados)
//                                                ├── verdade ou desejo   (nível → cartas)
//                                                └── como usar sua suíte
//
// Todo o estado vive em memória (seção 13): nada de localStorage. Se o
// casal recarregar, volta ao aviso — é o comportamento esperado numa
// página que troca de hóspede a cada estadia.
//
// O nível é um só para os três jogos: é "o clima" do casal, não uma
// configuração de cada jogo. Trocar de jogo mantém o nível.
//
// O QR da parede pode mandar o quarto na URL (/jogo-suite?suite=21).
// Isso só pré-seleciona a suíte depois do aviso 18+; trocar continua
// sempre possível pelo cabeçalho.
// ─────────────────────────────────────────────────────────────

const JOGOS = {
  baralho: Baralho,
  dados: DadosEroticos,
  verdade: VerdadeOuDesejo,
}

export default function PaginaJogoSuite() {
  const [maiorDeIdade, setMaiorDeIdade] = useState(false)
  const [suite, setSuite] = useState(null)
  const [tela, setTela] = useState('menu') // 'menu' | 'instrucoes' | chave de JOGOS
  const [nivel, setNivel] = useState(null) // null | 'leve' | 'medio' | 'picante'
  const [numeroDaUrl, setNumeroDaUrl] = useState(null)

  useEffect(() => {
    const n = new URLSearchParams(window.location.search).get('suite')
    if (buscarSuite(n)) setNumeroDaUrl(Number(n))
  }, [])

  function confirmarIdade() {
    setMaiorDeIdade(true)
    if (numeroDaUrl) setSuite(buscarSuite(numeroDaUrl))
  }

  // Trocar de suíte mantém a tela e o nível: o casal volta exatamente
  // onde estava, já com todas as listas refiltradas para o quarto novo.
  function trocarSuite() {
    setSuite(null)
  }

  if (!maiorDeIdade) return <AvisoAdulto onConfirmar={confirmarIdade} />

  if (!suite) {
    return <SelecaoSuite sugerido={numeroDaUrl} onEscolher={setSuite} />
  }

  const navegacao = {
    onTrocarSuite: trocarSuite,
    onVoltarMenu: () => setTela('menu'),
  }

  // O provedor de sugestões envolve todas as telas com suíte escolhida:
  // conta as jogadas da sessão inteira e abre o pop-up a cada 3.
  return (
    <ProvedorSugestoes suite={suite}>
      <Telas suite={suite} tela={tela} nivel={nivel} setNivel={setNivel} setTela={setTela} navegacao={navegacao} />
    </ProvedorSugestoes>
  )
}

function Telas({ suite, tela, nivel, setNivel, setTela, navegacao }) {
  // Jogo da Casa tem roteiro próprio (nível por etapa), então não recebe
  // o nível escolhido pelo casal.
  if (tela === 'casa') {
    return <JogoDaCasa key={`casa-${suite.numero}`} suite={suite} {...navegacao} />
  }

  const Jogo = JOGOS[tela]
  if (Jogo) {
    return (
      <Jogo
        key={`${tela}-${suite.numero}`}
        suite={suite}
        nivel={nivel}
        onEscolherNivel={setNivel}
        onTrocarNivel={() => setNivel(null)}
        {...navegacao}
      />
    )
  }

  if (tela === 'instrucoes') {
    return <InstrucoesSuite suite={suite} {...navegacao} />
  }

  return <MenuJogo suite={suite} onJogar={setTela} onInstrucoes={() => setTela('instrucoes')} onTrocarSuite={navegacao.onTrocarSuite} />
}
