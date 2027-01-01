const IDIOMAS_DO_SITE = window.IDIOMAS_DA_PAGINA ?? ['pt', 'en', 'es']
const IDIOMA_RESERVA = 'en'
const CHAVE_IDIOMA = 'adomn-idioma'
const NOMES_IDIOMA = { pt: 'PT', en: 'EN', es: 'ES', fr: 'FR', de: 'DE' }
const LANG_HTML = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', de: 'de' }
const PAGINAS_DO_SIMPLEDROP = { pt: '/simpledrop/', en: '/en/simpledrop/', es: '/es/simpledrop/', fr: '/fr/simpledrop/', de: '/de/simpledrop/' }

const TEXTOS_COMUNS = {
  en: {
    'Apps': 'Apps',
    'Suporte': 'Support',
    'Privacidade': 'Privacy',
    'Termos': 'Terms',
    'Termos de uso': 'Terms of use',
    'Política de privacidade': 'Privacy policy',
    'Outros apps': 'Other apps',
    'Todos os apps': 'All apps',
    'Suporte e privacidade': 'Support and privacy',
    'Saiba mais': 'Learn more',
    'Comprar': 'Buy',
    'Planos': 'Plans',
    'Dúvidas': 'FAQ',
    'Recursos': 'Features',
    'Conheça o SimpleDrop': 'Meet SimpleDrop',
    'Booksia · Suporte': 'Booksia · Support',
    'Booksia · Política de privacidade': 'Booksia · Privacy policy',
    'Booksia · Termos de uso': 'Booksia · Terms of use',
    'Booksia · Excluir conta': 'Booksia · Delete account',
    'SimpleDrop · Suporte': 'SimpleDrop · Support',
    'SimpleDrop · Privacidade': 'SimpleDrop · Privacy',
    'ADOMN SOFTWARE · Suporte': 'ADOMN SOFTWARE · Support'
  },
  es: {
    'Apps': 'Apps',
    'Suporte': 'Soporte',
    'Privacidade': 'Privacidad',
    'Termos': 'Términos',
    'Termos de uso': 'Términos de uso',
    'Política de privacidade': 'Política de privacidad',
    'Outros apps': 'Otras apps',
    'Todos os apps': 'Todas las apps',
    'Suporte e privacidade': 'Soporte y privacidad',
    'Saiba mais': 'Más información',
    'Comprar': 'Comprar',
    'Planos': 'Planes',
    'Dúvidas': 'Preguntas',
    'Recursos': 'Funciones',
    'Conheça o SimpleDrop': 'Conoce SimpleDrop',
    'Booksia · Suporte': 'Booksia · Soporte',
    'Booksia · Política de privacidade': 'Booksia · Política de privacidad',
    'Booksia · Termos de uso': 'Booksia · Términos de uso',
    'Booksia · Excluir conta': 'Booksia · Eliminar cuenta',
    'SimpleDrop · Suporte': 'SimpleDrop · Soporte',
    'SimpleDrop · Privacidade': 'SimpleDrop · Privacidad',
    'ADOMN SOFTWARE · Suporte': 'ADOMN SOFTWARE · Soporte'
  }
}

const originais = []

function normalizar(texto) {
  return texto.replace(/\s+/g, ' ').trim()
}

function idiomaPreferido() {
  const salvo = localStorage.getItem(CHAVE_IDIOMA)
  if (IDIOMAS_DO_SITE.includes(salvo)) return salvo
  const preferidos = navigator.languages ?? [navigator.language]
  const bases = preferidos.map((codigo) => codigo.slice(0, 2).toLowerCase())
  const encontrado = bases.find((base) => IDIOMAS_DO_SITE.includes(base))
  return encontrado ?? IDIOMA_RESERVA
}

function guardarOriginal(alvo, propriedade) {
  const jaGuardado = originais.some((item) => item.alvo === alvo && item.propriedade === propriedade)
  if (jaGuardado) return
  originais.push({ alvo, propriedade, valor: alvo[propriedade] })
}

function trocar(alvo, propriedade, valor) {
  guardarOriginal(alvo, propriedade)
  alvo[propriedade] = valor
}

function traduzirNos(raiz, dicionario) {
  for (const filho of [...raiz.childNodes]) {
    if (filho.nodeType === Node.TEXT_NODE) {
      const texto = normalizar(filho.nodeValue)
      const traducao = dicionario[texto]
      if (texto && traducao !== undefined) trocar(filho, 'nodeValue', filho.nodeValue.replace(filho.nodeValue.trim(), traducao))
      continue
    }
    if (filho.nodeType !== Node.ELEMENT_NODE || filho.matches('script, style, svg, [data-idiomas]')) continue
    const chave = normalizar(filho.innerHTML)
    const temMarcacao = chave.includes('<')
    const traducao = dicionario[chave]
    if (temMarcacao && traducao !== undefined) {
      trocar(filho, 'innerHTML', traducao)
      continue
    }
    traduzirNos(filho, dicionario)
  }
}

function traduzirAtributos(dicionario) {
  const imagens = dicionario['@imagens'] ?? {}
  for (const imagem of document.querySelectorAll('img')) {
    const alt = imagem.getAttribute('alt')
    const altTraduzido = alt ? dicionario[normalizar(alt)] : undefined
    if (altTraduzido !== undefined) trocar(imagem, 'alt', altTraduzido)
    const origem = imagem.dataset.origem ?? imagem.getAttribute('src')
    const origemTraduzida = imagens[origem]
    if (!origemTraduzida) continue
    imagem.dataset.origem = origem
    trocar(imagem, 'src', origemTraduzida)
  }
  const descricao = document.querySelector('meta[name="description"]')
  const descricaoTraduzida = descricao ? dicionario[normalizar(descricao.content)] : undefined
  if (descricaoTraduzida !== undefined) trocar(descricao, 'content', descricaoTraduzida)
  const tituloTraduzido = dicionario[normalizar(document.title)]
  if (tituloTraduzido !== undefined) trocar(document, 'title', tituloTraduzido)
}

function apontarParaPaginaDoIdioma(idioma) {
  for (const ligacao of document.querySelectorAll('a[href]')) {
    const ehPaginaDoApp = ligacao.host === location.host && ligacao.pathname === PAGINAS_DO_SIMPLEDROP.pt
    if (ehPaginaDoApp) trocar(ligacao, 'pathname', PAGINAS_DO_SIMPLEDROP[idioma])
  }
}

function mostrarSecaoDoIdioma(idioma) {
  const secoes = [...document.querySelectorAll('main > section[lang]')]
  if (secoes.length < 2) return
  const idiomaDaSecao = (secao) => secao.getAttribute('lang').slice(0, 2)
  const temIdioma = secoes.some((secao) => idiomaDaSecao(secao) === idioma)
  const escolhido = temIdioma ? idioma : IDIOMA_RESERVA
  for (const secao of secoes) secao.hidden = idiomaDaSecao(secao) !== escolhido
  for (const atalho of document.querySelectorAll('header nav a[href^="#"]')) atalho.hidden = true
}

function restaurarOriginais() {
  for (const { alvo, propriedade, valor } of originais) alvo[propriedade] = valor
}

function desenharSeletor(idioma) {
  for (const seletor of document.querySelectorAll('[data-idiomas]')) {
    const botoes = IDIOMAS_DO_SITE.map((codigo) => {
      const atual = codigo === idioma ? ' aria-current="true"' : ''
      return `<button type="button" data-idioma="${codigo}"${atual}>${NOMES_IDIOMA[codigo]}</button>`
    })
    seletor.innerHTML = botoes.join('')
  }
}

function aplicarIdioma(idioma) {
  restaurarOriginais()
  document.documentElement.lang = LANG_HTML[idioma]
  const textosDaPagina = window.TEXTOS_DA_PAGINA?.[idioma] ?? {}
  const dicionario = { ...TEXTOS_COMUNS[idioma], ...textosDaPagina }
  if (idioma !== 'pt') {
    traduzirNos(document.body, dicionario)
    traduzirAtributos(dicionario)
  }
  apontarParaPaginaDoIdioma(idioma)
  mostrarSecaoDoIdioma(idioma)
  desenharSeletor(idioma)
  document.dispatchEvent(new CustomEvent('idioma', { detail: idioma }))
}

function escolherIdioma(evento) {
  const botao = evento.target.closest('[data-idioma]')
  if (!botao) return
  const idioma = botao.dataset.idioma
  localStorage.setItem(CHAVE_IDIOMA, idioma)
  aplicarIdioma(idioma)
}

document.addEventListener('click', escolherIdioma)
aplicarIdioma(idiomaPreferido())
