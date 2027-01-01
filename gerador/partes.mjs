import { ENDERECO_DO_SITE } from './site.mjs'

export function enderecoCompleto(caminho) {
  return `${ENDERECO_DO_SITE}${caminho}`
}

function comoTextoDeAtributo(texto) {
  return texto.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
}

function ligacoesDeIdioma(traducoes) {
  const ligacoes = traducoes.map(({ html, endereco }) => `  <link rel="alternate" hreflang="${html}" href="${ENDERECO_DO_SITE}${endereco}">`)
  const emIngles = traducoes.find(({ html }) => html === 'en')
  const reserva = `  <link rel="alternate" hreflang="x-default" href="${ENDERECO_DO_SITE}${emIngles.endereco}">`
  return [...ligacoes, reserva].join('\n')
}

export function montarCabeca({ textos, pagina, dados, tipo, estilo }) {
  const dadosEmTexto = JSON.stringify({ '@context': 'https://schema.org', ...dados }, null, 2)
  const dadosSemMarcacao = dadosEmTexto.replaceAll('<', '\\u003c')
  const titulo = comoTextoDeAtributo(pagina.titulo)
  const descricao = comoTextoDeAtributo(pagina.descricao)
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${titulo}</title>
  <meta name="description" content="${descricao}">
  <link rel="canonical" href="${enderecoCompleto(pagina.endereco)}">
${ligacoesDeIdioma(pagina.traducoes)}
  <meta property="og:type" content="${tipo}">
  <meta property="og:site_name" content="SimpleDrop">
  <meta property="og:locale" content="${textos.regiao}">
  <meta property="og:url" content="${enderecoCompleto(pagina.endereco)}">
  <meta property="og:title" content="${titulo}">
  <meta property="og:description" content="${descricao}">
  <meta property="og:image" content="${enderecoCompleto(pagina.imagem)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#ffc531">
  <link rel="icon" href="/assets/simpledrop-icon-small.png">
  <link rel="apple-touch-icon" href="/assets/simpledrop-icon.png">
  <link rel="stylesheet" href="/simpledrop/product.css">
  <link rel="stylesheet" href="/simpledrop/${estilo}">
  <script type="application/ld+json">
${dadosSemMarcacao}
  </script>
</head>`
}

export function montarSeletorDeIdioma({ textos, traducoes }) {
  const ligacoes = traducoes.map(({ codigo, html, nome, endereco }) => {
    const atual = codigo === textos.codigo ? ' aria-current="page"' : ''
    return `<li><a href="${endereco}" hreflang="${html}" lang="${html}" data-idioma="${codigo}"${atual}>${nome}</a></li>`
  })
  const rotulo = `${textos.interface.idiomas}: ${textos.nome}`
  const sigla = textos.codigo.toUpperCase()
  return `<details class="idioma-menu">
      <summary aria-label="${rotulo}"><span class="idioma-nome">${textos.nome}</span><span class="idioma-sigla">${sigla}</span></summary>
      <ul>${ligacoes.join('')}</ul>
    </details>`
}

export function montarRodape(textos) {
  const { suporte, privacidade, apps, artigos } = textos.interface
  return `  <footer class="rodape">
    <a href="/"><img src="/assets/brand/adomn-software-claro.svg" alt="ADOMN SOFTWARE"></a>
    <p>ADOMN SOFTWARE LTDA · CNPJ 70.740.981/0001-99</p>
    <nav>
      <a href="mailto:suporte@adomn.pro">suporte@adomn.pro</a>
      <a href="${textos.base}">${artigos}</a>
      <a href="/simpledrop/suporte.html">${suporte}</a>
      <a href="/simpledrop/privacidade.html">${privacidade}</a>
      <a href="/">${apps}</a>
    </nav>
  </footer>`
}
