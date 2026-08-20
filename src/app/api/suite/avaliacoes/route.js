import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { servidor, usuarioLogado, supabaseConfigurado } from '@/lib/suite/supabase'
import { lerConfig } from '@/lib/suite/config'

export const dynamic = 'force-dynamic'

const CRITERIOS = ['limpeza', 'atendimento', 'estrutura', 'custo_beneficio']

function texto(valor, max) {
  return String(valor ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

function nota(valor) {
  const n = Number(valor)
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null
}

// ─────────────────────────────────────────────────────────────
// POST — hóspede envia a avaliação (F4)
//
// Ordem importa: grava no banco, cria a entrega pendente e responde
// na hora. O envio ao webhook é assunto do processador (RF-4.3).
// ─────────────────────────────────────────────────────────────
export async function POST(request) {
  if (!supabaseConfigurado()) {
    return NextResponse.json({ erro: 'Serviço indisponível no momento.' }, { status: 503 })
  }

  let corpo
  try {
    corpo = await request.json()
  } catch {
    return NextResponse.json({ erro: 'Corpo inválido.' }, { status: 400 })
  }

  const db = servidor()
  const config = await lerConfig()

  const nome = texto(corpo.nome, 60)
  if (nome.length < 2) {
    return NextResponse.json({ erro: 'Diga como podemos te chamar.' }, { status: 400 })
  }

  const notaGeral = nota(corpo.nota_geral)
  if (!notaGeral) {
    return NextResponse.json({ erro: 'Escolha de 1 a 5 estrelas.' }, { status: 400 })
  }

  const numeroSuite = texto(corpo.suite_numero, 20)
  if (!numeroSuite) {
    return NextResponse.json({ erro: 'Suíte não identificada.' }, { status: 400 })
  }

  const { data: suite } = await db
    .from('suites')
    .select('id, numero, nome')
    .eq('numero', numeroSuite)
    .maybeSingle()

  // RF-4.8 — anti-spam: uma avaliação por suíte dentro da janela.
  const janela = Number(config.antispam_minutos ?? 30)
  const desde = new Date(Date.now() - janela * 60_000).toISOString()
  const { count: recentes } = await db
    .from('avaliacoes')
    .select('id', { count: 'exact', head: true })
    .eq('suite_numero', numeroSuite)
    .gte('recebido_em', desde)

  if (recentes && recentes > 0) {
    return NextResponse.json(
      {
        erro: 'Já recebemos uma avaliação desta suíte agora há pouco. Obrigado!',
        duplicada: true,
      },
      { status: 429 }
    )
  }

  const detalhadas = {}
  for (const criterio of CRITERIOS) {
    const n = nota(corpo?.notas_detalhadas?.[criterio])
    if (n) detalhadas[criterio] = n
  }

  // `preenchido_em` vem do dispositivo e é só informativo — serve para
  // saber quando o hóspede respondeu se a avaliação ficou em fila offline.
  // O carimbo oficial é `recebido_em`, default now() no banco (RF-7.2).
  let preenchidoEm = null
  if (corpo.preenchido_em) {
    const d = new Date(corpo.preenchido_em)
    const plausivel = !Number.isNaN(d.getTime()) && Math.abs(Date.now() - d.getTime()) < 7 * 864e5
    if (plausivel) preenchidoEm = d.toISOString()
  }

  const { data: avaliacao, error } = await db
    .from('avaliacoes')
    .insert({
      suite_id: suite?.id ?? null,
      suite_numero: numeroSuite,
      suite_nome: suite?.nome ?? null,
      nome,
      nota_geral: notaGeral,
      notas_detalhadas: detalhadas,
      observacao: texto(corpo.observacao, 500) || null,
      preenchido_em: preenchidoEm,
      versao_app: texto(corpo.versao_app, 20) || config.versao_app,
      user_agent: texto(request.headers.get('user-agent'), 300),
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ erro: 'Não conseguimos salvar sua avaliação.' }, { status: 500 })
  }

  // RF-4.1 — a entrega é criada depois do dado estar seguro no banco.
  await db.from('webhook_entregas').insert({ avaliacao_id: avaliacao.id })

  return NextResponse.json(
    {
      ok: true,
      id_avaliacao: avaliacao.id,
      convite_google:
        config.convite_google === 'true' && notaGeral >= 4 ? config.google_review_url || null : null,
    },
    { status: 201 }
  )
}

// ─────────────────────────────────────────────────────────────
// GET — listagem do painel, com filtros (F6)
// ─────────────────────────────────────────────────────────────
export async function GET(request) {
  const sessao = await usuarioLogado(cookies())
  if (!sessao) return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })

  const p = request.nextUrl.searchParams
  const pagina = Math.max(1, Number(p.get('pagina') ?? 1))
  const porPagina = Math.min(100, Number(p.get('por_pagina') ?? 25))

  let consulta = servidor()
    .from('avaliacoes')
    .select('*, webhook_entregas(id, status, tentativas, ultimo_status_http, ultimo_erro, enviado_em)', {
      count: 'exact',
    })
    .order('recebido_em', { ascending: false })
    .range((pagina - 1) * porPagina, pagina * porPagina - 1)

  if (p.get('suite')) consulta = consulta.eq('suite_numero', p.get('suite'))
  if (p.get('nota')) consulta = consulta.eq('nota_geral', Number(p.get('nota')))
  if (p.get('de')) consulta = consulta.gte('recebido_em', `${p.get('de')}T00:00:00-03:00`)
  if (p.get('ate')) consulta = consulta.lte('recebido_em', `${p.get('ate')}T23:59:59-03:00`)

  const { data, error, count } = await consulta
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 })

  return NextResponse.json({ avaliacoes: data ?? [], total: count ?? 0, pagina, porPagina })
}
