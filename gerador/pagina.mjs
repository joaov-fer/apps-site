import { ENDERECO_DO_SITE, EMPRESA } from './site.mjs'

function enderecoCompleto(caminho) {
  return `${ENDERECO_DO_SITE}${caminho}`
}

function comoTextoDeAtributo(texto) {
  return texto.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
}

function ligacoesDeIdioma(traducoes) {
  const ligacoes = traducoes.map(({ html, endereco }) => `  <link rel="alternate" hreflang="${html}" href="${enderecoCompleto(endereco)}">`)
  const emIngles = traducoes.find(({ html }) => html === 'en')
  const reserva = `  <link rel="alternate" hreflang="x-default" href="${enderecoCompleto(emIngles.endereco)}">`
  return [...ligacoes, reserva].join('\n')
}

function dadosDaTrilha({ textos, pagina }) {
  const inicio = { '@type': 'ListItem', position: 1, name: 'SimpleDrop', item: enderecoCompleto('/simpledrop/') }
  const indice = { '@type': 'ListItem', position: 2, name: textos.interface.artigos, item: enderecoCompleto(textos.base) }
  const atual = { '@type': 'ListItem', position: 3, name: pagina.h1, item: enderecoCompleto(pagina.endereco) }
  const itens = pagina.ehIndice ? [inicio, indice] : [inicio, indice, atual]
  return { '@type': 'BreadcrumbList', itemListElement: itens }
}

function dadosDoConteudo({ textos, pagina, data }) {
  const empresa = { '@type': 'Organization', name: EMPRESA, url: enderecoCompleto('/') }
  const comuns = { description: pagina.descricao, inLanguage: textos.html, url: enderecoCompleto(pagina.endereco), publisher: empresa }
  if (pagina.ehIndice) return { '@type': 'CollectionPage', name: pagina.h1, ...comuns }
  return { '@type': 'Article', headline: pagina.h1, ...comuns, image: enderecoCompleto(pagina.imagem), datePublished: data, dateModified: data, author: empresa, mainEntityOfPage: enderecoCompleto(pagina.endereco) }
}

function cabeca({ textos, pagina, data }) {
  const dados = { '@context': 'https://schema.org', '@graph': [dadosDoConteudo({ textos, pagina, data }), dadosDaTrilha({ textos, pagina })] }
  const dadosEmTexto = JSON.stringify(dados, null, 2).replaceAll('<', '\\u003c')
  const titulo = comoTextoDeAtributo(pagina.titulo)
  const descricao = comoTextoDeAtributo(pagina.descricao)
  const tipo = pagina.ehIndice ? 'website' : 'article'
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
  <link rel="stylesheet" href="/simpledrop/artigo.css">
  <script type="application/ld+json">
${dadosEmTexto}
  </script>
</head>`
}

function seletorDeIdioma({ textos, pagina }) {
  const ligacoes = pagina.traducoes.map(({ codigo, html, nome, endereco }) => {
    const atual = codigo === textos.codigo ? ' aria-current="page"' : ''
    return `<li><a href="${endereco}" hreflang="${html}" lang="${html}"${atual}>${nome}</a></li>`
  })
  const rotulo = `${textos.interface.idiomas}: ${textos.nome}`
  return `<details class="idioma-menu">
      <summary aria-label="${rotulo}">${textos.nome}</summary>
      <ul>${ligacoes.join('')}</ul>
    </details>`
}

function barra({ textos, pagina }) {
  const { artigos, baixarCurto } = textos.interface
  return `  <div class="barra">
    <a class="marca" href="/simpledrop/"><img src="/assets/simpledrop-icon-small.png" alt="">SimpleDrop</a>
    <div class="barra-links"><a href="${textos.base}">${artigos}</a></div>
    ${seletorDeIdioma({ textos, pagina })}
    <a class="botao pequeno" href="/api/simpledrop/baixar?sistema=mac" rel="nofollow" data-baixar>${baixarCurto}</a>
  </div>`
}

function topoDoArtigo({ textos, pagina, data }) {
  const { trilha, artigos, assinatura, conferido } = textos.interface
  return `      <header class="artigo-topo">
        <nav class="trilha" aria-label="${trilha}"><a href="/simpledrop/">SimpleDrop</a><a href="${textos.base}">${artigos}</a></nav>
        <h1>${pagina.h1}</h1>
        <p class="chamada">${pagina.chamada}</p>
        <p class="assinatura">${assinatura}. ${conferido} <time datetime="${data}">${textos.dataEscrita}</time>.</p>
      </header>`
}

function cartaoDoArtigo({ artigo, nivel }) {
  return `<a class="cartao-artigo cartao-${artigo.chave}" href="${artigo.endereco}"><${nivel}>${artigo.h1}</${nivel}><p>${artigo.resumo}</p></a>`
}

function conviteFinal(textos) {
  const { final, finalTexto, conhecer, baixar } = textos.interface
  return `    <section class="final">
      <h2>${final}</h2>
      <p class="chamada">${finalTexto}</p>
      <div class="botoes">
        <a class="botao" href="/simpledrop/">${conhecer}</a>
        <a class="botao contorno" href="/api/simpledrop/baixar?sistema=mac" rel="nofollow" data-baixar>${baixar}</a>
      </div>
    </section>`
}

function rodape(textos) {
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

function conteudoDoArtigo({ textos, pagina, data }) {
  const outros = textos.artigos.filter((artigo) => artigo.chave !== pagina.chave)
  const cartoes = outros.map((artigo) => cartaoDoArtigo({ artigo, nivel: 'h3' }))
  return `    <article>
${topoDoArtigo({ textos, pagina, data })}
      <div class="artigo-corpo">
${pagina.corpo.trim()}
<p class="conferencia">${pagina.conferencia}</p>
      </div>
    </article>
    <section class="artigo-outros">
      <h2>${textos.interface.outros}</h2>
      <div class="cartoes">
${cartoes.join('\n')}
      </div>
    </section>`
}

function conteudoDoIndice({ textos, pagina }) {
  const cartoes = textos.artigos.map((artigo) => cartaoDoArtigo({ artigo, nivel: 'h2' }))
  return `    <header class="artigo-topo">
      <nav class="trilha" aria-label="${textos.interface.trilha}"><a href="/simpledrop/">SimpleDrop</a></nav>
      <h1>${pagina.h1}</h1>
      <p class="chamada">${pagina.chamada}</p>
    </header>
    <section class="artigo-outros">
      <div class="cartoes">
${cartoes.join('\n')}
      </div>
    </section>`
}

export function montarPagina({ textos, pagina, data }) {
  const conteudo = pagina.ehIndice ? conteudoDoIndice({ textos, pagina }) : conteudoDoArtigo({ textos, pagina, data })
  return `<!doctype html>
<html lang="${textos.html}">
${cabeca({ textos, pagina, data })}
<body class="pagina-artigo">
  <a class="pular" href="#conteudo">${textos.interface.pular}</a>
${barra({ textos, pagina })}

  <main id="conteudo">
${conteudo}
${conviteFinal(textos)}
  </main>

${rodape(textos)}

  <script src="/simpledrop/artigo.js" type="module"></script>
  <script src="/assets/contador.js" type="module"></script>
</body>
</html>
`
}
