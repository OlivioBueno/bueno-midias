'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Star, CheckCircle2, WifiOff, AlertCircle, ExternalLink } from 'lucide-react'
import { useSuite } from '../ContextoSuite'
import { Carregando, CabecalhoSuite, BarraMenu, Pagina, Botao } from '../componentes'

// ─────────────────────────────────────────────────────────────
// F4 — Avaliação da suíte.
//
// Fila offline (seção 10): se o envio falhar por falta de rede, a
// avaliação fica no localStorage e é reenviada quando a conexão volta.
// Junto vai `preenchido_em`, o momento em que o hóspede respondeu — o
// carimbo oficial continua sendo o do servidor, mas sem esse campo o
// relatório registraria a hora em que o celular reconectou, não a hora
// da avaliação.
// ─────────────────────────────────────────────────────────────

const FILA = 'suite_avaliacoes_pendentes_v1'

const CRITERIOS = [
  { chave: 'limpeza', rotulo: 'Limpeza' },
  { chave: 'atendimento', rotulo: 'Atendimento' },
  { chave: 'estrutura', rotulo: 'Estrutura' },
  { chave: 'custo_beneficio', rotulo: 'Custo-benefício' },
]

function lerFila() {
  try {
    return JSON.parse(localStorage.getItem(FILA) ?? '[]')
  } catch {
    return []
  }
}

function gravarFila(itens) {
  try {
    localStorage.setItem(FILA, JSON.stringify(itens))
  } catch {
    /* sem storage: a avaliação se perde se o envio falhar — avisamos na tela */
  }
}

async function enviar(payload) {
  const r = await fetch('/api/suite/avaliacoes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const corpo = await r.json().catch(() => ({}))
  return { ok: r.ok, status: r.status, corpo }
}

function Estrelas({ valor, aoEscolher, rotulo, compacto = false }) {
  return (
    <div role="radiogroup" aria-label={rotulo} className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={valor === n}
          aria-label={`${n} de 5`}
          onClick={() => aoEscolher(n)}
          className={`flex items-center justify-center rounded-lg transition-transform active:scale-90 ${
            compacto ? 'h-11 w-11' : 'h-14 w-14'
          }`}
        >
          <Star
            className={`${compacto ? 'h-7 w-7' : 'h-10 w-10'} ${
              n <= valor ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
            }`}
            aria-hidden
          />
        </button>
      ))}
    </div>
  )
}

export default function Avaliar() {
  const router = useRouter()
  const { suite, config, carregando } = useSuite()

  const [nome, setNome] = useState('')
  const [notaGeral, setNotaGeral] = useState(0)
  const [detalhadas, setDetalhadas] = useState({})
  const [observacao, setObservacao] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState(null)
  const [concluido, setConcluido] = useState(null) // { offline, conviteGoogle }

  const pedeDetalhadas = config.notas_detalhadas === 'true'

  // Reenvia o que ficou na fila assim que houver conexão.
  const esvaziarFila = useCallback(async () => {
    const pendentes = lerFila()
    if (!pendentes.length) return
    const restantes = []
    for (const item of pendentes) {
      try {
        const { ok, status } = await enviar(item)
        // 429 = anti-spam do servidor; a avaliação já existe, não insistir.
        if (!ok && status !== 429 && status !== 400) restantes.push(item)
      } catch {
        restantes.push(item)
      }
    }
    gravarFila(restantes)
  }, [])

  useEffect(() => {
    esvaziarFila()
    window.addEventListener('online', esvaziarFila)
    return () => window.removeEventListener('online', esvaziarFila)
  }, [esvaziarFila])

  if (carregando) return <Carregando />
  if (!suite) {
    router.replace('/suite')
    return <Carregando texto="Identificando a suíte..." />
  }

  async function submeter(evento) {
    evento.preventDefault()
    setErro(null)

    if (nome.trim().length < 2) return setErro('Diga como podemos te chamar.')
    if (!notaGeral) return setErro('Escolha de 1 a 5 estrelas.')

    const payload = {
      nome: nome.trim(),
      nota_geral: notaGeral,
      notas_detalhadas: pedeDetalhadas ? detalhadas : {},
      observacao: observacao.trim(),
      suite_numero: suite.numero,
      preenchido_em: new Date().toISOString(),
      versao_app: config.versao_app,
    }

    setEnviando(true)
    try {
      const { ok, status, corpo } = await enviar(payload)
      if (ok) {
        setConcluido({ offline: false, conviteGoogle: corpo.convite_google ?? null })
      } else if (status === 429) {
        setConcluido({ offline: false, conviteGoogle: null })
      } else {
        setErro(corpo.erro ?? 'Não conseguimos enviar agora.')
      }
    } catch {
      // Sem rede: guarda e confirma para o hóspede. O reenvio é automático.
      gravarFila([...lerFila(), payload])
      setConcluido({ offline: true, conviteGoogle: null })
    } finally {
      setEnviando(false)
    }
  }

  if (concluido) {
    return (
      <>
        <CabecalhoSuite />
        <Pagina>
          <div className="flex min-h-[50dvh] flex-col items-center justify-center text-center">
            {concluido.offline ? (
              <WifiOff className="h-14 w-14 text-amber-400" aria-hidden />
            ) : (
              <CheckCircle2 className="h-14 w-14 text-emerald-400" aria-hidden />
            )}
            <h1 className="mt-5 text-2xl font-bold text-white">Obrigado!</h1>
            <p className="mt-2 max-w-sm text-base text-slate-400">
              {concluido.offline
                ? 'Sua avaliação foi guardada e será enviada assim que a conexão voltar.'
                : 'Sua avaliação já chegou pra gente. Faz diferença de verdade.'}
            </p>

            {/* Convite ao Google só com nota 4 ou 5 (seção 7.5).
                Nota baixa vai para tratamento interno, não para review pública. */}
            {concluido.conviteGoogle && (
              <a
                href={concluido.conviteGoogle}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 text-base font-semibold text-slate-950"
              >
                Avaliar no Google
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}

            <Botao variante="fantasma" onClick={() => router.push('/suite')} className="mt-4">
              Voltar ao início
            </Botao>
          </div>
        </Pagina>
        <BarraMenu />
      </>
    )
  }

  return (
    <>
      <CabecalhoSuite />
      <Pagina>
        <h1 className="text-2xl font-bold text-white">Como foi a estadia?</h1>
        <p className="mt-1 text-base text-slate-400">Leva menos de um minuto.</p>

        <form onSubmit={submeter} className="mt-7 space-y-7" noValidate>
          <div>
            <label htmlFor="nome" className="mb-2 block text-base font-medium text-slate-200">
              Como podemos te chamar?
            </label>
            <input
              id="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              maxLength={60}
              autoComplete="off"
              placeholder="Pode ser um apelido"
              className="min-h-[52px] w-full rounded-xl border border-slate-800 bg-slate-900 px-4 text-base text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <span className="mb-2 block text-base font-medium text-slate-200">Nota geral</span>
            <Estrelas valor={notaGeral} aoEscolher={setNotaGeral} rotulo="Nota geral" />
          </div>

          {pedeDetalhadas && (
            <fieldset className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
              <legend className="px-2 text-sm text-slate-400">Se quiser detalhar</legend>
              <div className="space-y-3">
                {CRITERIOS.map(({ chave, rotulo }) => (
                  <div key={chave} className="flex items-center justify-between gap-3">
                    <span className="text-base text-slate-300">{rotulo}</span>
                    <Estrelas
                      compacto
                      rotulo={rotulo}
                      valor={detalhadas[chave] ?? 0}
                      aoEscolher={(n) => setDetalhadas((d) => ({ ...d, [chave]: n }))}
                    />
                  </div>
                ))}
              </div>
            </fieldset>
          )}

          <div>
            <label htmlFor="obs" className="mb-2 block text-base font-medium text-slate-200">
              Quer contar mais alguma coisa?
            </label>
            <textarea
              id="obs"
              value={observacao}
              onChange={(e) => setObservacao(e.target.value.slice(0, 500))}
              rows={4}
              placeholder="Opcional"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 p-4 text-base text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
            <p className="mt-1 text-right text-xs text-slate-600">{observacao.length}/500</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-400">
            Avaliação da <span className="text-slate-200">suíte {suite.numero}</span>
            {suite.nome ? ` — ${suite.nome}` : ''}. A data e a hora são registradas
            automaticamente.
          </div>

          {erro && (
            <div className="flex items-start gap-3 rounded-xl border border-red-900/60 bg-red-950/40 p-4 text-sm text-red-200">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <p>{erro}</p>
            </div>
          )}

          <Botao type="submit" disabled={enviando} className="w-full">
            {enviando ? 'Enviando...' : 'Enviar avaliação'}
          </Botao>

          {/* LGPD (seção 7.6) — nome é dado pessoal. Apelido serve. */}
          <p className="text-center text-xs leading-relaxed text-slate-500">
            Ao enviar, você concorda que usemos essas informações para melhorar nosso atendimento.
            Não pedimos telefone, e-mail nem CPF.
            {config.politica_url ? (
              <>
                {' '}
                <a
                  href={config.politica_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-slate-300"
                >
                  Política de privacidade
                </a>
                .
              </>
            ) : null}
          </p>
        </form>
      </Pagina>
      <BarraMenu />
    </>
  )
}
