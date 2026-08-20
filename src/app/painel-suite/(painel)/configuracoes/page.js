'use client'

import { useEffect, useState } from 'react'
import { Save, Send } from 'lucide-react'

// ─────────────────────────────────────────────────────────────
// F6 — Configurações. Tudo o que a spec pedia "sem deploy" mora aqui:
// URL e secret do webhook, janela anti-spam, TTL da sessão do hóspede,
// convite ao Google e coleta de notas detalhadas.
// ─────────────────────────────────────────────────────────────

const CAMPOS = [
  {
    chave: 'webhook_url',
    rotulo: 'URL do webhook',
    tipo: 'url',
    dica: 'Endereço https da automação (n8n, Make, Zapier) que recebe cada avaliação.',
  },
  {
    chave: 'webhook_secret',
    rotulo: 'Secret do webhook',
    tipo: 'text',
    dica: 'Vai no header X-Webhook-Secret. A automação usa para confirmar que o POST veio daqui.',
  },
  {
    chave: 'antispam_minutos',
    rotulo: 'Janela anti-spam (minutos)',
    tipo: 'number',
    dica: 'Tempo mínimo entre duas avaliações da mesma suíte. Evita envio duplicado por toque repetido.',
  },
  {
    chave: 'sessao_ttl_horas',
    rotulo: 'Limpar sessão do hóspede após (horas)',
    tipo: 'number',
    dica: 'Inatividade até apagar os dados locais. Como a estadia por período é curta, valores altos deixam o casal seguinte ver o que o anterior fez.',
  },
  {
    chave: 'google_review_url',
    rotulo: 'Link da avaliação no Google',
    tipo: 'url',
    dica: 'Só é mostrado para quem deu nota 4 ou 5.',
  },
  {
    chave: 'politica_url',
    rotulo: 'Link da política de privacidade',
    tipo: 'url',
    dica: 'Exibido no rodapé do formulário de avaliação (LGPD).',
  },
  { chave: 'versao_app', rotulo: 'Versão do app', tipo: 'text', dica: 'Vai no payload do webhook.' },
]

const INTERRUPTORES = [
  {
    chave: 'notas_detalhadas',
    rotulo: 'Pedir notas por critério',
    dica: 'Limpeza, atendimento, estrutura e custo-benefício, além da nota geral.',
  },
  {
    chave: 'convite_google',
    rotulo: 'Convidar para avaliar no Google',
    dica: 'Aparece só com nota 4 ou 5. Nota baixa fica no canal interno.',
  },
]

export default function Configuracoes() {
  const [config, setConfig] = useState(null)
  const [salvando, setSalvando] = useState(false)
  const [aviso, setAviso] = useState(null)
  const [testando, setTestando] = useState(false)

  useEffect(() => {
    fetch('/api/suite/config')
      .then((r) => r.json())
      .then((d) => setConfig(d.config ?? {}))
      .catch(() => setConfig({}))
  }, [])

  async function salvar() {
    setSalvando(true)
    setAviso(null)
    const r = await fetch('/api/suite/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    })
    const d = await r.json().catch(() => ({}))
    setSalvando(false)
    if (!r.ok) return setAviso(d.erro ?? 'Não foi possível salvar.')
    setConfig(d.config ?? config)
    setAviso('Configurações salvas.')
  }

  async function processarFila() {
    setTestando(true)
    const r = await fetch('/api/suite/webhooks/processar', { method: 'POST' })
    const d = await r.json().catch(() => ({}))
    setTestando(false)
    setAviso(r.ok ? `${d.processadas ?? 0} entrega(s) processada(s).` : d.erro ?? 'Falhou.')
  }

  if (!config) return <p className="py-12 text-center text-sm text-slate-500">Carregando...</p>

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold text-white">Configurações</h1>
      <p className="mb-6 text-sm text-slate-500">
        Só administradores podem salvar alterações aqui.
      </p>

      <div className="space-y-5">
        {CAMPOS.map(({ chave, rotulo, tipo, dica }) => (
          <label key={chave} className="block">
            <span className="text-sm font-medium text-slate-300">{rotulo}</span>
            <input
              type={tipo}
              value={config[chave] ?? ''}
              onChange={(e) => setConfig({ ...config, [chave]: e.target.value })}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
            />
            <span className="mt-1 block text-xs leading-relaxed text-slate-500">{dica}</span>
          </label>
        ))}

        {INTERRUPTORES.map(({ chave, rotulo, dica }) => (
          <label
            key={chave}
            className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900 p-4"
          >
            <input
              type="checkbox"
              checked={config[chave] === 'true'}
              onChange={(e) => setConfig({ ...config, [chave]: String(e.target.checked) })}
              className="mt-0.5 h-5 w-5 accent-amber-500"
            />
            <span>
              <span className="block text-sm font-medium text-slate-200">{rotulo}</span>
              <span className="block text-xs leading-relaxed text-slate-500">{dica}</span>
            </span>
          </label>
        ))}
      </div>

      {aviso && (
        <p className="mt-5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-300">
          {aviso}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={salvar}
          disabled={salvando}
          className="flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-500 px-5 text-sm font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50"
        >
          <Save className="h-4 w-4" aria-hidden />
          {salvando ? 'Salvando...' : 'Salvar'}
        </button>
        <button
          onClick={processarFila}
          disabled={testando}
          className="flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 px-5 text-sm text-slate-300 hover:border-slate-500 hover:text-white disabled:opacity-50"
        >
          <Send className="h-4 w-4" aria-hidden />
          {testando ? 'Processando...' : 'Processar fila agora'}
        </button>
      </div>
    </div>
  )
}
