import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { montarMapa } from './mapa.mjs'
import { montarPagina } from './pagina.mjs'
import { montarProduto } from './produto.mjs'
import { DATA_DOS_ARTIGOS, PAGINAS_SEM_TRADUCAO } from './site.mjs'
import { de } from './textos/de.mjs'
import { en } from './textos/en.mjs'
import { es } from './textos/es.mjs'
import { fr } from './textos/fr.mjs'
import { pt } from './textos/pt.mjs'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const IDIOMAS = [pt, en, es, fr, de]

function paginasDoIdioma(textos) {
  const indice = { ...textos.indice, chave: 'indice', endereco: textos.base, ehIndice: true }
  const paginas = [indice, ...textos.artigos]
  return paginas.map((pagina) => ({ ...pagina, imagem: `/simpledrop/media/artigos/${textos.codigo}-${pagina.chave}.jpg` }))
}

function traducoesDaPagina(chave) {
  return IDIOMAS.map((textos) => {
    const pagina = paginasDoIdioma(textos).find((candidata) => candidata.chave === chave)
    return { codigo: textos.codigo, html: textos.html, nome: textos.nome, endereco: pagina.endereco }
  })
}

function traducoesDoProduto() {
  return IDIOMAS.map(({ codigo, html, nome, produto }) => {
    const { endereco, convite, fecharConvite } = produto
    return { codigo, html, nome, endereco, convite, fecharConvite }
  })
}

function gravar(caminho, conteudo) {
  const destino = join(RAIZ, caminho)
  mkdirSync(dirname(destino), { recursive: true })
  writeFileSync(destino, conteudo)
}

const paginasDoMapa = PAGINAS_SEM_TRADUCAO.map((endereco) => ({ endereco, data: DATA_DOS_ARTIGOS, traducoes: [] }))
const traducoesDoApp = traducoesDoProduto()
for (const textos of IDIOMAS) {
  const { endereco } = textos.produto
  const imagem = `/simpledrop/media/artigos/${textos.codigo}-produto.jpg`
  const produto = { ...textos.produto, imagem, traducoes: traducoesDoApp }
  const html = montarProduto({ textos, produto })
  gravar(`${endereco}index.html`, html)
  paginasDoMapa.push({ endereco, data: DATA_DOS_ARTIGOS, traducoes: traducoesDoApp })
}
for (const textos of IDIOMAS) {
  for (const base of paginasDoIdioma(textos)) {
    const traducoes = traducoesDaPagina(base.chave)
    const pagina = { ...base, traducoes }
    const html = montarPagina({ textos, pagina, data: DATA_DOS_ARTIGOS })
    gravar(`${pagina.endereco}index.html`, html)
    paginasDoMapa.push({ endereco: pagina.endereco, data: DATA_DOS_ARTIGOS, traducoes })
  }
}
gravar('sitemap.xml', montarMapa(paginasDoMapa))
console.log(`${paginasDoMapa.length} endereços no sitemap`)
