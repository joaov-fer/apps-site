import { criarSessao, buscarSessao, lerAvisoAssinado } from './stripe.js'
import { buscarPorPedido, buscarPorSessao, emitirLicenca, revogarPorPagamento } from './licencas.js'

const PRODUTO = 'simpledrop'
const PRECOS = { brl: 4990, usd: 999 }
const IDIOMAS_DO_STRIPE = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', de: 'de' }
const AVISOS_DA_CHAVE = { pt: 'Sua chave está aqui', en: 'Your key is here', es: 'Tu clave está aquí', fr: 'Votre clé est ici', de: 'Dein Schlüssel ist hier' }
const PAGINAS_DE_VENDA = { pt: '/simpledrop/', en: '/en/simpledrop/', es: '/es/simpledrop/', fr: '/fr/simpledrop/', de: '/de/simpledrop/' }
const AVISOS_DE_PAGAMENTO = ['checkout.session.completed', 'checkout.session.async_payment_succeeded']

function responder(dados, status = 200) {
  const cabecalhos = { 'Cache-Control': 'no-store' }
  return Response.json(dados, { status, headers: cabecalhos })
}

function camposDaSessao({ origem, pedido, moeda, idioma }) {
  const pagina = `${origem}/simpledrop/obrigado`
  const paginaDeVenda = PAGINAS_DE_VENDA[idioma] ?? PAGINAS_DE_VENDA.pt
  const avisoDaChave = AVISOS_DA_CHAVE[idioma] ?? AVISOS_DA_CHAVE.en
  return {
    mode: 'payment',
    locale: IDIOMAS_DO_STRIPE[idioma] ?? 'auto',
    'line_items[0][quantity]': 1,
    'line_items[0][price_data][currency]': moeda,
    'line_items[0][price_data][unit_amount]': PRECOS[moeda],
    'line_items[0][price_data][product_data][name]': 'SimpleDrop',
    'metadata[produto]': PRODUTO,
    'metadata[pedido]': pedido,
    'payment_intent_data[description]': `SimpleDrop · ${avisoDaChave}: ${pagina}?pedido=${pedido}`,
    success_url: `${pagina}?compra={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origem}${paginaDeVenda}#preco`
  }
}

export async function abrirCompra(requisicao, ambiente) {
  const formulario = await requisicao.formData()
  const idioma = formulario.get('idioma')
  const pedido = crypto.randomUUID()
  const estaNoBrasil = requisicao.cf?.country === 'BR'
  const moeda = estaNoBrasil ? 'brl' : 'usd'
  const campos = camposDaSessao({ origem: ambiente.SITE, pedido, moeda, idioma })
  const sessao = await criarSessao(ambiente, campos)
  return Response.redirect(sessao.url, 303)
}

function compraPaga(sessao) {
  const ehDoProduto = sessao.metadata?.produto === PRODUTO
  const estaPaga = sessao.payment_status === 'paid'
  if (!ehDoProduto || !estaPaga) return null
  const email = sessao.customer_details?.email ?? null
  return { produto: PRODUTO, pedido: sessao.metadata.pedido, sessao: sessao.id, pagamento: sessao.payment_intent, email }
}

async function licencaDaSessao(ambiente, idSessao) {
  const existente = await buscarPorSessao(ambiente.LICENCAS, idSessao)
  if (existente) return existente
  const sessao = await buscarSessao(ambiente, idSessao)
  const compra = compraPaga(sessao)
  return compra ? emitirLicenca(ambiente.LICENCAS, compra) : null
}

export async function mostrarCompra(requisicao, ambiente) {
  const parametros = new URL(requisicao.url).searchParams
  const idSessao = parametros.get('compra')
  const pedido = parametros.get('pedido')
  if (!idSessao && !pedido) return responder({ erro: 'compra-nao-informada' }, 400)
  const licenca = idSessao ? await licencaDaSessao(ambiente, idSessao) : await buscarPorPedido(ambiente.LICENCAS, pedido)
  if (!licenca) return responder({ estado: 'pendente' })
  if (licenca.revogada_em) return responder({ estado: 'revogada' })
  return responder({ estado: 'paga', chave: licenca.chave })
}

export async function receberAviso(requisicao, ambiente) {
  const aviso = await lerAvisoAssinado(ambiente, requisicao)
  if (!aviso) return responder({ erro: 'assinatura-invalida' }, 400)
  const objeto = aviso.data.object
  const ehPagamento = AVISOS_DE_PAGAMENTO.includes(aviso.type)
  const compra = ehPagamento ? compraPaga(objeto) : null
  const ehReembolsoTotal = aviso.type === 'charge.refunded' && objeto.refunded === true
  const ehContestacao = aviso.type === 'charge.dispute.created'
  if (compra) await emitirLicenca(ambiente.LICENCAS, compra)
  if (ehReembolsoTotal || ehContestacao) await revogarPorPagamento(ambiente.LICENCAS, objeto.payment_intent)
  return responder({ recebido: true })
}
