import { enderecoCompleto, montarCabeca, montarRodape, montarSeletorDeIdioma } from './partes.mjs'
import { EMPRESA } from './site.mjs'

const ATALHO_COM_VARIAS_TECLAS = /<kbd>[^<]*<\/kbd>(?: <kbd>[^<]*<\/kbd>)+/g

function dadosDaTrilha({ textos, pagina }) {
  const inicio = { '@type': 'ListItem', position: 1, name: 'SimpleDrop', item: enderecoCompleto(textos.paginaDoApp) }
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

function barra({ textos, pagina }) {
  const { artigos, baixarCurto } = textos.interface
  return `  <div class="barra">
    <a class="marca" href="${textos.paginaDoApp}"><img src="/assets/simpledrop-icon-small.png" alt="">SimpleDrop</a>
    <div class="barra-links"><a href="${textos.base}">${artigos}</a></div>
    ${montarSeletorDeIdioma({ textos, traducoes: pagina.traducoes })}
    <a class="botao pequeno" href="/api/simpledrop/baixar?sistema=mac" rel="nofollow" data-baixar>${baixarCurto}</a>
  </div>`
}

function topoDoArtigo({ textos, pagina, data }) {
  const { trilha, artigos, assinatura, conferido } = textos.interface
  return `      <header class="artigo-topo">
        <nav class="trilha" aria-label="${trilha}"><a href="${textos.paginaDoApp}">SimpleDrop</a><a href="${textos.base}">${artigos}</a></nav>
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
        <a class="botao" href="${textos.paginaDoApp}">${conhecer}</a>
        <a class="botao contorno" href="/api/simpledrop/baixar?sistema=mac" rel="nofollow" data-baixar>${baixar}</a>
      </div>
    </section>`
}

function conteudoDoArtigo({ textos, pagina, data }) {
  const corpoComTeclasJuntas = pagina.corpo.trim().replace(ATALHO_COM_VARIAS_TECLAS, '<span class="atalho-inteiro">$&</span>')
  const outros = textos.artigos.filter((artigo) => artigo.chave !== pagina.chave)
  const cartoes = outros.map((artigo) => cartaoDoArtigo({ artigo, nivel: 'h3' }))
  return `    <article>
${topoDoArtigo({ textos, pagina, data })}
      <div class="artigo-corpo">
${corpoComTeclasJuntas}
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
      <nav class="trilha" aria-label="${textos.interface.trilha}"><a href="${textos.paginaDoApp}">SimpleDrop</a></nav>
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
  const tipo = pagina.ehIndice ? 'website' : 'article'
  const dados = { '@graph': [dadosDoConteudo({ textos, pagina, data }), dadosDaTrilha({ textos, pagina })] }
  return `<!doctype html>
<html lang="${textos.html}">
${montarCabeca({ textos, pagina, dados, tipo, estilo: 'artigo.css' })}
<body class="pagina-artigo">
  <a class="pular" href="#conteudo">${textos.interface.pular}</a>
${barra({ textos, pagina })}

  <main id="conteudo">
${conteudo}
${conviteFinal(textos)}
  </main>

${montarRodape(textos)}

  <script src="/simpledrop/idioma.js" type="module"></script>
  <script src="/assets/contador.js" type="module"></script>
</body>
</html>
`
}
