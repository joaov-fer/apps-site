const TAMANHOS_DAS_CAPTURAS = { hero: { largura: 1010, altura: 1452 }, acoes: { largura: 1520, altura: 1280 }, pastas: { largura: 1520, altura: 1280 }, busca: { largura: 1520, altura: 1280 } }

function juntar(partes) {
  return partes.join('\n')
}

export function resposta({ titulo, texto }) {
  return `<aside class="resposta"><h2>${titulo}</h2>${texto}</aside>`
}

export function aviso(texto) {
  return `<p class="aviso-do-autor">${texto}</p>`
}

export function passos(itens) {
  const linhas = itens.map((item) => `<li>${item}</li>`)
  return `<ol class="passos">\n${juntar(linhas)}\n</ol>`
}

export function dica(texto) {
  return `<p class="dica-do-texto">${texto}</p>`
}

export function tabela({ legenda, cabecalho, linhas }) {
  const colunas = cabecalho.map((titulo) => `<th scope="col">${titulo}</th>`)
  const corpo = linhas.map(([nome, ...celulas]) => {
    const resto = celulas.map((celula) => `<td>${celula}</td>`)
    return `<tr><th scope="row">${nome}</th>${resto.join('')}</tr>`
  })
  const topo = `<caption>${legenda}</caption>\n<thead><tr>${colunas.join('')}</tr></thead>`
  const colunasDeDados = cabecalho.length - 1
  return `<div class="tabela tabela-${colunasDeDados}" tabindex="0" role="region" aria-label="${legenda}">\n<table>\n${topo}\n<tbody>\n${juntar(corpo)}\n</tbody>\n</table>\n</div>`
}

export function captura({ idioma, nome, alt, legenda }) {
  const { largura, altura } = TAMANHOS_DAS_CAPTURAS[nome]
  const imagem = `<img src="/simpledrop/media/${idioma}-${nome}.webp" width="${largura}" height="${altura}" loading="lazy" alt="${alt}">`
  return `<figure class="captura captura-${nome}">${imagem}<figcaption>${legenda}</figcaption></figure>`
}

function linhaDoFinder({ nome, desenho, estado }) {
  const figura = desenho ? `<img src="/simpledrop/media/objetos/${desenho}.svg" alt="">` : '<i class="pasta"></i>'
  const classe = estado ? ` class="${estado}"` : ''
  return `<li${classe}>${figura}<span>${nome}</span></li>`
}

export function janelaDoFinder({ titulo, linhas, alt, legenda }) {
  const itens = linhas.map(linhaDoFinder)
  const topo = `<div class="finder-topo"><i></i><i></i><i></i><span>${titulo}</span></div>`
  return `<figure class="finder"><div class="finder-janela" role="img" aria-label="${alt}">${topo}<ul>${itens.join('')}</ul></div><figcaption>${legenda}</figcaption></figure>`
}

export function fichaDoApp({ nome, para, fatos, texto, cuidado, site }) {
  const pontos = fatos.map((fato) => `<li>${fato}</li>`)
  const ressalva = cuidado ? `<p>${cuidado}</p>` : ''
  return `<section class="app"><h3>${nome}</h3><p class="app-para">${para}</p>${texto}${ressalva}<ul class="app-fatos">${pontos.join('')}<li>${site}</li></ul></section>`
}

export function escolhas(pares) {
  const linhas = pares.map(([situacao, escolha]) => `<div><dt>${situacao}</dt><dd>${escolha}</dd></div>`)
  return `<dl class="escolhas">\n${juntar(linhas)}\n</dl>`
}

export function perguntas(pares) {
  const itens = pares.map(([pergunta, textoDaResposta]) => `<h3>${pergunta}</h3>\n<p>${textoDaResposta}</p>`)
  return juntar(itens)
}
