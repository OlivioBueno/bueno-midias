// Jogo da Casa: roteiro sobe do leve ao picante, conteúdo explícito só
// entra no picante, e nada com requisito vaza para suíte sem o recurso.
import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import {
  SUITES,
  buscarSuite,
  NIVEIS,
  CHAVES_RECURSOS,
  CATEGORIAS_CARTA,
  ROTEIRO_CASA,
  CARTAS_EXPLICITAS,
  CONTEUDO_EXPLICITO,
  FINAIS,
  cartasDaCasa,
  facesDaCasa,
  verdadeDesejoDaCasa,
  finaisDaCasa,
  CARTAS,
  DADOS,
} from '../../src/lib/conteudo/index.js'

const ids = (l) => l.map((i) => i.id)
const ordem = (n) => NIVEIS.indexOf(n)

describe('roteiro', () => {
  test('sobe do leve ao picante sem voltar, alterna verdade → dados → baralho e termina na final', () => {
    let anterior = 0
    for (const e of ROTEIRO_CASA) {
      assert.ok(ordem(e.nivel) >= anterior, `etapa ${e.jogo}/${e.nivel} desceu de nível`)
      anterior = ordem(e.nivel)
    }
    assert.equal(ROTEIRO_CASA[0].jogo, 'verdade')
    assert.equal(ROTEIRO_CASA[0].nivel, 'leve')
    assert.equal(ROTEIRO_CASA.at(-1).jogo, 'final')
    for (const e of ROTEIRO_CASA.slice(0, -1)) assert.ok(Number.isInteger(e.jogadas) && e.jogadas > 0)
    for (const nivel of NIVEIS) {
      assert.deepEqual(
        ROTEIRO_CASA.filter((e) => e.nivel === nivel && e.jogo !== 'final').map((e) => e.jogo),
        ['verdade', 'dados', 'baralho']
      )
    }
  })
})

describe('conteúdo explícito', () => {
  test('ids únicos, sem colidir com o baralho/dados aprovados, requisitos na taxonomia, sem "#9"', () => {
    const todos = [...CARTAS, ...DADOS, ...CONTEUDO_EXPLICITO]
    assert.equal(new Set(ids(todos)).size, todos.length)
    for (const item of CONTEUDO_EXPLICITO) {
      assert.equal(item.nivel, 'picante', `${item.id} não é picante`)
      for (const r of item.requisitos) assert.ok(CHAVES_RECURSOS.includes(r), `${item.id} exige "${r}"`)
      assert.ok(!item.texto.includes('#9'))
      assert.ok(!item.texto.toLowerCase().includes('piscina'))
    }
    for (const c of CARTAS_EXPLICITAS) assert.ok(CATEGORIAS_CARTA.includes(c.categoria), `${c.id} categoria "${c.categoria}"`)
    for (const f of FINAIS) assert.equal(f.categoria, 'Final')
  })

  test('só entra no picante: leve e médio da Casa são idênticos aos jogos avulsos', () => {
    const explicitos = new Set(ids(CONTEUDO_EXPLICITO))
    for (const suite of SUITES) {
      for (const nivel of ['leve', 'medio']) {
        for (const c of cartasDaCasa(suite, nivel)) assert.ok(!explicitos.has(c.id), `${c.id} vazou no ${nivel}`)
        const f = facesDaCasa(suite, nivel)
        for (const x of [...f.acoes, ...f.partes]) assert.ok(!explicitos.has(x.id), `${x.id} vazou no ${nivel}`)
      }
      const picante = cartasDaCasa(suite, 'picante')
      assert.ok(picante.some((c) => explicitos.has(c.id)), `suíte ${suite.numero} sem explícitas no picante`)
      assert.ok(picante.every((c) => c.nivel === 'picante'))
    }
  })

  test('nas 40 suítes, nada com requisito ausente passa em nenhuma etapa', () => {
    for (const suite of SUITES) {
      for (const nivel of NIVEIS) {
        const f = facesDaCasa(suite, nivel)
        const { verdades, desejos } = verdadeDesejoDaCasa(suite, nivel)
        assert.ok(verdades.length > 0 && desejos.length > 0, `suíte ${suite.numero} ${nivel} sem verdade/desejo`)
        assert.ok(f.acoes.length > 0 && f.partes.length > 0 && f.lugares.length > 0)
        for (const item of [...cartasDaCasa(suite, nivel), ...f.acoes, ...f.partes, ...f.lugares, ...verdades, ...desejos]) {
          for (const r of item.requisitos) assert.ok(suite.recursos.includes(r), `suíte ${suite.numero}: ${item.id} exige ${r}`)
        }
      }
      const finais = finaisDaCasa(suite)
      assert.ok(finais.length >= 3, `suíte ${suite.numero} com poucas finais`)
      for (const f of finais) for (const r of f.requisitos) assert.ok(suite.recursos.includes(r))
    }
  })

  test('exemplos concretos: suíte 9 sem banheira/cadeira, suíte 21 com tudo', () => {
    const s9 = ids(cartasDaCasa(buscarSuite(9), 'picante'))
    assert.ok(!s9.includes('X020') && !s9.includes('X022') && !s9.includes('X021'))
    assert.ok(s9.includes('X006') && s9.includes('X019'))
    assert.ok(!ids(finaisDaCasa(buscarSuite(9))).includes('F004'))
    const s21 = ids(cartasDaCasa(buscarSuite(21), 'picante'))
    for (const id of ['X019', 'X020', 'X021', 'X022', 'X023', 'X024', 'X025', 'X026', 'X027']) assert.ok(s21.includes(id), `faltou ${id}`)
    assert.equal(finaisDaCasa(buscarSuite(21)).length, FINAIS.length)
  })
})
