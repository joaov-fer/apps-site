const TECLAS_DA_INTERROGACAO = ['Slash', 'IntlRo']
const SINAIS_DA_INTERROGACAO = ['?', '¿', '÷', '/']
const LADO_DIREITO = 2
const EXEMPLOS_DA_BANDEJA = ['recado', 'endereco', 'link']

const central = document.getElementById('central')
const semTeclado = window.matchMedia('(hover: none)')
const campoDaCentral = document.getElementById('central-campo')
const listaDaCentral = document.getElementById('central-lista')
const nadaNaCentral = document.getElementById('central-nada')
const teclasDoAtalho = document.getElementById('teclas')
const textoDaMensagem = document.getElementById('mensagem-texto')
const anexosDaMensagem = document.getElementById('mensagem-anexos')
const botaoColar = document.getElementById('colar')

let optionDireito = false
let marcado = 0
let paraColar = null
let mensagemMexida = false

function semAcento(texto) {
  const separado = texto.normalize('NFD')
  return separado.replace(/\p{Diacritic}/gu, '').toLowerCase()
}

function coisasDaCentral() {
  const exemplos = EXEMPLOS_DA_BANDEJA.filter((id) => !guardados.includes(id))
  const todas = [...guardados, ...exemplos]
  const busca = semAcento(campoDaCentral.value.trim())
  return todas.filter((id) => semAcento(nomeDaCoisa(id)).includes(busca))
}

function opcaoDaCentral(id, posicao) {
  const opcao = criarLinha(id)
  opcao.id = `opcao-${id}`
  opcao.setAttribute('role', 'option')
  opcao.setAttribute('aria-selected', String(posicao === marcado))
  return opcao
}

function pintarCentral() {
  const ids = coisasDaCentral()
  marcado = Math.max(0, Math.min(marcado, ids.length - 1))
  const opcoes = ids.map(opcaoDaCentral)
  const escolhida = opcoes[marcado]
  listaDaCentral.replaceChildren(...opcoes)
  nadaNaCentral.hidden = opcoes.length > 0
  campoDaCentral.setAttribute('aria-activedescendant', escolhida?.id ?? '')
  escolhida?.scrollIntoView({ block: 'nearest' })
}

function abrirCentral() {
  campoDaCentral.value = ''
  marcado = 0
  pintarCentral()
  central.showModal()
  campoDaCentral.focus()
}

function alternarCentral() {
  if (central.open) central.close()
  else abrirCentral()
}

function oferecerColagem(id) {
  paraColar = id
  botaoColar.hidden = false
  textoDaMensagem.focus({ preventScroll: true })
  textoDaMensagem.setSelectionRange(textoDaMensagem.value.length, textoDaMensagem.value.length)
  textoDaMensagem.closest('.mensagem').scrollIntoView({ block: 'center', behavior: semMovimento.matches ? 'instant' : 'smooth' })
}

function usarCoisa(id) {
  central.close()
  if (ehTexto(id)) oferecerColagem(id)
  else avisar(textoDoBolso('abriria', { nome: nomeDaCoisa(id) }))
}

function escreverNaMensagem(texto) {
  const inicio = textoDaMensagem.selectionStart
  const fim = textoDaMensagem.selectionEnd
  textoDaMensagem.setRangeText(texto, inicio, fim, 'end')
  mensagemMexida = true
}

function colar() {
  if (!paraColar) return
  escreverNaMensagem(nomeDaCoisa(paraColar))
  paraColar = null
  botaoColar.hidden = true
}

function aoColar(evento) {
  if (!paraColar) return
  evento.preventDefault()
  colar()
}

function escreverEmNovaLinha(texto) {
  const anterior = textoDaMensagem.value.slice(0, textoDaMensagem.selectionStart)
  const precisaQuebrar = anterior !== '' && !anterior.endsWith('\n')
  const quebra = precisaQuebrar ? '\n' : ''
  escreverNaMensagem(quebra + texto)
}

function criarAnexo(id) {
  const anexo = document.createElement('li')
  const nome = document.createElement('span')
  anexo.dataset.id = id
  nome.textContent = nomeDaCoisa(id)
  anexo.append(criarImagem(id), nome)
  return anexo
}

function receberEntrega(evento) {
  const ids = evento.detail
  const textos = ids.filter(ehTexto).map(nomeDaCoisa)
  const jaAnexados = [...anexosDaMensagem.children].map((anexo) => anexo.dataset.id)
  const arquivos = ids.filter((id) => !ehTexto(id) && !jaAnexados.includes(id))
  const anexos = arquivos.map(criarAnexo)
  if (textos.length > 0) escreverEmNovaLinha(textos.join('\n'))
  anexosDaMensagem.append(...anexos)
}

function moverMarcacao(passo) {
  marcado += passo
  pintarCentral()
}

function aoTeclarNaCentral(evento) {
  const passos = { ArrowDown: 1, ArrowUp: -1 }
  const passo = passos[evento.key]
  if (passo) {
    evento.preventDefault()
    moverMarcacao(passo)
  }
  if (evento.key !== 'Enter') return
  evento.preventDefault()
  const escolhida = coisasDaCentral()[marcado]
  if (escolhida) usarCoisa(escolhida)
}

function aoDigitarNaCentral() {
  marcado = 0
  pintarCentral()
}

function ehInterrogacao(evento) {
  const pelaTecla = TECLAS_DA_INTERROGACAO.includes(evento.code)
  const peloSinal = SINAIS_DA_INTERROGACAO.includes(evento.key)
  return pelaTecla || peloSinal
}

function aoTeclar(evento) {
  const ehOptionDireito = evento.key === 'Alt' && evento.location === LADO_DIREITO
  if (ehOptionDireito) optionDireito = true
  if (ehOptionDireito) teclasDoAtalho.classList.add('apertada')
  const ehAtalho = optionDireito && ehInterrogacao(evento)
  if (!ehAtalho || evento.repeat) return
  evento.preventDefault()
  alternarCentral()
}

function soltarTeclas() {
  optionDireito = false
  teclasDoAtalho.classList.remove('apertada')
}

function aoLargarTecla(evento) {
  if (evento.key === 'Alt') soltarTeclas()
}

function aoClicarNaCentral(evento) {
  const opcao = evento.target.closest('.linha')
  if (opcao) usarCoisa(opcao.dataset.id)
  if (evento.target === central) central.close()
}

function escreverAtalho() {
  campoDaCentral.placeholder = textoDoBolso('buscar')
  campoDaCentral.setAttribute('aria-label', textoDoBolso('buscar'))
  central.setAttribute('aria-label', textoDoBolso('bandeja'))
  teclasDoAtalho.setAttribute('aria-label', textoDoBolso('abrirNoMeio'))
  textoDaMensagem.setAttribute('aria-label', textoDoBolso('mensagem'))
  botaoColar.textContent = textoDoBolso(semTeclado.matches ? 'colarToque' : 'colar')
  if (!mensagemMexida) textoDaMensagem.value = textoDoBolso('mensagemInicial')
  for (const anexo of anexosDaMensagem.children) anexo.querySelector('span').textContent = nomeDaCoisa(anexo.dataset.id)
  pintarCentral()
}

document.addEventListener('keydown', aoTeclar)
document.addEventListener('keyup', aoLargarTecla)
window.addEventListener('blur', soltarTeclas)
document.addEventListener('entrega', receberEntrega)
document.addEventListener('idioma', escreverAtalho)
teclasDoAtalho.addEventListener('click', abrirCentral)
campoDaCentral.addEventListener('input', aoDigitarNaCentral)
campoDaCentral.addEventListener('keydown', aoTeclarNaCentral)
central.addEventListener('click', aoClicarNaCentral)
textoDaMensagem.addEventListener('paste', aoColar)
textoDaMensagem.addEventListener('input', () => { mensagemMexida = true })
botaoColar.addEventListener('click', colar)
