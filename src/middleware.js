import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

// Renova o cookie de sessão do painel a cada navegação. Sem isso o
// token expira e o gerente é deslogado no meio do uso.
// Só roda em /painel-suite — o site institucional não é afetado.
export async function middleware(request) {
  const resposta = NextResponse.next({ request })

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !chave) return resposta

  const supabase = createServerClient(url, chave, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookies) {
        cookies.forEach(({ name, value, options }) => resposta.cookies.set(name, value, options))
      },
    },
  })

  await supabase.auth.getUser()
  return resposta
}

export const config = {
  matcher: ['/painel-suite/:path*'],
}
