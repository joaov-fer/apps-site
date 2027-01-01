import { buscarPorChave, liberarComputador, ocuparComputador } from './licencas.js'
import { assinarComprovante } from './comprovante.js'

const FORMATO_DO_DISPOSITIVO = /^[a-f0-9]{64}$/

async function lerPedidoDeAtivacao(requisicao) {
  const corpo = await requisicao.json().catch(() => ({}))
  const chave = String(corpo?.chave ?? '').trim().toUpperCase()
  const dispositivo = String(corpo?.dispositivo ?? '')
  const ehValido = chave.length > 0 && FORMATO_DO_DISPOSITIVO.test(dispositivo)
  return ehValido ? { chave, dispositivo } : null
}

export async function ativar(requisicao, ambiente) {
  const ativacao = await lerPedidoDeAtivacao(requisicao)
  if (!ativacao) return Response.json({ erro: 'pedido-invalido' }, { status: 400 })
  const licenca = await buscarPorChave(ambiente.LICENCAS, ativacao.chave)
  if (!licenca) return Response.json({ erro: 'chave-invalida' }, { status: 404 })
  if (licenca.revogada_em) return Response.json({ erro: 'chave-revogada' }, { status: 403 })
  const temVaga = await ocuparComputador(ambiente.LICENCAS, ativacao)
  if (!temVaga) return Response.json({ erro: 'limite-de-computadores' }, { status: 409 })
  const dados = { produto: licenca.produto, dispositivo: ativacao.dispositivo, emitidoEm: Date.now() }
  const comprovante = await assinarComprovante(ambiente.LICENCA_CHAVE_PRIVADA, dados)
  return Response.json({ comprovante })
}

export async function desativar(requisicao, ambiente) {
  const ativacao = await lerPedidoDeAtivacao(requisicao)
  if (!ativacao) return Response.json({ erro: 'pedido-invalido' }, { status: 400 })
  await liberarComputador(ambiente.LICENCAS, ativacao)
  return Response.json({ liberado: true })
}
