import pacote from '../../../package.json'

// Identidade do jogo (pendência P5 do briefing: nome comercial a
// confirmar). Módulo sem 'use client' de propósito: o layout (server
// component) e as telas (client) importam daqui.
export const TITULO_JOGO = 'Jogo Viva seu motel'
export const NOME_MARCA = 'Viva Seu Motel'

// Versão exibida no rodapé de todas as telas. Vem do package.json para
// bater sempre com o build publicado — bumpar lá é o que muda aqui.
export const VERSAO_JOGO = pacote.version
