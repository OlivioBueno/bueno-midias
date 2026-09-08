// Dados eróticos: faces filtradas por suíte + nível, jogada sem repetir
// a face anterior, lugares com requisito nunca vazam.
import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import {
  SUITES,
  buscarSuite,
  NIVEIS,
  CHAVES_RECURSOS,
  RECURSOS_UNIVERSAIS,
  DADOS,
  DADOS_ACOES,
  DADOS_PARTES,
  DADOS_LUGARES,
  facesDosDados,
  rolarDados,
} from '../../src/lib/conteudo/index.js'

describe('dataset dos dados', () => {
  test('ids únicos e requisitos dentro da taxonomia', () => {
    assert.equal(new Set(DADOS.map((d) => d.id)).size, DADOS.length)
    for (const d of DADOS) {
      assert.ok(Array.isArray(d.requisitos), `${d.id} sem requisitos`)
      for (const r of d.requisitos) assert.ok(CHAVES_RECURSOS.includes(r), `${d.id} exige "${r}"`)
      assert.ok(!d.texto.includes('#9'), `${d.id} contém "#9"`)
      assert.ok(!d.texto.toLowerCase().includes('piscina'), `${d.id} menciona piscina`)
    }
  })

  test('ações e partes têm nível válido; lugares não têm nível', () => {
    for (const d of [...DADOS_ACOES, ...DADOS_PARTES]) assert.ok(NIVEIS.includes(d.nivel), `${d.id} nível "${d.nivel}"`)
    for (const d of DADOS_LUGARES) assert.equal(d.nivel, undefined)
  })

  test('cada nível tem pelo menos 5 ações e 6 partes universais (um dado completo)', () => {
    for (const nivel of NIVEIS) {
      assert.ok(DADOS_ACOES.filter((d) => d.nivel === nivel && d.requisitos.length === 0).length >= 5, `ações ${nivel}`)
      assert.ok(DADOS_PARTES.filter((d) => d.nivel === nivel && d.requisitos.length === 0).length >= 6, `partes ${nivel}`)
    }
  })
})

describe('facesDosDados', () => {
  test('suíte 9 (comum): só lugares universais', () => {
    const { lugares } = facesDosDados(buscarSuite(9), 'leve')
    for (const l of lugares) {
      for (const r of l.requisitos) assert.ok(RECURSOS_UNIVERSAIS.includes(r), `${l.id} vazou na suíte 9 (exige ${r})`)
    }
    assert.ok(!lugares.some((l) => l.id === 'DL006'), 'banheira vazou na suíte 9')
  })

  test('suíte 21 (SPA): todos os lugares; suíte 17 (Hidro): sem sauna, cadeira e barra', () => {
    assert.equal(facesDosDados(buscarSuite(21), 'leve').lugares.length, DADOS_LUGARES.length)
    const ids = facesDosDados(buscarSuite(17), 'leve').lugares.map((l) => l.id)
    assert.ok(ids.includes('DL006') && ids.includes('DL007'))
    assert.ok(!ids.includes('DL008') && !ids.includes('DL009') && !ids.includes('DL010'))
  })

  test('nível isola ações e partes', () => {
    const { acoes, partes } = facesDosDados(buscarSuite(21), 'picante')
    for (const a of acoes) assert.equal(a.nivel, 'picante')
    for (const p of partes) assert.equal(p.nivel, 'picante')
  })
})

describe('rolarDados', () => {
  test('nunca devolve null em nenhuma suíte/nível', () => {
    for (const suite of SUITES) for (const nivel of NIVEIS) assert.ok(rolarDados(suite, nivel), `suíte ${suite.numero} ${nivel}`)
  })

  test('frase = "{ação} {parte}, {lugar}." e faces respeitam a suíte', () => {
    const suite = buscarSuite(9)
    for (let i = 0; i < 200; i++) {
      const j = rolarDados(suite, 'medio')
      assert.equal(j.texto, `${j.acao.texto} ${j.parte.texto}, ${j.lugar.texto}.`)
      for (const r of [...j.acao.requisitos, ...j.parte.requisitos, ...j.lugar.requisitos]) assert.ok(suite.recursos.includes(r))
    }
  })

  test('sem repetição na sessão: cada dado esgota todas as faces antes de repetir', () => {
    const suite = buscarSuite(21)
    const faces = facesDosDados(suite, 'leve')
    let usados = undefined
    const vistas = { acao: new Set(), parte: new Set(), lugar: new Set() }
    const menor = Math.min(faces.acoes.length, faces.partes.length, faces.lugares.length)
    for (let i = 0; i < menor; i++) {
      const j = rolarDados(suite, 'leve', usados)
      for (const dado of ['acao', 'parte', 'lugar']) {
        assert.ok(!vistas[dado].has(j[dado].id), `${dado} repetiu ${j[dado].id} na rolagem ${i + 1}`)
        vistas[dado].add(j[dado].id)
      }
      usados = j.usados
    }
  })

  test('a frase completa não se repete em 60 rolagens seguidas', () => {
    const suite = buscarSuite(21)
    let usados = undefined
    const frases = new Set()
    for (let i = 0; i < 60; i++) {
      const j = rolarDados(suite, 'picante', usados)
      assert.ok(!frases.has(j.texto), `frase repetida: ${j.texto}`)
      frases.add(j.texto)
      usados = j.usados
    }
  })

  test('gerador injetado torna a jogada determinística', () => {
    const a = rolarDados(buscarSuite(21), 'leve', null, () => 0)
    const b = rolarDados(buscarSuite(21), 'leve', null, () => 0)
    assert.equal(a.texto, b.texto)
  })
})

describe('verdade ou desejo', () => {
  test('toda suíte e todo nível têm ao menos 1 verdade e 1 desejo, sem vazar recurso', async () => {
    const { separarVerdadeDesejo } = await import('../../src/lib/conteudo/index.js')
    for (const suite of SUITES) {
      for (const nivel of NIVEIS) {
        const { verdades, desejos } = separarVerdadeDesejo(suite, nivel)
        assert.ok(verdades.length > 0, `suíte ${suite.numero} ${nivel} sem verdade`)
        assert.ok(desejos.length > 0, `suíte ${suite.numero} ${nivel} sem desejo`)
        for (const c of verdades) assert.equal(c.categoria, 'Verdade')
        for (const c of [...verdades, ...desejos]) {
          assert.equal(c.nivel, nivel)
          for (const r of c.requisitos) assert.ok(suite.recursos.includes(r), `${c.id} vazou na suíte ${suite.numero}`)
        }
      }
    }
  })
})
