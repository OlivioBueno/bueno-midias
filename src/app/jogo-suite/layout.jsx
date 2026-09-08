// Página privada (briefing, seções 11 e 13): acessada por QR/link dentro
// da suíte. Não indexar, não seguir, sem link no site público.
import { TITULO_JOGO, VERSAO_JOGO } from '@/components/jogo-suite/marca'

export const metadata = {
  title: TITULO_JOGO,
  description: 'Conteúdo exclusivo para hóspedes.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
}

// Ambiente da suíte é escuro: tela clara ofusca. `viewportFit` cobre o
// notch do iPhone; zoom liberado por acessibilidade.
export const viewport = {
  themeColor: '#0c0a12',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

// Rodapé FIXO com a versão, visível em todas as telas o tempo todo
// (pedido do Olívio): é assim que se confere, no quarto, qual build
// está no ar. O conteúdo ganha padding embaixo para não ficar por trás.
export default function LayoutJogoSuite({ children }) {
  return (
    <div
      className="flex min-h-[100dvh] flex-col bg-[#0c0a12] text-slate-100 antialiased"
      style={{ paddingBottom: 'calc(2.25rem + env(safe-area-inset-bottom))' }}
    >
      {children}
      <footer
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/5 bg-[#0c0a12]/95 px-4 pt-2 text-center text-xs text-slate-500 backdrop-blur"
        style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}
      >
        {TITULO_JOGO} · <span className="font-semibold text-slate-400">v{VERSAO_JOGO}</span>
      </footer>
    </div>
  )
}
