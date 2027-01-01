const PASTA_DOS_OBJETOS = '/simpledrop/media/objetos/'
const TIPO_TEXTO = 'texto'
const TIPO_LINK = 'link'
const TIPO_FOLHA = 'folha'

const COISAS = {
  praia: { tipo: 'foto', etiqueta: 'JPG', imagem: 'praia.svg', nome: { pt: 'Praia.jpg', en: 'Beach.jpg', es: 'Playa.jpg', fr: 'Plage.jpg', de: 'Strand.jpg' } },
  contrato: { tipo: TIPO_FOLHA, etiqueta: 'PDF', imagem: 'contrato.svg', nome: { pt: 'Contrato.pdf', en: 'Contract.pdf', es: 'Contrato.pdf', fr: 'Contrat.pdf', de: 'Vertrag.pdf' } },
  demo: { tipo: 'foto', etiqueta: 'MOV', imagem: 'demo.svg', nome: { pt: 'Demo.mov', en: 'Demo.mov', es: 'Demo.mov', fr: 'Demo.mov', de: 'Demo.mov' } },
  recado: { tipo: TIPO_TEXTO, nome: { pt: 'Reunião às 15h, levar os mockups', en: 'Meeting at 3 pm, bring the mockups', es: 'Reunión a las 15 h, llevar los mockups', fr: 'Réunion à 15 h, apporter les maquettes', de: 'Besprechung um 15 Uhr, Entwürfe mitbringen' } },
  'por-do-sol': { tipo: 'foto', etiqueta: 'JPG', imagem: 'por-do-sol.svg', nome: { pt: 'Pôr do sol.jpg', en: 'Sunset.jpg', es: 'Atardecer.jpg', fr: 'Coucher de soleil.jpg', de: 'Sonnenuntergang.jpg' } },
  endereco: { tipo: TIPO_TEXTO, nome: { pt: 'Rua das Acácias, 120, sala 4', en: '120 Acacia Street, suite 4', es: 'Calle de las Acacias 120, oficina 4', fr: '120 rue des Acacias, bureau 4', de: 'Akazienweg 120, Büro 4' } },
  link: { tipo: TIPO_LINK, nome: { pt: 'example.com/brief', en: 'example.com/brief', es: 'example.com/brief', fr: 'example.com/brief', de: 'example.com/brief' } },
  orcamento: { tipo: TIPO_FOLHA, etiqueta: 'XLSX', imagem: 'orcamento.svg', nome: { pt: 'Orçamento.xlsx', en: 'Budget.xlsx', es: 'Presupuesto.xlsx', fr: 'Budget.xlsx', de: 'Budget.xlsx' } },
  montanhas: { tipo: 'foto', etiqueta: 'JPG', imagem: 'montanhas.svg', nome: { pt: 'Montanhas.jpg', en: 'Mountains.jpg', es: 'Montañas.jpg', fr: 'Montagnes.jpg', de: 'Berge.jpg' } },
  cidade: { tipo: 'foto', etiqueta: 'JPG', imagem: 'cidade.svg', nome: { pt: 'Cidade.jpg', en: 'City.jpg', es: 'Ciudad.jpg', fr: 'Ville.jpg', de: 'Stadt.jpg' } },
  captura: { tipo: 'foto', etiqueta: 'PNG', imagem: 'captura.svg', nome: { pt: 'Captura.png', en: 'Screenshot.png', es: 'Captura.png', fr: 'Capture.png', de: 'Bildschirmfoto.png' } },
  fotos: { tipo: 'pilha', partes: ['montanhas', 'captura', 'cidade'], nome: { pt: '3 fotos', en: '3 photos', es: '3 fotos', fr: '3 photos', de: '3 Fotos' } },
  copiado: { tipo: TIPO_TEXTO, nome: { pt: 'Pedido nº 4821', en: 'Order no. 4821', es: 'Pedido n.º 4821', fr: 'Commande n° 4821', de: 'Bestellung Nr. 4821' } }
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
