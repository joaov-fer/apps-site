import { enderecoCompleto, montarCabeca, montarRodape, montarSeletorDeIdioma } from './partes.mjs'
import { EMPRESA } from './site.mjs'

const CORES_DOS_RECURSOS = { acoes: 'amarelo', pastas: 'azul', busca: 'verde', espacos: 'rosa' }

function dadosDoProduto({ textos, produto }) {
  const empresa = { '@type': 'Organization', name: EMPRESA, url: enderecoCompleto('/') }
  const oferta = { '@type': 'Offer', price: produto.oferta.valor, priceCurrency: produto.oferta.moeda, url: enderecoCompleto(`${produto.endereco}#preco`) }
  return {
    '@type': 'SoftwareApplication',
    name: 'SimpleDrop',
    description: produto.descricao,
    url: enderecoCompleto(produto.endereco),
    image: enderecoCompleto(produto.imagem),
    inLanguage: textos.html,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'macOS 12',
    offers: oferta,
    publisher: empresa
  }
}

function barra({ textos, produto }) {
  const { video, atalho, preco, duvidas, comprar } = produto.menu
  return `  <nav class="barra">
    <a class="marca" href="#conteudo"><img src="/assets/simpledrop-icon-small.png" alt="">SimpleDrop</a>
    <div class="barra-links">
      <a href="#video">${video}</a>
      <a href="#atalho">${atalho}</a>
      <a href="#preco">${preco}</a>
      <a href="#duvidas">${duvidas}</a>
    </div>
    ${montarSeletorDeIdioma({ textos, traducoes: produto.traducoes })}
    <button class="botao pequeno" type="button" data-comprar>${comprar}</button>
  </nav>`
}

function abertura({ h1, chamada, baixar, comprar, requisitos, dicaMouse, dicaToque }) {
  return `    <header class="abertura">
      <div class="abertura-texto">
        <h1>${h1}</h1>
        <p class="chamada">${chamada}</p>
        <div class="botoes">
          <button class="botao" type="button" data-baixar>${baixar}</button>
          <button class="botao contorno" type="button" data-comprar>${comprar}</button>
        </div>
        <p class="miudo">${requisitos}</p>
      </div>
      <div class="mesa" data-mesa>
        <button class="coisa mesa-video" type="button" data-coisa="demo"></button>
        <button class="coisa mesa-contrato" type="button" data-coisa="contrato"></button>
        <button class="coisa mesa-praia" type="button" data-coisa="praia"></button>
        <button class="coisa mesa-texto" type="button" data-coisa="recado"></button>
      </div>
      <p class="dica" id="dica">
        <span class="so-mouse">${dicaMouse}</span>
        <span class="so-toque">${dicaToque}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>
      </p>
    </header>`
}

function filme({ titulo }) {
  return `    <section id="video" class="filme">
      <h2>${titulo}</h2>
      <video data-filme muted loop playsinline controls preload="metadata"></video>
    </section>`
}

function atalho({ titulo, chamada, tecla, conviteMouse, conviteToque, novaMensagem, para, nota }) {
  return `    <section id="atalho" class="atalho">
      <h2>${titulo}</h2>
      <p class="chamada">${chamada}</p>
      <button id="teclas" class="teclas" type="button">
        <kbd>${tecla}</kbd><kbd>?</kbd>
      </button>
      <p class="convite">
        <span class="so-mouse">${conviteMouse}</span>
        <span class="so-toque">${conviteToque}</span>
      </p>
      <div class="mensagem" data-recebe>
        <div class="mensagem-titulo"><i></i><i></i><i></i><span>${novaMensagem}</span></div>
        <p class="mensagem-campo"><span>${para}</span> alex@example.com</p>
        <textarea id="mensagem-texto" rows="4" spellcheck="false"></textarea>
        <ul id="mensagem-anexos" class="mensagem-anexos"></ul>
        <button id="colar" class="colar" type="button" hidden></button>
      </div>
      <p class="nota">${nota}</p>
    </section>`
}

function cabeDeTudo({ titulo, chamadaMouse, chamadaToque, foto, texto, link, arquivo, varios, copiado, copiadoNota }) {
  return `    <section class="cabe">
      <h2>${titulo}</h2>
      <p class="chamada">
        <span class="so-mouse">${chamadaMouse}</span>
        <span class="so-toque">${chamadaToque}</span>
      </p>
      <div class="cabe-grade">
        <figure>
          <div class="site-falso">
            <div class="site-falso-topo"><i></i><i></i><i></i></div>
            <button class="coisa" type="button" data-coisa="por-do-sol"></button>
            <div class="site-falso-linhas"><b></b><b></b></div>
          </div>
          <figcaption>${foto}</figcaption>
        </figure>
        <figure>
          <button class="coisa" type="button" data-coisa="endereco"></button>
          <figcaption>${texto}</figcaption>
        </figure>
        <figure>
          <button class="coisa" type="button" data-coisa="link"></button>
          <figcaption>${link}</figcaption>
        </figure>
        <figure>
          <button class="coisa" type="button" data-coisa="orcamento"></button>
          <figcaption>${arquivo}</figcaption>
        </figure>
        <figure>
          <button class="coisa coisa-pilha" type="button" data-coisa="fotos"></button>
          <figcaption>${varios}</figcaption>
        </figure>
        <figure>
          <button class="coisa coisa-copia" type="button" data-coisa="copiado"></button>
          <figcaption>${copiado}<small>${copiadoNota}</small></figcaption>
        </figure>
      </div>
    </section>`
}

function cartaoDoRecurso({ nome, titulo, texto, alt, codigo }) {
  const cor = CORES_DOS_RECURSOS[nome]
  return `      <article class="cartao cartao-${cor}">
        <div>
          <h2>${titulo}</h2>
          <p>${texto}</p>
        </div>
        <img src="/simpledrop/media/${codigo}-${nome}.webp" width="1520" height="1280" loading="lazy" alt="${alt}">
      </article>`
}

function recursos({ textos, produto }) {
  const cartoes = produto.recursos.map((recurso) => cartaoDoRecurso({ ...recurso, codigo: textos.codigo }))
  return `    <section class="recursos" aria-label="${produto.rotuloDosRecursos}">
${cartoes.join('\n')}
    </section>`
}

function privacidade({ titulo, chamada, politica }) {
  return `    <section id="privacidade" class="privacidade">
      <h2>${titulo}</h2>
      <p class="chamada">${chamada}</p>
      <a class="seta" href="/simpledrop/privacidade.html">${politica}</a>
    </section>`
}

function preco({ titulo, valor, outroPreco, inclui, comprar, baixar }) {
  const itens = inclui.map((item) => `          <li>${item}</li>`)
  return `    <section id="preco" class="preco">
      <div>
        <h2>${titulo}</h2>
        <p class="valor">${valor}</p>
        <p class="chamada">${outroPreco}</p>
      </div>
      <div>
        <ul class="inclui">
${itens.join('\n')}
        </ul>
        <div class="botoes">
          <button class="botao" type="button" data-comprar>${comprar}</button>
          <button class="botao contorno" type="button" data-baixar>${baixar}</button>
        </div>
      </div>
    </section>`
}

function duvidas({ titulo, perguntas }) {
  const itens = perguntas.map(([pergunta, resposta]) => `        <details>
          <summary>${pergunta}</summary>
          <p>${resposta}</p>
        </details>`)
  return `    <section id="duvidas" class="duvidas">
      <h2>${titulo}</h2>
      <div>
${itens.join('\n')}
      </div>
    </section>`
}

function final({ baixar, comprar }) {
  return `    <section class="final">
      <div id="final-coisas" class="final-coisas" aria-hidden="true"></div>
      <h2 id="final-titulo"></h2>
      <div class="botoes">
        <button class="botao" type="button" data-baixar>${baixar}</button>
        <button class="botao contorno" type="button" data-comprar>${comprar}</button>
      </div>
    </section>`
}

function bandeja({ solte, geral, vazia, limpar, arrastarTudo, nada, escolher, copiar, fechar }) {
  return `  <aside id="bolso" class="bolso">
    <button id="bolso-alca" class="bolso-alca" type="button" aria-expanded="false" aria-controls="bolso-painel"></button>
    <p class="bolso-solte" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-bandeja"/></svg><span>${solte}</span></p>
    <div id="bolso-painel" class="bolso-painel" inert>
      <p class="bolso-topo"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bandeja"/></svg>SimpleDrop</p>
      <p class="bolso-aba"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-casa"/></svg><span>${geral}</span></p>
      <ul id="bolso-lista" class="linhas"></ul>
      <p id="bolso-vazio" class="bolso-vazio">${vazia}</p>
      <div class="bolso-pe">
        <button id="bolso-limpar" type="button">${limpar}</button>
        <span id="bolso-tudo" class="bolso-tudo"><span>${arrastarTudo}</span> <b id="bolso-contagem">0</b></span>
      </div>
    </div>
  </aside>

  <dialog id="central" class="central">
    <p class="bolso-topo"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bandeja"/></svg>SimpleDrop</p>
    <label class="central-busca"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-lupa"/></svg><input id="central-campo" type="text" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="central-lista"></label>
    <ul id="central-lista" class="linhas" role="listbox"></ul>
    <p id="central-nada" class="bolso-vazio" hidden>${nada}</p>
    <p class="central-pe"><span><kbd>↑</kbd><kbd>↓</kbd> <span>${escolher}</span></span><span><kbd>↵</kbd> <span>${copiar}</span></span><span><kbd>esc</kbd> <span>${fechar}</span></span></p>
  </dialog>`
}

function convitesDeIdioma({ textos, produto }) {
  const outras = produto.traducoes.filter(({ codigo }) => codigo !== textos.codigo)
  const convites = outras.map(({ codigo, html, endereco, convite, fecharConvite }) => `  <p class="convite-de-idioma" data-convite="${codigo}" lang="${html}" hidden><a href="${endereco}" hreflang="${html}" data-idioma="${codigo}">${convite}</a><button type="button" aria-label="${fecharConvite}">×</button></p>`)
  return convites.join('\n')
}

const DESENHOS = `  <svg id="cursor" class="cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8.2-6.2 1.3L10 19z"/></svg>
  <p id="aviso" class="aviso" role="status"></p>

  <svg hidden>
    <symbol id="i-bandeja" viewBox="0 0 24 24"><path d="M12 4v10"/><path d="m7.5 9.5 4.5 4.5 4.5-4.5"/><path d="M4 15v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2"/></symbol>
    <symbol id="i-casa" viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V18a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9.5"/></symbol>
    <symbol id="i-lupa" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></symbol>
    <symbol id="i-texto" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></symbol>
    <symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></symbol>
  </svg>`

export function montarProduto({ textos, produto }) {
  const dados = dadosDoProduto({ textos, produto })
  const secoes = [
    abertura(produto.abertura),
    filme(produto.filme),
    atalho(produto.atalho),
    cabeDeTudo(produto.cabe),
    recursos({ textos, produto }),
    privacidade(produto.privacidade),
    preco(produto.preco),
    duvidas(produto.duvidas),
    final(produto.abertura)
  ]
  return `<!doctype html>
<html lang="${textos.html}">
${montarCabeca({ textos, pagina: produto, dados, tipo: 'website', estilo: 'bolso.css' })}
<body>
  <a class="pular" href="#conteudo">${textos.interface.pular}</a>
${barra({ textos, produto })}

  <main id="conteudo">
${secoes.join('\n\n')}
  </main>

${montarRodape(textos)}

${convitesDeIdioma({ textos, produto })}

${bandeja(produto.bandeja)}

${DESENHOS}

  <script src="/simpledrop/textos.js"></script>
  <script src="/simpledrop/coisas.js"></script>
  <script src="/simpledrop/bolso.js"></script>
  <script src="/simpledrop/atalho.js"></script>
  <script src="/simpledrop/pagina.js"></script>
  <script src="/simpledrop/comprar.js"></script>
  <script src="/simpledrop/idioma.js" type="module"></script>
  <script src="/assets/contador.js" type="module"></script>
</body>
</html>
`
}
