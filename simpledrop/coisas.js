const PASTA_DOS_OBJETOS = 'media/objetos/'
const TIPO_TEXTO = 'texto'
const TIPO_LINK = 'link'
const TIPO_FOLHA = 'folha'

const COISAS = {
  praia: { tipo: 'foto', etiqueta: 'JPG', imagem: 'praia.svg', nome: { pt: 'Praia.jpg', en: 'Beach.jpg', es: 'Playa.jpg' } },
  contrato: { tipo: TIPO_FOLHA, etiqueta: 'PDF', imagem: 'contrato.svg', nome: { pt: 'Contrato.pdf', en: 'Contract.pdf', es: 'Contrato.pdf' } },
  demo: { tipo: 'foto', etiqueta: 'MOV', imagem: 'demo.svg', nome: { pt: 'Demo.mov', en: 'Demo.mov', es: 'Demo.mov' } },
  recado: { tipo: TIPO_TEXTO, nome: { pt: 'Reunião às 15h, levar os mockups', en: 'Meeting at 3 pm, bring the mockups', es: 'Reunión a las 15 h, llevar los mockups' } },
  'por-do-sol': { tipo: 'foto', etiqueta: 'JPG', imagem: 'por-do-sol.svg', nome: { pt: 'Pôr do sol.jpg', en: 'Sunset.jpg', es: 'Atardecer.jpg' } },
  endereco: { tipo: TIPO_TEXTO, nome: { pt: 'Rua das Acácias, 120, sala 4', en: '120 Acacia Street, suite 4', es: 'Calle de las Acacias 120, oficina 4' } },
  link: { tipo: TIPO_LINK, nome: { pt: 'example.com/brief', en: 'example.com/brief', es: 'example.com/brief' } },
  orcamento: { tipo: TIPO_FOLHA, etiqueta: 'XLSX', imagem: 'orcamento.svg', nome: { pt: 'Orçamento.xlsx', en: 'Budget.xlsx', es: 'Presupuesto.xlsx' } },
  montanhas: { tipo: 'foto', etiqueta: 'JPG', imagem: 'montanhas.svg', nome: { pt: 'Montanhas.jpg', en: 'Mountains.jpg', es: 'Montañas.jpg' } },
  cidade: { tipo: 'foto', etiqueta: 'JPG', imagem: 'cidade.svg', nome: { pt: 'Cidade.jpg', en: 'City.jpg', es: 'Ciudad.jpg' } },
  captura: { tipo: 'foto', etiqueta: 'PNG', imagem: 'captura.svg', nome: { pt: 'Captura.png', en: 'Screenshot.png', es: 'Captura.png' } },
  fotos: { tipo: 'pilha', partes: ['montanhas', 'captura', 'cidade'], nome: { pt: '3 fotos', en: '3 photos', es: '3 fotos' } },
  copiado: { tipo: TIPO_TEXTO, nome: { pt: 'Pedido nº 4821', en: 'Order no. 4821', es: 'Pedido n.º 4821' } }
}

function idiomaDaPagina() {
  const idioma = document.documentElement.lang.slice(0, 2)
  return window.TEXTOS_DO_BOLSO[idioma] ? idioma : 'en'
}

function textoDoBolso(chave, valores = {}) {
  const textos = window.TEXTOS_DO_BOLSO[idiomaDaPagina()]
  return textos[chave].replace(/\{(\w+)\}/g, (_trecho, nome) => String(valores[nome]))
}

function nomeDaCoisa(id) {
  return COISAS[id].nome[idiomaDaPagina()]
}

function ehTexto(id) {
  const { tipo } = COISAS[id]
  return tipo === TIPO_TEXTO || tipo === TIPO_LINK
}

function criarImagem(id) {
  const imagem = document.createElement('img')
  imagem.src = PASTA_DOS_OBJETOS + COISAS[id].imagem
  imagem.alt = ''
  imagem.draggable = false
  return imagem
}

function figuraDeTexto(id) {
  const figura = document.createElement('span')
  const ehLink = COISAS[id].tipo === TIPO_LINK
  figura.className = ehLink ? 'figura figura-texto figura-link' : 'figura figura-texto'
  figura.textContent = nomeDaCoisa(id)
  return figura
}

function figuraDeImagem(id) {
  const figura = document.createElement('span')
  const nome = document.createElement('span')
  const { tipo, partes } = COISAS[id]
  const imagens = (partes ?? [id]).map(criarImagem)
  figura.className = tipo === TIPO_FOLHA ? 'figura figura-folha' : 'figura'
  nome.className = 'figura-nome'
  nome.textContent = nomeDaCoisa(id)
  figura.append(...imagens, nome)
  return figura
}

function criarFigura(id) {
  return ehTexto(id) ? figuraDeTexto(id) : figuraDeImagem(id)
}

function criarIcone(simbolo) {
  const espaco = 'http://www.w3.org/2000/svg'
  const icone = document.createElementNS(espaco, 'svg')
  const uso = document.createElementNS(espaco, 'use')
  uso.setAttribute('href', `#${simbolo}`)
  icone.setAttribute('viewBox', '0 0 24 24')
  icone.append(uso)
  return icone
}

function etiquetaDaCoisa(id) {
  const { tipo, etiqueta } = COISAS[id]
  if (tipo === TIPO_LINK) return 'LINK'
  return etiqueta ?? textoDoBolso('etiquetaTexto')
}

function miniaturaDaCoisa(id) {
  if (!ehTexto(id)) return criarImagem(id)
  const simbolo = COISAS[id].tipo === TIPO_LINK ? 'i-link' : 'i-texto'
  return criarIcone(simbolo)
}

function criarLinha(id) {
  const linha = document.createElement('li')
  const miniatura = document.createElement('span')
  const texto = document.createElement('span')
  const nome = document.createElement('b')
  const etiqueta = document.createElement('small')
  linha.className = 'linha'
  linha.dataset.id = id
  miniatura.className = 'linha-miniatura'
  texto.className = 'linha-texto'
  nome.textContent = nomeDaCoisa(id)
  etiqueta.textContent = etiquetaDaCoisa(id)
  miniatura.append(miniaturaDaCoisa(id))
  texto.append(nome, etiqueta)
  linha.append(miniatura, texto)
  return linha
}
