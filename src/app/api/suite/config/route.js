import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { usuarioLogado, supabaseConfigurado } from '@/lib/suite/supabase'
import { lerConfig, lerConfigPublica, gravarConfig, PADROES } from '@/lib/suite/config'

export const dynamic = 'force-dynamic'

// GET — sem sessão devolve só as chaves públicas (o app do hóspede usa
// isso). Com sessão de painel devolve tudo, inclusive URL e secret.
export async function GET() {
  if (!supabaseConfigurado()) {
    return NextResponse.json({ config: PADROES, parcial: true })
  }
  const sessao = await usuarioLogado(cookies())
  const config = sessao ? await lerConfig() : await lerConfigPublica()
  return NextResponse.json({ config })
}

export async function PUT(request) {
  const sessao = await usuarioLogado(cookies())
  if (!sessao) return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })
  if (sessao.papel !== 'admin') {
    return NextResponse.json(
      { erro: 'Só um administrador pode alterar as configurações.' },
      { status: 403 }
    )
  }

  const corpo = await request.json()
  const permitidas = Object.keys(PADROES)
  const pares = Object.fromEntries(
    Object.entries(corpo ?? {}).filter(([chave]) => permitidas.includes(chave))
  )
  if (!Object.keys(pares).length) {
    return NextResponse.json({ erro: 'Nada para salvar' }, { status: 400 })
  }

  if (pares.webhook_url) {
    try {
      const url = new URL(pares.webhook_url)
      if (url.protocol !== 'https:') throw new Error()
    } catch {
      return NextResponse.json({ erro: 'A URL do webhook precisa ser https.' }, { status: 400 })
    }
  }

  await gravarConfig(pares)
  return NextResponse.json({ config: await lerConfig() })
}
