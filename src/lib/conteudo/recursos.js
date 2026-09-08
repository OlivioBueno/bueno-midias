// ─────────────────────────────────────────────────────────────
// Taxonomia canônica de recursos (briefing, seção 4).
//
// As chaves batem com a coluna "Requisito da suíte" da planilha. Não crie
// sinônimos: o teste em tests/conteudo/catalogo.test.js reprova qualquer
// item de conteúdo cujo requisito não esteja nesta lista.
//
// Recursos que NÃO existem no Viva e nunca devem virar tag:
//   - piscina  (o motel não tem piscina — C042 foi trocada para banheira)
//   - luz_rgb  (as suítes têm só intensidade de luz, não cores — C027 removida)
// ─────────────────────────────────────────────────────────────

export const RECURSOS = [
  { chave: 'banheira', rotulo: 'Banheira' },
  { chave: 'hidromassagem', rotulo: 'Hidromassagem' },
  { chave: 'sauna', rotulo: 'Sauna' },
  { chave: 'cadeira_erotica', rotulo: 'Cadeira erótica' },
  { chave: 'pole_dance', rotulo: 'Pole dance' },
  { chave: 'tv_smart', rotulo: 'Smart TV' },
  { chave: 'som_bluetooth', rotulo: 'Som Bluetooth' },
  { chave: 'frigobar', rotulo: 'Frigobar' },
  { chave: 'espelho_teto', rotulo: 'Espelho no teto' },
  { chave: 'cenas_iluminacao', rotulo: 'Cenas de iluminação' },
]

export const CHAVES_RECURSOS = RECURSOS.map((r) => r.chave)

// Presentes em todos os 40 quartos. Ficam no modelo mesmo assim: se
// surgir uma suíte sem um deles, o filtro já funciona sem mexer em código.
export const RECURSOS_UNIVERSAIS = ['som_bluetooth', 'frigobar', 'espelho_teto']

export const RECURSOS_INEXISTENTES = ['piscina', 'luz_rgb']

export function rotuloRecurso(chave) {
  return RECURSOS.find((r) => r.chave === chave)?.rotulo ?? chave
}
