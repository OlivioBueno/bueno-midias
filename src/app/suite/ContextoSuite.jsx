'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { suiteLocal } from '@/lib/suite/suites-locais'

// ─────────────────────────────────────────────────────────────
// Estado da sessão do hóspede (F1).
//
// Higiene de sessão (seção 10 da spec): a spec pedia limpar após 12h de
// inatividade. Para motel isso é longo demais — a estadia por período é
// de 3 a 4h, então o casal seguinte abriria o mesmo QR da parede e veria
// os dados do anterior. O padrão aqui é 2h e o valor é editável no
// painel (`sessao_ttl_horas`), sem deploy.
// ─────────────────────────────────────────────────────────────

const CHAVE = 'suite_app_v1'
const TTL_PADRAO_HORAS = 2

const Contexto = createContext(null)

export const useSuite = () => {
  const valor = useContext(Contexto)
  if (!valor) throw new Error('useSuite precisa estar dentro de <ProvedorSuite>')
  return valor
}

function ler() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? 'null')
  } catch {
    return null
  }
}

function gravar(dados) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ...dados, ultimoAcesso: Date.now() }))
  } catch {
    /* modo privado do Safari pode bloquear — o app segue funcionando na sessão */
  }
}

function apagar() {
  try {
    localStorage.removeItem(CHAVE)
  } catch {
    /* idem */
  }
}

export function ProvedorSuite({ children }) {
  const [suite, setSuite] = useState(null)
  const [config, setConfig] = useState({})
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [jogadas, setJogadas] = useState(0)

  const carregarSuite = useCallback(async (numero) => {
    setErro(null)
    try {
      const r = await fetch(`/api/suite/suites?numero=${encodeURIComponent(numero)}`)
      if (!r.ok) {
        // Sem banco (503) ou suíte não cadastrada: tenta a lista local do briefing.
        const local = suiteLocal(numero)
        if (local) {
          setSuite(local)
          gravar({ numero: local.numero })
          return local
        }
        apagar()
        setSuite(null)
        setErro(r.status === 404 ? `Não encontramos a suíte ${numero}.` : 'Falha ao carregar.')
        return null
      }
      const { suite: encontrada } = await r.json()
      setSuite(encontrada)
      gravar({ numero: encontrada.numero })
      return encontrada
    } catch {
      const local = suiteLocal(numero)
      if (local) {
        setSuite(local)
        gravar({ numero: local.numero })
        return local
      }
      setErro('Sem conexão. Tente de novo em instantes.')
      return null
    }
  }, [])

  useEffect(() => {
    let vivo = true

    async function iniciar() {
      // A configuração pública decide o TTL, então busca primeiro.
      let ttlHoras = TTL_PADRAO_HORAS
      try {
        const r = await fetch('/api/suite/config')
        if (r.ok) {
          const { config: c } = await r.json()
          if (!vivo) return
          setConfig(c ?? {})
          ttlHoras = Number(c?.sessao_ttl_horas) || TTL_PADRAO_HORAS
        }
      } catch {
        /* segue com o padrão */
      }

      // O QR da parede manda o número na URL: /suite?suite=12
      const daUrl = new URLSearchParams(window.location.search).get('suite')
      const salvo = ler()
      const expirou = salvo && Date.now() - (salvo.ultimoAcesso ?? 0) > ttlHoras * 3600_000

      if (expirou) apagar()

      const numero = daUrl || (expirou ? null : salvo?.numero)
      if (numero) await carregarSuite(numero)

      if (vivo) setCarregando(false)
    }

    iniciar()
    return () => {
      vivo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const trocarSuite = useCallback(
    async (numero) => {
      // Trocar de suíte zera tudo: o conteúdo da sessão anterior não pode
      // vazar para a nova (seção 10).
      apagar()
      setJogadas(0)
      setSuite(null)
      return carregarSuite(numero)
    },
    [carregarSuite]
  )

  const sair = useCallback(() => {
    apagar()
    setSuite(null)
    setJogadas(0)
  }, [])

  const registrarJogada = useCallback(() => setJogadas((n) => n + 1), [])

  return (
    <Contexto.Provider
      value={{
        suite,
        recursos: suite?.recursos ?? {},
        config,
        carregando,
        erro,
        jogadas,
        registrarJogada,
        trocarSuite,
        sair,
      }}
    >
      {children}
    </Contexto.Provider>
  )
}
