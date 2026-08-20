import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { servidor, usuarioLogado, supabaseConfigurado } from '@/lib/suite/supabase'

export const dynamic = 'force-dynamic'

// GET público — o app do hóspede precisa da lista para o seletor e dos
// recursos da suíte ativa para filtrar o conteúdo.
// `?numero=12` devolve uma suíte só.
export async function GET(request) {
  if (!supabaseConfigurado()) {
    return NextResponse.json({ erro: 'Supabase não configurado' }, { status: 503 })
  }

  const numero = request.nextUrl.searchParams.get('numero')
  const incluirInativas = request.nextUrl.searchParams.get('todas') === '1'

  let consulta = servidor()
    .from('suites')
    .select('id, numero, nome, categoria, ativo, recursos, ordem')
    .order('ordem', { ascending: true })
    .order('numero', { ascending: true })

  if (!incluirInativas) consulta = consulta.eq('ativo', true)
  if (numero) consulta = consulta.eq('numero', numero)

  const { data, error } = await consulta
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 })

  if (numero) {
    if (!data?.length) return NextResponse.json({ erro: 'Suíte não encontrada' }, { status: 404 })
    return NextResponse.json({ suite: data[0] })
  }
  return NextResponse.json({ suites: data ?? [] })
}

// POST — cria suíte (painel)
export async function POST(request) {
  const sessao = await usuarioLogado(cookies())
  if (!sessao) return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })

  const corpo = await request.json()
  const numero = String(corpo.numero ?? '').trim()
  if (!numero) return NextResponse.json({ erro: 'Número é obrigatório' }, { status: 400 })

  const { data, error } = await servidor()
    .from('suites')
    .insert({
      numero,
      nome: String(corpo.nome ?? `Suíte ${numero}`).trim(),
      categoria: corpo.categoria ?? null,
      ativo: corpo.ativo !== false,
      recursos: corpo.recursos ?? {},
      ordem: Number(corpo.ordem ?? 0),
    })
    .select()
    .single()

  if (error) {
    const duplicado = error.code === '23505'
    return NextResponse.json(
      { erro: duplicado ? `Já existe uma suíte com o número ${numero}` : error.message },
      { status: duplicado ? 409 : 500 }
    )
  }
  return NextResponse.json({ suite: data }, { status: 201 })
}
