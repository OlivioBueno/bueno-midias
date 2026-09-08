'use client'

import { NIVEIS } from '@/lib/conteudo'
import { Cabecalho, Pagina, AvisoLimites, ROTULO_NIVEL } from './ui'

// Tela [4] — escolha do nível. Compartilhada pelos três jogos: o casal
// escolhe UM nível e vê só aquele nível (briefing, seção 8). `detalhe`
// é opcional e mostra, ao lado de cada nível, o que ele tem (ex.: "12
// cartas") para o jogo em questão.
export default function EscolhaNivel({ suite, jogo, detalhe, onEscolher, onTrocarSuite, onVoltarMenu }) {
  return (
    <>
      <Cabecalho suite={suite} onTrocarSuite={onTrocarSuite} onVoltarMenu={onVoltarMenu} />
      <Pagina>
        {jogo && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300/80">{jogo}</p>}
        <h1 className="mt-1 text-2xl font-bold text-white">Em que clima vocês estão?</h1>
        <p className="mt-1 text-base text-slate-400">Dá para trocar a qualquer momento.</p>

        <div className="mt-6 grid gap-3">
          {NIVEIS.map((n) => {
            const r = ROTULO_NIVEL[n]
            const extra = detalhe ? detalhe(n) : null
            return (
              <button
                key={n}
                type="button"
                onClick={() => onEscolher(n)}
                className={`flex min-h-[76px] w-full items-center justify-between gap-4 rounded-2xl border px-5 text-left transition-colors ${r.botao}`}
              >
                <span>
                  <span className="block text-xl font-bold">{r.texto}</span>
                  <span className="block text-sm opacity-80">{r.desc}</span>
                </span>
                {extra && <span className="shrink-0 text-sm opacity-70">{extra}</span>}
              </button>
            )
          })}
        </div>

        <AvisoLimites className="mt-8" />
      </Pagina>
    </>
  )
}
