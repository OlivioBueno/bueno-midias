import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { servidor, usuarioLogado } from '@/lib/suite/supabase'
import { processarEntrega } from '@/lib/suite/webhook'

export const dynamic = 'force-dynamic'

// Reenvio manual pelo painel (RF-4.2). Ignora o teto de tentativas.
export async function POST(_request, { params }) {
  const sessao = await usuarioLogado(cookies())
  if (!sessao) return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })

  const db = servidor()
  const { data: entrega } = await db
    .from('webhook_entregas')
    .select('id')
    .eq('avaliacao_id', params.id)
    .maybeSingle()

  // Avaliação antiga sem entrega (ex.: importada) — cria uma.
  let entregaId = entrega?.id
  if (!entregaId) {
    const { data: nova, error } = await db
      .from('webhook_entregas')
      .insert({ avaliacao_id: params.id })
      .select('id')
      .single()
    if (error) return NextResponse.json({ erro: error.message }, { status: 500 })
    entregaId = nova.id
  } else {
    await db
      .from('webhook_entregas')
      .update({ status: 'pendente', proxima_tentativa_em: new Date().toISOString() })
      .eq('id', entregaId)
  }

  const resultado = await processarEntrega(entregaId, { forcar: true })
  return NextResponse.json(resultado, { status: resultado.ok ? 200 : 502 })
}
