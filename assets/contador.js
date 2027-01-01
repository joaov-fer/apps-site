const ACOES_DOS_BOTOES = { '[data-baixar]': 'baixar', '[data-comprar]': 'comprar' }

function semWww(endereco) {
  return endereco.replace(/^www\./, '')
}

function paginaAnterior() {
  if (!document.referrer) return null
  const anterior = new URL(document.referrer)
  const site = semWww(anterior.host)
  const siteAtual = semWww(location.host)
  return { site, caminho: anterior.pathname, campanha: anterior.searchParams.get('utm_source'), ehDaqui: site === siteAtual }
}

function origemDaVisita(anterior) {
  const campanha = new URLSearchParams(location.search).get('utm_source')
  if (campanha) return campanha
  if (!anterior) return 'direto'
  if (!anterior.ehDaqui) return anterior.site
  return anterior.campanha ?? anterior.caminho
}

function avisar(acao) {
  const aviso = { acao, pagina: location.pathname, origem }
  const texto = JSON.stringify(aviso)
  navigator.sendBeacon('/api/visita', texto)
}

function contarAbertura() {
  const [navegacao] = performance.getEntriesByType('navigation')
  const ehPaginaNova = navegacao?.type === 'navigate'
  const acao = anterior?.ehDaqui ? 'ver' : 'entrar'
  if (ehPaginaNova) avisar(acao)
}

const anterior = paginaAnterior()
const origem = origemDaVisita(anterior)
contarAbertura()
for (const [seletor, acao] of Object.entries(ACOES_DOS_BOTOES)) {
  for (const botao of document.querySelectorAll(seletor)) botao.addEventListener('click', () => avisar(acao))
}
