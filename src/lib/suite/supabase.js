import { createClient } from '@supabase/supabase-js'
import { createServerClient } from '@supabase/ssr'

// ─────────────────────────────────────────────────────────────
// Dois clientes, dois propósitos:
//
// servidor()  → service_role. Ignora RLS. NUNCA pode ir para o navegador.
//               Usado por todas as Route Handlers para ler/escrever dados.
//
// sessao()    → anon key + cookies. Só serve para saber QUEM está logado
//               no painel. Não lê dados de negócio.
// ─────────────────────────────────────────────────────────────

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export function supabaseConfigurado() {
  return Boolean(SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
}

let clienteServidor = null

export function servidor() {
  if (!supabaseConfigurado()) {
    throw new Error(
      'Supabase não configurado. Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.'
    )
  }
  if (!clienteServidor) {
    clienteServidor = createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  }
  return clienteServidor
}

// Cliente ligado aos cookies da requisição — usado em Server Components,
// middleware e rotas que precisam saber se há sessão de painel ativa.
export function sessao(cookieStore) {
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookies) {
        try {
          cookies.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch {
          // Server Component não pode escrever cookie — o middleware já cuida do refresh.
        }
      },
    },
  })
}

// Exige sessão válida. Retorna { user, papel } ou null.
export async function usuarioLogado(cookieStore) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !supabaseConfigurado()) return null
  const supabase = sessao(cookieStore)
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data: perfil } = await servidor()
    .from('perfis')
    .select('papel')
    .eq('id', user.id)
    .maybeSingle()

  return { user, papel: perfil?.papel ?? 'operador' }
}
