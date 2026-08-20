import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import QRCode from 'qrcode'
import { usuarioLogado } from '@/lib/suite/supabase'

export const dynamic = 'force-dynamic'

// QR Code de uma suíte (F1 / 4.2). O link já leva o número na URL,
// então o hóspede não precisa escolher nada — e o número que chega na
// avaliação é confiável, não depende de o hóspede acertar.
//
//   /api/suite/qrcode?numero=12          → PNG para imprimir
//   /api/suite/qrcode?numero=12&fmt=svg  → SVG (imprime melhor em A4)
export async function GET(request) {
  const sessao = await usuarioLogado(cookies())
  if (!sessao) return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })

  const numero = request.nextUrl.searchParams.get('numero')
  if (!numero) return NextResponse.json({ erro: 'Informe o número da suíte' }, { status: 400 })

  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || request.nextUrl.origin
  const destino = `${base}/suite?suite=${encodeURIComponent(numero)}`

  const opcoes = {
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 720,
    color: { dark: '#0f172a', light: '#ffffff' },
  }

  if (request.nextUrl.searchParams.get('fmt') === 'svg') {
    const svg = await QRCode.toString(destino, { ...opcoes, type: 'svg' })
    return new NextResponse(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Content-Disposition': `inline; filename="qrcode-suite-${numero}.svg"`,
      },
    })
  }

  const png = await QRCode.toBuffer(destino, { ...opcoes, type: 'png' })
  return new NextResponse(png, {
    headers: {
      'Content-Type': 'image/png',
      'Content-Disposition': `inline; filename="qrcode-suite-${numero}.png"`,
    },
  })
}
