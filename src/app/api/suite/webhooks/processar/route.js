import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { usuarioLogado } from '@/lib/suite/supabase'
import { processarFila } from '@/lib/suite/webhook'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// ─────────────────────────────────────────────────────────────
// Processador da fila de webhooks.
//
// Quem pode chamar:
//  · o cron (header Authorization: Bearer $CRON_SECRET — é o formato
//    que a Vercel usa ao disparar Cron Jobs)
//  · alguém logado no painel, pelo botão "Processar agora"
//
// Sem um dos dois, responde 401. A rota é pública na internet.
// ─────────────────────────────────────────────────────────────
async function autorizado(request) {
  const segredo = process.env.CRON_SECRET
  const header = request.headers.get('authorization') ?? ''
  if (segredo && header === `Bearer ${segredo}`) return true

  const sessao = await usuarioLogado(cookies())
  return Boolean(sessao)
}

async function executar(request) {
  if (!(await autorizado(request))) {
    return NextResponse.json({ erro: 'Não autorizado' }, { status: 401 })
  }
  try {
    const resultado = await processarFila({ limite: 20 })
    return NextResponse.json(resultado)
  } catch (e) {
    return NextResponse.json({ erro: String(e.message ?? e) }, { status: 500 })
  }
}

export const GET = executar // Vercel Cron dispara com GET
export const POST = executar
