import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { servidor, usuarioLogado } from '@/lib/suite/supabase'

export const dynamic = 'force-dynamic'

async function exigirSessao() {
  const sessao = await usuarioLogado(cookies())
  return sessao ? null : NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })
}

export async function PATCH(request, { params }) {
  const bloqueio = await exigirSessao()
  if (bloqueio) return bloqueio

  const corpo = await request.json()
  const alteracoes = {}
  for (const campo of ['numero', 'nome', 'categoria', 'ativo', 'recursos', 'ordem']) {
    if (campo in corpo) alteracoes[campo] = corpo[campo]
  }
  if (!Object.keys(alteracoes).length) {
    return NextResponse.json({ erro: 'Nada para atualizar' }, { status: 400 })
  }

  const { data, error } = await servidor()
    .from('suites')
    .update(alteracoes)
    .eq('id', params.id)
    .select()
    .single()

  if (error) return NextResponse.json({ erro: error.message }, { status: 500 })
  return NextResponse.json({ suite: data })
}

// Não apagamos suítes com avaliações: o histórico ficaria órfão.
// O caminho normal é desativar (ativo = false).
export async function DELETE(_request, { params }) {
  const bloqueio = await exigirSessao()
  if (bloqueio) return bloqueio

  const db = servidor()
  const { count } = await db
    .from('avaliacoes')
    .select('id', { count: 'exact', head: true })
    .eq('suite_id', params.id)

  if (count && count > 0) {
    return NextResponse.json(
      {
        erro: `Esta suíte tem ${count} avaliação(ões) no histórico. Desative em vez de excluir.`,
      },
      { status: 409 }
    )
  }

  const { error } = await db.from('suites').delete().eq('id', params.id)
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
