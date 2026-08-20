'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle } from 'lucide-react'
import { supabaseNavegador } from '@/lib/suite/supabase-navegador'

export default function LoginPainel() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState(null)
  const [enviando, setEnviando] = useState(false)

  async function entrar(evento) {
    evento.preventDefault()
    setErro(null)
    setEnviando(true)

    const { error } = await supabaseNavegador().auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    })

    if (error) {
      // Mensagem genérica de propósito: não revela se o e-mail existe.
      setErro('E-mail ou senha incorretos.')
      setEnviando(false)
      return
    }

    router.replace('/painel-suite')
    router.refresh()
  }

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-slate-950 px-5">
      <form
        onSubmit={entrar}
        className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-7"
      >
        <h1 className="text-xl font-bold text-white">Painel da Suíte</h1>
        <p className="mt-1 text-sm text-slate-400">Entre com seu e-mail e senha.</p>

        <label htmlFor="email" className="mt-6 mb-2 block text-sm font-medium text-slate-300">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          required
          className="min-h-[48px] w-full rounded-lg border border-slate-700 bg-slate-950 px-4 text-base text-white focus:border-amber-500 focus:outline-none"
        />

        <label htmlFor="senha" className="mt-4 mb-2 block text-sm font-medium text-slate-300">
          Senha
        </label>
        <input
          id="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          autoComplete="current-password"
          required
          className="min-h-[48px] w-full rounded-lg border border-slate-700 bg-slate-950 px-4 text-base text-white focus:border-amber-500 focus:outline-none"
        />

        {erro && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-900/60 bg-red-950/40 p-3 text-sm text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>{erro}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="mt-6 min-h-[48px] w-full rounded-lg bg-amber-500 text-base font-semibold text-slate-950 hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-400"
        >
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}
