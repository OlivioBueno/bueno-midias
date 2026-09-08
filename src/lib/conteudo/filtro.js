// ─────────────────────────────────────────────────────────────
// Motor de filtragem (briefing, seção 7). Escrito uma vez, usado pelas
// três listas: cartas, sugestões e instruções.
//
// Regra inviolável: um item só aparece se a suíte tiver TODOS os
// recursos que ele exige. Requisito vazio = aparece em qualquer suíte.
//
// Tudo aqui é puro (sem React, sem DOM) para os testes em
// tests/conteudo/ rodarem direto no Node. As funções de sorteio aceitam
// um gerador aleatório injetável para ficarem determinísticas nos testes.
// ─────────────────────────────────────────────────────────────

/** Uma suíte "atende" um item quando possui todos os recursos exigidos. */
export function suiteAtendeRequisitos(recursosDaSuite, requisitosDoItem) {
  if (!requisitosDoItem || requisitosDoItem.length === 0) return true
  const recursos = recursosDaSuite ?? []
  return requisitosDoItem.every((r) => recursos.includes(r))
}

/** Filtra uma lista de conteúdo pela suíte e, opcionalmente, pelo nível. */
export function filtrarConteudo(itens, suite, { nivel } = {}) {
  if (!suite) return []
  return (itens ?? []).filter((item) => {
    if (!suiteAtendeRequisitos(suite.recursos, item.requisitos)) return false
    if (nivel && item.nivel && item.nivel !== nivel) return false
    return true
  })
}

/** "06:00" → 360 (minutos desde a meia-noite). */
export function horaEmMinutos(texto) {
  const [h, m = '0'] = String(texto).split(':')
  return Number(h) * 60 + Number(m)
}

/**
 * Compara a janela da sugestão com o horário do dispositivo.
 * "qualquer" (ou ausente) = sempre. Janela que cruza a meia-noite
 * (ex.: 22:00 → 02:00) também funciona.
 */
export function dentroDaJanela(janelaHorario, agora = new Date()) {
  if (!janelaHorario || janelaHorario === 'qualquer') return true
  const atual = agora.getHours() * 60 + agora.getMinutes()
  const inicio = horaEmMinutos(janelaHorario.inicio)
  const fim = horaEmMinutos(janelaHorario.fim)
  return inicio <= fim ? atual >= inicio && atual < fim : atual >= inicio || atual < fim
}

/** Sugestões compatíveis com a suíte E com o horário atual. */
export function filtrarSugestoes(sugestoes, suite, agora = new Date()) {
  return filtrarConteudo(sugestoes, suite).filter((s) => dentroDaJanela(s.janelaHorario, agora))
}

/**
 * Sorteio uniforme dentro do baralho já filtrado, sem repetir a carta
 * imediatamente anterior. Baralho vazio → null. Uma carta só → ela mesma.
 */
export function sortearCarta(baralho, anterior = null, aleatorio = Math.random) {
  if (!baralho || baralho.length === 0) return null
  const candidatas = baralho.length > 1 ? baralho.filter((c) => c.id !== anterior?.id) : baralho
  return candidatas[Math.floor(aleatorio() * candidatas.length)]
}

/**
 * Sorteio ponderado por `peso` (1–5; peso 5 sai 5x mais que peso 1),
 * sem repetir a sugestão imediatamente anterior.
 */
export function sortearSugestao(lista, anterior = null, aleatorio = Math.random) {
  if (!lista || lista.length === 0) return null
  const candidatas = lista.length > 1 ? lista.filter((s) => s.id !== anterior?.id) : lista
  const total = candidatas.reduce((soma, s) => soma + pesoDe(s), 0)
  let alvo = aleatorio() * total
  for (const s of candidatas) {
    alvo -= pesoDe(s)
    if (alvo < 0) return s
  }
  return candidatas[candidatas.length - 1]
}

function pesoDe(s) {
  const p = Number(s.peso)
  return Number.isFinite(p) && p > 0 ? p : 1
}

/**
 * Sorteio SEM REPETIÇÃO na sessão: só sai o que ainda não saiu.
 * `usados` é a lista de ids já sorteados (o chamador guarda no estado).
 * Quando tudo já saiu, o baralho "reembaralha": volta a sortear entre
 * todos (sem repetir o último imediatamente) e devolve `reiniciou: true`
 * para a tela avisar. `ponderado` usa o `peso` (sugestões).
 *
 * Devolve { item, usados, reiniciou } ou null se a lista está vazia.
 */
export function sortearInedito(lista, usados = [], aleatorio = Math.random, { ponderado = false } = {}) {
  if (!lista || lista.length === 0) return null
  const ja = new Set(usados)
  let candidatas = lista.filter((i) => !ja.has(i.id))
  let reiniciou = false
  if (candidatas.length === 0) {
    reiniciou = true
    const ultimo = usados[usados.length - 1]
    candidatas = lista.length > 1 ? lista.filter((i) => i.id !== ultimo) : lista
  }
  const item = ponderado ? sortearSugestao(candidatas, null, aleatorio) : candidatas[Math.floor(aleatorio() * candidatas.length)]
  return { item, usados: reiniciou ? [item.id] : [...usados, item.id], reiniciou }
}

/** Agrupa mantendo a ordem de aparição das categorias (usado nas instruções). */
export function agruparPorCategoria(itens) {
  const grupos = []
  for (const item of itens) {
    let grupo = grupos.find((g) => g.categoria === item.categoria)
    if (!grupo) {
      grupo = { categoria: item.categoria, itens: [] }
      grupos.push(grupo)
    }
    grupo.itens.push(item)
  }
  return grupos
}
