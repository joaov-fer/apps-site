const ENDERECO_PADRAO = 'https://api.stripe.com'
const TOLERANCIA_SEGUNDOS = 300
const codificador = new TextEncoder()

async function chamarStripe(ambiente, pedido) {
  const endereco = ambiente.STRIPE_ENDERECO ?? ENDERECO_PADRAO
  const corpo = pedido.campos ? new URLSearchParams(pedido.campos) : undefined
  const cabecalhos = { Authorization: `Bearer ${ambiente.STRIPE_CHAVE}` }
  const resposta = await fetch(`${endereco}/v1/${pedido.caminho}`, { method: pedido.metodo, headers: cabecalhos, body: corpo })
  const dados = await resposta.json()
  if (resposta.ok) return dados
  const motivo = dados.error?.message ?? resposta.status
  throw new Error(`Stripe recusou ${pedido.caminho}: ${motivo}`)
}

export function criarSessao(ambiente, campos) {
  return chamarStripe(ambiente, { metodo: 'POST', caminho: 'checkout/sessions', campos })
}

export function buscarSessao(ambiente, idSessao) {
  const idSeguro = encodeURIComponent(idSessao)
  return chamarStripe(ambiente, { metodo: 'GET', caminho: `checkout/sessions/${idSeguro}` })
}

function lerCabecalhoDeAssinatura(cabecalho) {
  const partes = cabecalho.split(',').map((parte) => parte.split('='))
  const instante = partes.find(([nome]) => nome === 't')?.[1]
  const assinaturas = partes.filter(([nome]) => nome === 'v1').map(([, valor]) => valor)
  return { instante, assinaturas }
}

function bytesDeHexadecimal(texto) {
  const pares = texto.match(/../g) ?? []
  const valores = pares.map((par) => Number.parseInt(par, 16))
  return new Uint8Array(valores)
}

export async function lerAvisoAssinado(ambiente, requisicao) {
  const corpo = await requisicao.text()
  const cabecalho = requisicao.headers.get('stripe-signature') ?? ''
  const { instante, assinaturas } = lerCabecalhoDeAssinatura(cabecalho)
  const agora = Date.now() / 1000
  const idade = Math.abs(agora - Number(instante))
  const estaNoPrazo = idade <= TOLERANCIA_SEGUNDOS
  if (!estaNoPrazo) return null
  const segredo = codificador.encode(ambiente.STRIPE_SEGREDO_AVISO)
  const chave = await crypto.subtle.importKey('raw', segredo, { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  const conteudo = codificador.encode(`${instante}.${corpo}`)
  for (const assinatura of assinaturas) {
    const bytes = bytesDeHexadecimal(assinatura)
    const confere = await crypto.subtle.verify('HMAC', chave, bytes, conteudo)
    if (confere) return JSON.parse(corpo)
  }
  return null
}
