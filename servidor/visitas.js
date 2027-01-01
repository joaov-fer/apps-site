const ACOES = ['entrar', 'ver', 'baixar', 'comprar']
const FORMATO_DA_PAGINA = /^\/[\w\-./]{0,80}$/
const FORMATO_DA_ORIGEM = /^[\w\-./]{1,80}$/
const ROBOS = /bot|crawl|spider|headless|lighthouse|preview/i
const DIA_NO_BRASIL = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' })

const SOMAR_VISITA = `
  INSERT INTO visitas (dia, acao, pagina, origem, pais, quantidade)
  VALUES (?1, ?2, ?3, ?4, ?5, 1)
  ON CONFLICT (dia, acao, pagina, origem, pais) DO UPDATE SET quantidade = quantidade + 1`

function veioDoProprioSite(requisicao) {
  const origem = requisicao.headers.get('Origin')
  const endereco = new URL(requisicao.url)
  return origem === endereco.origin
}

async function estaNoLimite(requisicao, ambiente) {
  const visitante = requisicao.headers.get('CF-Connecting-IP') ?? 'sem-endereco'
  const { success } = await ambiente.LIMITE_DE_VISITAS.limit({ key: visitante })
  return success
}

async function lerVisita(requisicao) {
  const corpo = await requisicao.json().catch(() => ({}))
  const acao = String(corpo?.acao ?? '')
  const pagina = String(corpo?.pagina ?? '')
  const origemInformada = String(corpo?.origem ?? '').toLowerCase()
  const origemConhecida = FORMATO_DA_ORIGEM.test(origemInformada)
  const ehValida = ACOES.includes(acao) && FORMATO_DA_PAGINA.test(pagina)
  const origem = origemConhecida ? origemInformada : 'outra'
  return ehValida ? { acao, pagina, origem } : null
}

export async function contarVisita(requisicao, ambiente) {
  const navegador = requisicao.headers.get('User-Agent') ?? ''
  const ehRobo = ROBOS.test(navegador)
  const ehAceita = veioDoProprioSite(requisicao) && !ehRobo
  const visita = ehAceita ? await lerVisita(requisicao) : null
  const deveContar = visita !== null && await estaNoLimite(requisicao, ambiente)
  if (deveContar) {
    const dia = DIA_NO_BRASIL.format(new Date())
    const pais = requisicao.cf?.country ?? 'XX'
    const valores = [dia, visita.acao, visita.pagina, visita.origem, pais]
    await ambiente.LICENCAS.prepare(SOMAR_VISITA).bind(...valores).run()
  }
  return new Response(null, { status: 204 })
}
