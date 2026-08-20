import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { servidor, usuarioLogado } from '@/lib/suite/supabase'
import { carimbo } from '@/lib/suite/datas'

export const dynamic = 'force-dynamic'

// Escapa para CSV e neutraliza fórmulas (=, +, -, @) que o Excel
// executaria ao abrir o arquivo.
function celula(valor) {
  const texto = valor === null || valor === undefined ? '' : String(valor)
  const seguro = /^[=+\-@\t\r]/.test(texto) ? `'${texto}` : texto
  return `"${seguro.replace(/"/g, '""')}"`
}

export async function GET(request) {
  const sessao = await usuarioLogado(cookies())
  if (!sessao) return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })

  const p = request.nextUrl.searchParams
  let consulta = servidor()
    .from('avaliacoes')
    .select('*, webhook_entregas(status)')
    .order('recebido_em', { ascending: false })
    .limit(5000)

  if (p.get('suite')) consulta = consulta.eq('suite_numero', p.get('suite'))
  if (p.get('nota')) consulta = consulta.eq('nota_geral', Number(p.get('nota')))
  if (p.get('de')) consulta = consulta.gte('recebido_em', `${p.get('de')}T00:00:00-03:00`)
  if (p.get('ate')) consulta = consulta.lte('recebido_em', `${p.get('ate')}T23:59:59-03:00`)

  const { data, error } = await consulta
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 })

  const cabecalho = [
    'Data',
    'Hora',
    'Dia da semana',
    'Suíte',
    'Nome da suíte',
    'Nome',
    'Nota geral',
    'Limpeza',
    'Atendimento',
    'Estrutura',
    'Custo-benefício',
    'Observação',
    'Status do envio',
  ]

  const linhas = (data ?? []).map((a) => {
    const q = carimbo(new Date(a.recebido_em))
    const d = a.notas_detalhadas ?? {}
    return [
      q.data,
      q.hora,
      q.dia_semana,
      a.suite_numero,
      a.suite_nome,
      a.nome,
      a.nota_geral,
      d.limpeza,
      d.atendimento,
      d.estrutura,
      d.custo_beneficio,
      a.observacao,
      a.webhook_entregas?.[0]?.status ?? a.webhook_entregas?.status ?? 'sem entrega',
    ].map(celula).join(';')
  })

  // BOM + separador ";" para o Excel em pt-BR abrir sem bagunçar acento.
  const csv = '﻿' + [cabecalho.map(celula).join(';'), ...linhas].join('\r\n')
  const hoje = carimbo().data.replace(/\//g, '-')

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="avaliacoes-${hoje}.csv"`,
    },
  })
}
