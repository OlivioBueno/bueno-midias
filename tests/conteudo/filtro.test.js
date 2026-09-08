import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import {
  suiteAtendeRequisitos,
  filtrarConteudo,
  filtrarSugestoes,
  dentroDaJanela,
  horaEmMinutos,
  sortearCarta,
  sortearSugestao,
  sortearInedito,
  agruparPorCategoria,
} from '../../src/lib/conteudo/filtro.js'

describe('sortearInedito (sem repetição na sessão)', () => {
  const baralho = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }]

  test('lista vazia → null', () => {
    assert.equal(sortearInedito([]), null)
    assert.equal(sortearInedito(undefined), null)
  })

  test('não repete nenhuma carta até todas saírem', () => {
    for (let rodada = 0; rodada < 50; rodada++) {
      let usados = []
      const vistas = []
      for (let i = 0; i < baralho.length; i++) {
        const r = sortearInedito(baralho, usados)
        assert.equal(r.reiniciou, false)
        assert.ok(!vistas.includes(r.item.id), `repetiu ${r.item.id}`)
        vistas.push(r.item.id)
        usados = r.usados
      }
      assert.deepEqual([...vistas].sort(), ['a', 'b', 'c', 'd'])
    }
  })

  test('esgotou → reembaralha, avisa e não repete a última imediatamente', () => {
    for (let i = 0; i < 200; i++) {
      const r = sortearInedito(baralho, ['a', 'b', 'c', 'd'])
      assert.equal(r.reiniciou, true)
      assert.notEqual(r.item.id, 'd')
      assert.deepEqual(r.usados, [r.item.id])
    }
  })

  test('uma carta só → sempre ela, reiniciando toda vez', () => {
    const r = sortearInedito([{ id: 'x' }], ['x'])
    assert.equal(r.item.id, 'x')
    assert.equal(r.reiniciou, true)
  })

  test('ponderado respeita o peso entre as inéditas', () => {
    const lista = [
      { id: 'leve', peso: 1 },
      { id: 'pesada', peso: 5 },
      { id: 'ja-saiu', peso: 5 },
    ]
    const contagem = { leve: 0, pesada: 0, 'ja-saiu': 0 }
    for (let i = 0; i < 12000; i++) contagem[sortearInedito(lista, ['ja-saiu'], Math.random, { ponderado: true }).item.id]++
    assert.equal(contagem['ja-saiu'], 0)
    const razao = contagem.pesada / contagem.leve
    assert.ok(razao > 4 && razao < 6, `razão fora do esperado: ${razao}`)
  })

  test('gerador injetado é determinístico', () => {
    assert.equal(sortearInedito(baralho, ['a'], () => 0).item.id, 'b')
    assert.equal(sortearInedito(baralho, ['a'], () => 0.99).item.id, 'd')
  })
})

const suiteSimples = { numero: 9, categoria: 'Suíte', recursos: ['som_bluetooth', 'frigobar', 'espelho_teto'] }
const suiteHidro = { numero: 17, categoria: 'Viva Hidro', recursos: ['banheira', 'hidromassagem', 'som_bluetooth'] }

const itens = [
  { id: 'A', nivel: 'leve', requisitos: [] },
  { id: 'B', nivel: 'leve', requisitos: ['banheira'] },
  { id: 'C', nivel: 'medio', requisitos: ['banheira', 'hidromassagem'] },
  { id: 'D', nivel: 'picante', requisitos: ['sauna'] },
  { id: 'E', nivel: 'medio' }, // sem campo requisitos
]

describe('suiteAtendeRequisitos', () => {
  test('requisito vazio ou ausente = universal', () => {
    assert.equal(suiteAtendeRequisitos([], []), true)
    assert.equal(suiteAtendeRequisitos([], undefined), true)
    assert.equal(suiteAtendeRequisitos([], null), true)
  })

  test('exige TODOS os recursos, não apenas um', () => {
    assert.equal(suiteAtendeRequisitos(['banheira'], ['banheira']), true)
    assert.equal(suiteAtendeRequisitos(['banheira'], ['banheira', 'hidromassagem']), false)
    assert.equal(suiteAtendeRequisitos(['banheira', 'hidromassagem'], ['banheira', 'hidromassagem']), true)
  })

  test('suíte sem lista de recursos não atende nada com requisito', () => {
    assert.equal(suiteAtendeRequisitos(undefined, ['banheira']), false)
    assert.equal(suiteAtendeRequisitos(undefined, []), true)
  })
})

describe('filtrarConteudo', () => {
  test('filtra pela suíte', () => {
    assert.deepEqual(filtrarConteudo(itens, suiteSimples).map((i) => i.id), ['A', 'E'])
    assert.deepEqual(filtrarConteudo(itens, suiteHidro).map((i) => i.id), ['A', 'B', 'C', 'E'])
  })

  test('filtra por nível quando informado', () => {
    assert.deepEqual(filtrarConteudo(itens, suiteHidro, { nivel: 'leve' }).map((i) => i.id), ['A', 'B'])
    assert.deepEqual(filtrarConteudo(itens, suiteHidro, { nivel: 'medio' }).map((i) => i.id), ['C', 'E'])
    assert.deepEqual(filtrarConteudo(itens, suiteHidro, { nivel: 'picante' }), [])
  })

  test('itens sem nível passam em qualquer nível (instruções/sugestões)', () => {
    const semNivel = [{ id: 'X', requisitos: [] }]
    assert.equal(filtrarConteudo(semNivel, suiteSimples, { nivel: 'picante' }).length, 1)
  })

  test('sem suíte selecionada não devolve nada', () => {
    assert.deepEqual(filtrarConteudo(itens, null), [])
    assert.deepEqual(filtrarConteudo(itens, undefined), [])
  })

  test('lista vazia/ausente não quebra', () => {
    assert.deepEqual(filtrarConteudo([], suiteSimples), [])
    assert.deepEqual(filtrarConteudo(undefined, suiteSimples), [])
  })
})

describe('janela de horário', () => {
  const em = (h, m = 0) => new Date(2026, 8, 8, h, m)

  test('horaEmMinutos', () => {
    assert.equal(horaEmMinutos('06:00'), 360)
    assert.equal(horaEmMinutos('11:30'), 690)
    assert.equal(horaEmMinutos('0:05'), 5)
  })

  test('"qualquer" e ausente sempre passam', () => {
    assert.equal(dentroDaJanela('qualquer', em(3)), true)
    assert.equal(dentroDaJanela(undefined, em(3)), true)
    assert.equal(dentroDaJanela(null, em(3)), true)
  })

  test('café da manhã: 06:00 inclusivo, 11:00 exclusivo', () => {
    const cafe = { inicio: '06:00', fim: '11:00' }
    assert.equal(dentroDaJanela(cafe, em(5, 59)), false)
    assert.equal(dentroDaJanela(cafe, em(6, 0)), true)
    assert.equal(dentroDaJanela(cafe, em(8, 30)), true)
    assert.equal(dentroDaJanela(cafe, em(10, 59)), true)
    assert.equal(dentroDaJanela(cafe, em(11, 0)), false)
    assert.equal(dentroDaJanela(cafe, em(23, 0)), false)
  })

  test('janela que cruza a meia-noite', () => {
    const noite = { inicio: '22:00', fim: '02:00' }
    assert.equal(dentroDaJanela(noite, em(23)), true)
    assert.equal(dentroDaJanela(noite, em(1)), true)
    assert.equal(dentroDaJanela(noite, em(2)), false)
    assert.equal(dentroDaJanela(noite, em(12)), false)
  })

  test('filtrarSugestoes combina suíte + horário', () => {
    const sugestoes = [
      { id: 'S1', requisitos: [], janelaHorario: 'qualquer', peso: 1 },
      { id: 'S2', requisitos: [], janelaHorario: { inicio: '06:00', fim: '11:00' }, peso: 1 },
      { id: 'S3', requisitos: ['hidromassagem'], janelaHorario: 'qualquer', peso: 1 },
    ]
    assert.deepEqual(filtrarSugestoes(sugestoes, suiteSimples, em(8)).map((s) => s.id), ['S1', 'S2'])
    assert.deepEqual(filtrarSugestoes(sugestoes, suiteSimples, em(15)).map((s) => s.id), ['S1'])
    assert.deepEqual(filtrarSugestoes(sugestoes, suiteHidro, em(15)).map((s) => s.id), ['S1', 'S3'])
  })
})

describe('sortearCarta', () => {
  const baralho = [{ id: '1' }, { id: '2' }, { id: '3' }]

  test('baralho vazio → null, sem quebrar', () => {
    assert.equal(sortearCarta([]), null)
    assert.equal(sortearCarta(undefined), null)
  })

  test('uma carta só → sempre ela, mesmo sendo a anterior', () => {
    assert.deepEqual(sortearCarta([{ id: '1' }], { id: '1' }), { id: '1' })
  })

  test('nunca repete a carta imediatamente anterior', () => {
    let anterior = null
    for (let i = 0; i < 500; i++) {
      const carta = sortearCarta(baralho, anterior)
      assert.notEqual(carta.id, anterior?.id)
      anterior = carta
    }
  })

  test('respeita o gerador injetado', () => {
    assert.equal(sortearCarta(baralho, null, () => 0).id, '1')
    assert.equal(sortearCarta(baralho, null, () => 0.99).id, '3')
    assert.equal(sortearCarta(baralho, { id: '1' }, () => 0).id, '2')
  })
})

describe('sortearSugestao', () => {
  const lista = [
    { id: 'leve', peso: 1 },
    { id: 'pesada', peso: 5 },
  ]

  test('lista vazia → null', () => {
    assert.equal(sortearSugestao([]), null)
    assert.equal(sortearSugestao(null), null)
  })

  test('gerador determinístico cai nas faixas proporcionais ao peso', () => {
    // total = 6; [0,1) → leve; [1,6) → pesada
    assert.equal(sortearSugestao(lista, null, () => 0).id, 'leve')
    assert.equal(sortearSugestao(lista, null, () => 0.16).id, 'leve')
    assert.equal(sortearSugestao(lista, null, () => 0.17).id, 'pesada')
    assert.equal(sortearSugestao(lista, null, () => 0.999).id, 'pesada')
  })

  test('peso 5 sai cerca de 5x mais que peso 1 numa amostra grande', () => {
    const contagem = { leve: 0, pesada: 0 }
    for (let i = 0; i < 30000; i++) contagem[sortearSugestao(lista).id]++
    const razao = contagem.pesada / contagem.leve
    assert.ok(razao > 4 && razao < 6, `razão fora do esperado: ${razao}`)
  })

  test('nunca repete a sugestão imediatamente anterior', () => {
    const tres = [
      { id: 'a', peso: 1 },
      { id: 'b', peso: 5 },
      { id: 'c', peso: 3 },
    ]
    let anterior = null
    for (let i = 0; i < 500; i++) {
      const s = sortearSugestao(tres, anterior)
      assert.notEqual(s.id, anterior?.id)
      anterior = s
    }
  })

  test('peso inválido conta como 1 em vez de quebrar o sorteio', () => {
    const invalida = [{ id: 'x', peso: undefined }, { id: 'y', peso: 'abc' }]
    for (let i = 0; i < 50; i++) assert.ok(['x', 'y'].includes(sortearSugestao(invalida).id))
  })
})

describe('agruparPorCategoria', () => {
  test('mantém a ordem de aparição e junta itens da mesma categoria', () => {
    const grupos = agruparPorCategoria([
      { id: 1, categoria: 'Banheira' },
      { id: 2, categoria: 'Wi-Fi' },
      { id: 3, categoria: 'Banheira' },
    ])
    assert.deepEqual(
      grupos.map((g) => [g.categoria, g.itens.map((i) => i.id)]),
      [
        ['Banheira', [1, 3]],
        ['Wi-Fi', [2]],
      ]
    )
  })
})

describe('deveSugerir (ritmo aleatório do pop-up)', async () => {
  const { deveSugerir, RITMO_SUGESTOES } = await import('../../src/lib/conteudo/ritmo-sugestoes.js')

  test('nunca antes do mínimo, sempre no máximo', () => {
    for (let n = 0; n < RITMO_SUGESTOES.MINIMO; n++) assert.equal(deveSugerir(n, () => 0), false)
    assert.equal(deveSugerir(RITMO_SUGESTOES.MAXIMO, () => 0.999), true)
    assert.equal(deveSugerir(RITMO_SUGESTOES.MAXIMO + 5, () => 0.999), true)
  })

  test('entre mínimo e máximo depende da sorte, na proporção da CHANCE', () => {
    const n = RITMO_SUGESTOES.MINIMO
    assert.equal(deveSugerir(n, () => 0), true)
    assert.equal(deveSugerir(n, () => 0.999), false)
    let sim = 0
    const total = 20000
    for (let i = 0; i < total; i++) if (deveSugerir(n)) sim++
    const taxa = sim / total
    assert.ok(Math.abs(taxa - RITMO_SUGESTOES.CHANCE) < 0.03, `taxa ${taxa}`)
  })

  test('intervalo simulado fica entre mínimo e máximo, com média perto de 5', () => {
    const intervalos = []
    let desde = 0
    for (let jogada = 0; jogada < 50000; jogada++) {
      desde++
      if (deveSugerir(desde)) {
        intervalos.push(desde)
        desde = 0
      }
    }
    assert.ok(Math.min(...intervalos) >= RITMO_SUGESTOES.MINIMO)
    assert.ok(Math.max(...intervalos) <= RITMO_SUGESTOES.MAXIMO)
    const media = intervalos.reduce((s, v) => s + v, 0) / intervalos.length
    assert.ok(media > 4 && media < 6, `média ${media}`)
    assert.ok(new Set(intervalos).size >= 5, 'intervalos deveriam variar')
  })
})
