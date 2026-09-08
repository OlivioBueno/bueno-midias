// Checklist 15.1 e 15.3 do briefing em forma de teste: as 40 suítes
// batem com a tabela da seção 5, nenhum recurso inexistente vaza, os
// itens removidos pelo cliente não existem, e "#9" não aparece em texto
// nenhum.
import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import {
  SUITES,
  buscarSuite,
  CARTAS,
  NIVEIS,
  CATEGORIAS_CARTA,
  SUGESTOES,
  INSTRUCOES,
  DADOS,
  CONTEUDO_EXPLICITO,
  CHAVES_RECURSOS,
  RECURSOS_UNIVERSAIS,
  RECURSOS_INEXISTENTES,
  filtrarConteudo,
  filtrarSugestoes,
} from '../../src/lib/conteudo/index.js'

// Tabela da seção 5 (só os recursos variáveis; universais entram sempre).
// Formato: numero | categoria | recursos variáveis separados por espaço.
const TABELA_SECAO_5 = `
1|Viva Lounge|banheira hidromassagem cadeira_erotica pole_dance tv_smart cenas_iluminacao
2|Viva|tv_smart cenas_iluminacao
3|Viva|tv_smart cenas_iluminacao
4|Viva Super Luxo|banheira hidromassagem tv_smart cenas_iluminacao
5|Viva|tv_smart cenas_iluminacao
6|Luxo|banheira
7|Luxo|banheira
8|Luxo|banheira
9|Suíte|
10|Suíte|
11|Suíte|
12|Suíte|
13|Suíte|
14|Suíte|
15|Suíte|
16|Viva Super Luxo|banheira hidromassagem tv_smart cenas_iluminacao
17|Viva Hidro|banheira hidromassagem tv_smart cenas_iluminacao
18|Suíte|
19|Viva Hidro|banheira hidromassagem tv_smart cenas_iluminacao
20|Viva SPA|banheira hidromassagem sauna pole_dance tv_smart cenas_iluminacao
21|Viva SPA|banheira hidromassagem sauna cadeira_erotica pole_dance tv_smart cenas_iluminacao
22|Suíte|
23|Viva Hidro|banheira hidromassagem tv_smart cenas_iluminacao
24|Viva Super Luxo|banheira hidromassagem tv_smart cenas_iluminacao
25|Viva Hidro|banheira hidromassagem tv_smart cenas_iluminacao
26|Luxo|banheira
27|Suíte|
28|Suíte|
29|Luxo|banheira
30|Luxo|banheira
31|Suíte|
32|Luxo|banheira
33|Luxo|banheira
34|Luxo|banheira
35|Luxo|banheira
36|Viva Super Luxo|banheira hidromassagem tv_smart cenas_iluminacao
37|Viva|tv_smart cenas_iluminacao
38|Viva|tv_smart cenas_iluminacao
39|Viva|tv_smart cenas_iluminacao
40|Suíte Sênior|banheira tv_smart
`
  .trim()
  .split('\n')
  .map((linha) => {
    const [numero, categoria, recursos] = linha.split('|')
    return { numero: Number(numero), categoria, recursos: recursos ? recursos.split(' ') : [] }
  })

const ordenar = (lista) => [...lista].sort()
const ids = (lista) => lista.map((i) => i.id)
const TODOS_OS_ITENS = [...CARTAS, ...SUGESTOES, ...INSTRUCOES, ...DADOS, ...CONTEUDO_EXPLICITO]

describe('mapa suíte → recursos (seção 5)', () => {
  test('existem exatamente 40 suítes, numeradas de 1 a 40 sem repetição', () => {
    assert.equal(SUITES.length, 40)
    assert.deepEqual(
      SUITES.map((s) => s.numero).sort((a, b) => a - b),
      Array.from({ length: 40 }, (_, i) => i + 1)
    )
  })

  test('os três universais estão em todas as suítes', () => {
    for (const suite of SUITES) {
      for (const r of RECURSOS_UNIVERSAIS) {
        assert.ok(suite.recursos.includes(r), `suíte ${suite.numero} sem ${r}`)
      }
    }
  })

  for (const esperado of TABELA_SECAO_5) {
    test(`suíte ${esperado.numero} (${esperado.categoria}) bate com a tabela`, () => {
      const suite = buscarSuite(esperado.numero)
      assert.ok(suite, 'suíte não encontrada')
      assert.equal(suite.categoria, esperado.categoria)
      assert.deepEqual(ordenar(suite.recursos), ordenar([...esperado.recursos, ...RECURSOS_UNIVERSAIS]))
    })
  }

  test('nenhuma suíte declara recurso fora da taxonomia', () => {
    for (const suite of SUITES) {
      for (const r of suite.recursos) {
        assert.ok(CHAVES_RECURSOS.includes(r), `suíte ${suite.numero} tem recurso desconhecido "${r}"`)
      }
    }
  })

  test('buscarSuite aceita string e rejeita valores fora de 1–40', () => {
    assert.equal(buscarSuite('21').numero, 21)
    assert.equal(buscarSuite(' 7 ').numero, 7)
    assert.equal(buscarSuite(0), null)
    assert.equal(buscarSuite(41), null)
    assert.equal(buscarSuite('abc'), null)
    assert.equal(buscarSuite(''), null)
    assert.equal(buscarSuite(null), null)
  })
})

describe('integridade dos datasets (seção 9)', () => {
  test('contagens: 47 cartas, 11 sugestões, 16 instruções', () => {
    assert.equal(CARTAS.length, 47)
    assert.equal(SUGESTOES.length, 11)
    assert.equal(INSTRUCOES.length, 16)
  })

  test('itens removidos pelo cliente não existem (C013, C027, S011)', () => {
    assert.ok(!ids(CARTAS).includes('C013'))
    assert.ok(!ids(CARTAS).includes('C027'))
    assert.ok(!ids(SUGESTOES).includes('S011'))
  })

  test('ids são únicos em cada dataset', () => {
    for (const lista of [CARTAS, SUGESTOES, INSTRUCOES]) {
      assert.equal(new Set(ids(lista)).size, lista.length)
    }
  })

  test('todo requisito usa uma chave da taxonomia canônica', () => {
    for (const item of TODOS_OS_ITENS) {
      assert.ok(Array.isArray(item.requisitos), `${item.id} sem lista de requisitos`)
      for (const r of item.requisitos) {
        assert.ok(CHAVES_RECURSOS.includes(r), `${item.id} exige recurso desconhecido "${r}"`)
        assert.ok(!RECURSOS_INEXISTENTES.includes(r), `${item.id} exige recurso inexistente "${r}"`)
      }
    }
  })

  test('cartas têm nível e categoria válidos', () => {
    for (const c of CARTAS) {
      assert.ok(NIVEIS.includes(c.nivel), `${c.id} nível "${c.nivel}"`)
      assert.ok(CATEGORIAS_CARTA.includes(c.categoria), `${c.id} categoria "${c.categoria}"`)
      assert.ok(c.texto?.trim().length > 0)
    }
  })

  test('sugestões têm peso 1–5 e janela válida', () => {
    for (const s of SUGESTOES) {
      assert.ok(Number.isInteger(s.peso) && s.peso >= 1 && s.peso <= 5, `${s.id} peso ${s.peso}`)
      const j = s.janelaHorario
      assert.ok(j === 'qualquer' || (typeof j === 'object' && /^\d{1,2}:\d{2}$/.test(j.inicio) && /^\d{1,2}:\d{2}$/.test(j.fim)), `${s.id} janela inválida`)
    }
  })

  test('nenhum texto contém "#9" (regra: Ramal 9 / disque 9)', () => {
    for (const item of TODOS_OS_ITENS) {
      const textos = [item.texto, item.titulo].filter(Boolean)
      for (const t of textos) assert.ok(!t.includes('#9'), `${item.id} contém "#9": ${t}`)
    }
  })

  test('nenhum texto menciona piscina ou cores de luz', () => {
    for (const item of TODOS_OS_ITENS) {
      const t = `${item.texto} ${item.titulo ?? ''}`.toLowerCase()
      assert.ok(!t.includes('piscina'), `${item.id} menciona piscina`)
      assert.ok(!/cor(es)? da(s)? luz/.test(t), `${item.id} menciona cor de luz`)
    }
  })

  test('dados institucionais (seção 10): Wi-Fi e pernoite conferem', () => {
    const wifi = INSTRUCOES.find((i) => i.id === 'I013').texto
    assert.ok(wifi.includes('Cliente') && wifi.includes('Viva1800'))
    const tv = INSTRUCOES.find((i) => i.id === 'I008').texto
    assert.ok(tv.includes('Cliente') && tv.includes('Viva1800'))
    assert.ok(INSTRUCOES.find((i) => i.id === 'I014').texto.includes('12 horas'))
  })

  test('pendências P2 e P3 estão sinalizadas no dataset', () => {
    assert.equal(CARTAS.find((c) => c.id === 'C017').pendencia, 'P2')
    assert.equal(CARTAS.find((c) => c.id === 'C026').pendencia, 'P3')
    assert.equal(CARTAS.find((c) => c.id === 'C034').pendencia, 'P3')
  })
})

describe('filtragem por suíte — checklist 15.1', () => {
  const idsFiltrados = (lista, numero, opcoes) => ids(filtrarConteudo(lista, buscarSuite(numero), opcoes))
  const meioDia = new Date(2026, 8, 8, 12, 0)

  test('suíte 9 (comum): só conteúdo universal', () => {
    const proibidos = ['banheira', 'hidromassagem', 'sauna', 'cadeira_erotica', 'pole_dance', 'tv_smart', 'cenas_iluminacao']
    const suite = buscarSuite(9)
    for (const item of [...filtrarConteudo(CARTAS, suite), ...filtrarConteudo(INSTRUCOES, suite), ...filtrarSugestoes(SUGESTOES, suite, meioDia)]) {
      for (const r of item.requisitos) assert.ok(!proibidos.includes(r), `${item.id} vazou na suíte 9 (exige ${r})`)
    }
    const cartas = idsFiltrados(CARTAS, 9)
    assert.ok(cartas.includes('C001') && cartas.includes('C043') && cartas.includes('C044') && cartas.includes('C045'))
    assert.ok(!cartas.includes('C038') && !cartas.includes('C039') && !cartas.includes('C046'))
    assert.ok(!idsFiltrados(SUGESTOES, 9).includes('S003'))
    assert.ok(!idsFiltrados(INSTRUCOES, 9).includes('I002'))
  })

  test('suíte 17 (Viva Hidro): banheira e hidro sim; sauna, pole e cadeira não', () => {
    const cartas = idsFiltrados(CARTAS, 17)
    for (const id of ['C038', 'C039', 'C040', 'C042', 'C046', 'C049']) assert.ok(cartas.includes(id), `faltou ${id}`)
    for (const id of ['C041', 'C047', 'C048']) assert.ok(!cartas.includes(id), `${id} vazou`)
    const inst = idsFiltrados(INSTRUCOES, 17)
    assert.ok(inst.includes('I002') && inst.includes('I003') && inst.includes('I004') && inst.includes('I009'))
    assert.ok(!inst.includes('I005') && !inst.includes('I010') && !inst.includes('I011'))
    const sug = idsFiltrados(SUGESTOES, 17)
    assert.ok(sug.includes('S003') && sug.includes('S010'))
  })

  test('suíte 21 (Viva SPA): tudo aparece', () => {
    const cartas = idsFiltrados(CARTAS, 21)
    assert.equal(cartas.length, CARTAS.length)
    const inst = idsFiltrados(INSTRUCOES, 21)
    assert.equal(inst.length, INSTRUCOES.length)
  })

  test('suíte 20 (Viva SPA sem cadeira): só a cadeira fica de fora', () => {
    const cartas = idsFiltrados(CARTAS, 20)
    assert.ok(cartas.includes('C041') && cartas.includes('C048'))
    assert.ok(!cartas.includes('C047'))
    assert.ok(!idsFiltrados(INSTRUCOES, 20).includes('I010'))
  })

  test('suíte 40 (Sênior): banheira sim, hidromassagem não', () => {
    const cartas = idsFiltrados(CARTAS, 40)
    assert.ok(cartas.includes('C038') && cartas.includes('C046'))
    assert.ok(!cartas.includes('C039'))
    const inst = idsFiltrados(INSTRUCOES, 40)
    assert.ok(inst.includes('I002') && !inst.includes('I003') && !inst.includes('I009'))
    assert.ok(!idsFiltrados(SUGESTOES, 40).includes('S003'))
  })

  test('suíte 6 (Luxo, pendência P1): banheira sim, hidro não', () => {
    const cartas = idsFiltrados(CARTAS, 6)
    assert.ok(cartas.includes('C038') && !cartas.includes('C039') && !cartas.includes('C046'))
  })

  test('nas 40 suítes, nada com requisito ausente passa e nada compatível fica de fora', () => {
    for (const suite of SUITES) {
      for (const lista of [CARTAS, SUGESTOES, INSTRUCOES]) {
        const passou = filtrarConteudo(lista, suite)
        for (const item of passou) {
          for (const r of item.requisitos) assert.ok(suite.recursos.includes(r), `suíte ${suite.numero}: ${item.id} exige ${r}`)
        }
        for (const item of lista) {
          const compativel = item.requisitos.every((r) => suite.recursos.includes(r))
          assert.equal(passou.includes(item), compativel, `suíte ${suite.numero}: ${item.id}`)
        }
      }
    }
  })

  test('nível: leve não mostra médio nem picante (e vice-versa), em todas as suítes', () => {
    for (const suite of SUITES) {
      for (const nivel of NIVEIS) {
        const baralho = filtrarConteudo(CARTAS, suite, { nivel })
        assert.ok(baralho.length > 0, `suíte ${suite.numero} sem cartas no nível ${nivel}`)
        for (const c of baralho) assert.equal(c.nivel, nivel)
      }
    }
  })

  test('S004 (café) só entra das 06h às 11h', () => {
    const suite = buscarSuite(9)
    assert.ok(ids(filtrarSugestoes(SUGESTOES, suite, new Date(2026, 8, 8, 8, 0))).includes('S004'))
    assert.ok(!ids(filtrarSugestoes(SUGESTOES, suite, new Date(2026, 8, 8, 15, 0))).includes('S004'))
    assert.ok(!ids(filtrarSugestoes(SUGESTOES, suite, new Date(2026, 8, 8, 11, 0))).includes('S004'))
  })
})
