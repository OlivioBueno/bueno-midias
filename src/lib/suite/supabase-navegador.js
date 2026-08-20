'use client'

import { createBrowserClient } from '@supabase/ssr'

// Cliente do navegador. Só faz login/logout do painel — nenhum dado de
// negócio passa por aqui (RLS está fechado; tudo vai pelas rotas de API).
let cliente = null

export function supabaseNavegador() {
  if (!cliente) {
    cliente = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    )
  }
  return cliente
}
