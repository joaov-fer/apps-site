import { abrirCompra, mostrarCompra, receberAviso } from './compras.js'
import { ativar, desativar } from './ativacoes.js'
import { baixarInstalador } from './instaladores.js'
import { contarVisita } from './visitas.js'

const ROTAS = {
  'POST /api/simpledrop/comprar': abrirCompra,
  'GET /api/simpledrop/compra': mostrarCompra,
  'POST /api/simpledrop/aviso-stripe': receberAviso,
  'POST /api/simpledrop/ativar': ativar,
  'POST /api/simpledrop/desativar': desativar,
  'GET /api/simpledrop/baixar': baixarInstalador,
  'POST /api/visita': contarVisita
}

export default {
  async fetch(requisicao, ambiente) {
    const caminho = new URL(requisicao.url).pathname
    const rota = ROTAS[`${requisicao.method} ${caminho}`]
    if (!rota) return Response.json({ erro: 'nao-encontrado' }, { status: 404 })
    try {
      return await rota(requisicao, ambiente)
    } catch (erro) {
      console.error(erro)
      return Response.json({ erro: 'falha-interna' }, { status: 500 })
    }
  }
}
