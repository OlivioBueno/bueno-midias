import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { servidor, usuarioLogado } from '@/lib/suite/supabase'

export const dynamic = 'force-dynamic'

// Log completo das tentativas de entrega desta avaliação (RF-4.7).
export async function GET(_request, { params }) {
  const sessao = await usuarioLogado(cookies())
  if (!sessao) return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })

  const db = servidor()
  const { data: entrega } = await db
    .from('webhook_entregas')
    .select('id, status, tentativas, proxima_tentativa_em, ultimo_erro, enviado_em')
    .eq('avaliacao_id', params.id)
    .maybeSingle()

  if (!entrega) return NextResponse.json({ entrega: null, tentativas: [] })

  const { data: tentativas, error } = await db
    .from('webhook_tentativas')
    .select('*')
    .eq('entrega_id', entrega.id)
    .order('criado_em', { ascending: false })

  if (error) return NextResponse.json({ erro: error.message }, { status: 500 })
  return NextResponse.json({ entrega, tentativas: tentativas ?? [] })
}
