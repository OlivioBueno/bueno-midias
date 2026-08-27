// Catálogo de recursos que uma suíte pode ter (seção 4.3).
// A chave é o que aparece em `requisitos` das cartas/instruções/sugestões.
// Para adicionar um recurso novo basta incluir aqui — o painel monta os
// toggles a partir desta lista.
export const RECURSOS = [
  { chave: 'banheira', rotulo: 'Banheira' },
  { chave: 'hidromassagem', rotulo: 'Hidromassagem' },
  { chave: 'sauna', rotulo: 'Sauna' },
  { chave: 'piscina', rotulo: 'Piscina' },
  { chave: 'cadeira_erotica', rotulo: 'Cadeira erótica' },
  { chave: 'pole_dance', rotulo: 'Pole dance' },
  { chave: 'espelho_teto', rotulo: 'Espelho no teto' },
  { chave: 'tv_smart', rotulo: 'TV smart' },
  { chave: 'tv_erotica', rotulo: 'TV com canais eróticos' },
  { chave: 'tablet', rotulo: 'Tablet' },
  { chave: 'som_bluetooth', rotulo: 'Som Bluetooth' },
  { chave: 'luz_rgb', rotulo: 'Luz RGB' },
  { chave: 'frigobar', rotulo: 'Frigobar' },
  { chave: 'garagem_privativa', rotulo: 'Garagem privativa' },
]

// Tipos reais das 40 suítes do Viva (tabela de suítes do cliente).
export const CATEGORIAS = [
  'suite',
  'suite_luxo',
  'suite_senior',
  'suite_viva',
  'suite_viva_hidro',
  'suite_viva_super_luxo',
  'suite_viva_lounge',
  'suite_viva_spa',
]

// Compartilhado por baralho, instruções e sugestões: um item só passa se a
// suíte tiver TODOS os recursos exigidos. Lista vazia = aparece sempre.
export function atendeRequisitos(item, recursos = {}) {
  const exigidos = item.requisitos ?? []
  return exigidos.every((r) => recursos?.[r] === true)
}

export function filtrarPorRecursos(itens, recursos = {}) {
  return itens.filter((item) => atendeRequisitos(item, recursos))
}
