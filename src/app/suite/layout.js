import { ProvedorSuite } from './ContextoSuite'

export const metadata = {
  title: 'Suíte',
  description: 'Serviços da suíte',
  // O app é acessado por QR dentro do quarto. Não deve aparecer em busca.
  robots: { index: false, follow: false, nocache: true },
}

// Modo escuro é obrigatório (RNF seção 10): o ambiente da suíte é escuro
// e uma tela branca ofusca. `viewportFit` cobre o notch do iPhone.
export const viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

export default function LayoutSuite({ children }) {
  return (
    <ProvedorSuite>
      <div className="min-h-[100dvh] bg-[#0a0a0f] text-slate-100 antialiased">{children}</div>
    </ProvedorSuite>
  )
}
