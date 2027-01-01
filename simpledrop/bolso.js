const DISTANCIA_PARA_ARRASTAR = 6
const ALCANCE_DA_BORDA = 340
const ESPERA_PARA_FECHAR = 900
const ESPIADA = 1500
const LARGURA_COM_BOLSO_ABERTO = 1000
const CURVA_DO_VOO = 'cubic-bezier(0.3, 0.9, 0.3, 1)'

const bolso = document.getElementById('bolso')
const alcaDoBolso = document.getElementById('bolso-alca')
const painelDoBolso = document.getElementById('bolso-painel')
const listaDoBolso = document.getElementById('bolso-lista')
const bolsoVazio = document.getElementById('bolso-vazio')
const contagemDoBolso = document.getElementById('bolso-contagem')
const botaoLimpar = document.getElementById('bolso-limpar')
const arrastarTudo = document.getElementById('bolso-tudo')
const avisoDaPagina = document.getElementById('aviso')
const aberturaDaPagina = document.querySelector('.abertura')
const destinoDaPagina = document.querySelector('[data-recebe]')
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')

const guardados = []
let arraste = null
let relogioDeFechar = null
let relogioDoAviso = null
let ignorarClique = false
let aberturaVisivel = true
let jaInteragiu = false

function avisar(texto) {
  clearTimeout(relogioDoAviso)
  avisoDaPagina.textContent = texto
  avisoDaPagina.classList.add('visivel')
  relogioDoAviso = setTimeout(() => avisoDaPagina.classList.remove('visivel'), 2600)
}

function estadoDoBolso(estado) {
  const aberto = estado === 'aberto'
  bolso.classList.toggle('aberto', aberto)
  bolso.classList.toggle('armado', estado === 'armado')
  alcaDoBolso.setAttribute('aria-expanded', String(aberto))
  painelDoBolso.inert = !aberto
}

function abrirBolso() {
  clearTimeout(relogioDeFechar)
  estadoDoBolso('aberto')
}

function ficaAberto() {
  const telaLarga = window.innerWidth >= LARGURA_COM_BOLSO_ABERTO
  return aberturaVisivel && telaLarga && guardados.length > 0
}

function fecharBolso() {
  clearTimeout(relogioDeFechar)
  const emUso = bolso.matches(':hover') || bolso.contains(document.activeElement)
  if (arraste || emUso || ficaAberto()) return
  estadoDoBolso('fechado')
}

function fecharBolsoEm(espera) {
  clearTimeout(relogioDeFechar)
  relogioDeFechar = setTimeout(fecharBolso, espera)
}

function partesDaCoisa(id) {
  return COISAS[id].partes ?? [id]
}

function botaoDeTirar(id) {
  const botao = document.createElement('button')
  const nome = nomeDaCoisa(id)
  botao.className = 'linha-tirar'
  botao.type = 'button'
  botao.textContent = '×'
  botao.setAttribute('aria-label', textoDoBolso('tirar', { nome }))
  return botao
}

function linhaDoBolso(id) {
  const linha = criarLinha(id)
  linha.append(botaoDeTirar(id))
  return linha
}

function estaGuardada(id) {
  return partesDaCoisa(id).every((parte) => guardados.includes(parte))
}

function pintarBolso(novos = []) {
  const linhas = guardados.map(linhaDoBolso)
  for (const linha of linhas) linha.classList.toggle('nova', novos.includes(linha.dataset.id))
  listaDoBolso.replaceChildren(...linhas)
  bolsoVazio.hidden = guardados.length > 0
  contagemDoBolso.textContent = guardados.length
  for (const origem of document.querySelectorAll('[data-coisa]')) origem.classList.toggle('guardada', estaGuardada(origem.dataset.coisa))
  document.dispatchEvent(new CustomEvent('bolso', { detail: [...guardados] }))
}

function guardar(id) {
  const novos = partesDaCoisa(id)
  const antigos = guardados.filter((guardado) => !novos.includes(guardado))
  guardados.splice(0, guardados.length, ...novos, ...antigos)
  listaDoBolso.scrollTop = 0
  pintarBolso(novos)
}

function tirar(id) {
  const posicao = guardados.indexOf(id)
  guardados.splice(posicao, 1)
  pintarBolso()
}

function limparBolso() {
  guardados.length = 0
  pintarBolso()
}

function criarFantasma(origem, id) {
  const fantasma = document.createElement('div')
  const ehLinha = Boolean(origem.closest('.bolso'))
  const caixa = origem.getBoundingClientRect()
  fantasma.className = 'fantasma'
  fantasma.classList.toggle('fantasma-linha', ehLinha)
  fantasma.classList.toggle('fantasma-pilha', Boolean(COISAS[id].partes))
  fantasma.style.width = `${origem.offsetWidth || caixa.width}px`
  fantasma.append(criarFigura(id))
  document.body.append(fantasma)
  return fantasma
}

function posicionar(fantasma, ponto, inclinacao = 0) {
  const meiaLargura = fantasma.offsetWidth / 2
  const meiaAltura = fantasma.offsetHeight / 2
  fantasma.style.transform = `translate(${ponto.x - meiaLargura}px, ${ponto.y - meiaAltura}px) rotate(${inclinacao}deg)`
}

function centroDe(elemento) {
  const caixa = elemento.getBoundingClientRect()
  return { x: caixa.left + caixa.width / 2, y: caixa.top + caixa.height / 2 }
}

async function voar(fantasma, destino, escala) {
  const meiaLargura = fantasma.offsetWidth / 2
  const meiaAltura = fantasma.offsetHeight / 2
  const chegada = `translate(${destino.x - meiaLargura}px, ${destino.y - meiaAltura}px) scale(${escala})`
  const duracao = semMovimento.matches ? 1 : 380
  const voo = fantasma.animate([{ transform: fantasma.style.transform }, { transform: chegada }], { duration: duracao, easing: CURVA_DO_VOO, fill: 'forwards' })
  await voo.finished
  fantasma.remove()
}

function pontoDaPrimeiraLinha() {
  const largura = 312
  const topo = window.innerHeight / 2 + 24 - 226
  return { x: window.innerWidth - largura + 37, y: topo + 122 }
}

async function guardarVoando(fantasma, id) {
  abrirBolso()
  await voar(fantasma, pontoDaPrimeiraLinha(), 0.2)
  guardar(id)
  fecharBolsoEm(ESPIADA)
}

async function mandarParaBolso(origem) {
  const id = origem.dataset.coisa
  const fantasma = criarFantasma(origem, id)
  posicionar(fantasma, centroDe(origem))
  await guardarVoando(fantasma, id)
  avisar(textoDoBolso('guardou', { nome: nomeDaCoisa(id) }))
}

function origemDoArraste(alvo) {
  const coisa = alvo.closest('[data-coisa]')
  if (coisa) return { elemento: coisa, ids: [coisa.dataset.coisa], vemDoBolso: false }
  if (alvo.closest('.linha-tirar')) return null
  const linha = alvo.closest('#bolso-lista .linha')
  if (linha) return { elemento: linha, ids: [linha.dataset.id], vemDoBolso: true }
  const levaTudo = alvo.closest('#bolso-tudo') && guardados.length > 0
  return levaTudo ? { elemento: arrastarTudo, ids: [...guardados], vemDoBolso: true } : null
}

function comecarArraste(ponto) {
  jaInteragiu = true
  ignorarClique = true
  arraste.fantasma = criarFantasma(arraste.elemento, arraste.ids[0])
  arraste.elemento.classList.add('erguida')
  document.body.classList.add('arrastando')
  const bolsoFechado = !bolso.classList.contains('aberto')
  if (!arraste.vemDoBolso && bolsoFechado) estadoDoBolso('armado')
  posicionar(arraste.fantasma, ponto)
}

function pertoDaBorda(ponto) {
  return window.innerWidth - ponto.x < ALCANCE_DA_BORDA
}

function sobreDestino(ponto) {
  const caixa = destinoDaPagina.getBoundingClientRect()
  const dentroNaLargura = ponto.x >= caixa.left && ponto.x <= caixa.right
  const dentroNaAltura = ponto.y >= caixa.top && ponto.y <= caixa.bottom
  return dentroNaLargura && dentroNaAltura
}

function acompanharArraste(ponto) {
  const velocidade = ponto.x - arraste.ultimo.x
  const inclinacao = Math.max(-12, Math.min(12, velocidade * 0.9))
  const vaiGuardar = !arraste.vemDoBolso && pertoDaBorda(ponto)
  arraste.ultimo = ponto
  posicionar(arraste.fantasma, ponto, inclinacao)
  if (vaiGuardar) abrirBolso()
  bolso.classList.toggle('alvo', vaiGuardar)
  destinoDaPagina.classList.toggle('recebendo', sobreDestino(ponto))
}

function entregar(ids) {
  document.dispatchEvent(new CustomEvent('entrega', { detail: ids }))
}

async function soltarArraste(ponto) {
  const { fantasma, ids, elemento, vemDoBolso } = arraste
  const vaiGuardar = !vemDoBolso && pertoDaBorda(ponto)
  const vaiEntregar = sobreDestino(ponto)
  const origem = centroDe(elemento)
  arraste = null
  elemento.classList.remove('erguida')
  document.body.classList.remove('arrastando')
  bolso.classList.remove('alvo')
  destinoDaPagina.classList.remove('recebendo')
  if (vaiGuardar) {
    await guardarVoando(fantasma, ids[0])
    return
  }
  if (vaiEntregar) {
    fantasma.remove()
    entregar(ids.flatMap(partesDaCoisa))
    fecharBolsoEm(ESPERA_PARA_FECHAR)
    return
  }
  if (!vemDoBolso) estadoDoBolso(ficaAberto() ? 'aberto' : 'fechado')
  await voar(fantasma, origem, 1)
  fecharBolsoEm(ESPERA_PARA_FECHAR)
}

function aoApertar(evento) {
  ignorarClique = false
  const usaMouse = evento.pointerType !== 'touch' && evento.button === 0
  if (!usaMouse) return
  const origem = origemDoArraste(evento.target)
  if (!origem) return
  const ponto = { x: evento.clientX, y: evento.clientY }
  arraste = { ...origem, inicio: ponto, ultimo: ponto, fantasma: null }
}

function aoMover(evento) {
  if (!arraste) return
  const ponto = { x: evento.clientX, y: evento.clientY }
  const distancia = Math.hypot(ponto.x - arraste.inicio.x, ponto.y - arraste.inicio.y)
  if (!arraste.fantasma && distancia < DISTANCIA_PARA_ARRASTAR) return
  evento.preventDefault()
  if (!arraste.fantasma) comecarArraste(ponto)
  acompanharArraste(ponto)
}

function aoSoltar(evento) {
  if (!arraste) return
  if (!arraste.fantasma) {
    arraste = null
    return
  }
  soltarArraste({ x: evento.clientX, y: evento.clientY })
}

function cancelarArraste() {
  arraste?.fantasma?.remove()
  arraste?.elemento.classList.remove('erguida')
  arraste = null
  document.body.classList.remove('arrastando')
  bolso.classList.remove('alvo')
  fecharBolsoEm(0)
}

function aoClicar(evento) {
  const coisa = evento.target.closest('[data-coisa]')
  const botaoTirar = evento.target.closest('#bolso-lista .linha-tirar')
  if (botaoTirar) tirar(botaoTirar.closest('.linha').dataset.id)
  if (!coisa || ignorarClique) return
  jaInteragiu = true
  mandarParaBolso(coisa)
}

function alternarBolso() {
  jaInteragiu = true
  abrirBolso()
  painelDoBolso.querySelector('button')?.focus({ preventScroll: true })
}

function aoEntrarNaAlca(evento) {
  if (evento.pointerType === 'touch' || arraste) return
  jaInteragiu = true
  abrirBolso()
}

function desenharCoisa(botao) {
  const id = botao.dataset.coisa
  const figura = criarFigura(id)
  if (id === 'copiado') {
    const teclas = document.createElement('span')
    teclas.className = 'figura-teclas'
    teclas.innerHTML = '<kbd>⌘</kbd><kbd>C</kbd>'
    figura.append(teclas)
  }
  if (id === 'endereco') {
    const marca = document.createElement('mark')
    marca.textContent = nomeDaCoisa(id)
    figura.replaceChildren(marca)
  }
  botao.replaceChildren(figura)
  botao.setAttribute('aria-label', textoDoBolso('guardar', { nome: nomeDaCoisa(id) }))
}

function escreverBolso() {
  for (const botao of document.querySelectorAll('[data-coisa]')) desenharCoisa(botao)
  bolso.setAttribute('aria-label', textoDoBolso('bandeja'))
  alcaDoBolso.setAttribute('aria-label', textoDoBolso('abrir'))
  pintarBolso()
}

function aoVerAbertura(entradas) {
  aberturaVisivel = entradas.at(-1).isIntersecting
  fecharBolsoEm(200)
}

document.addEventListener('pointerdown', aoApertar)
document.addEventListener('pointermove', aoMover)
document.addEventListener('pointerup', aoSoltar)
document.addEventListener('pointercancel', cancelarArraste)
document.addEventListener('dragstart', (evento) => evento.preventDefault())
document.addEventListener('click', aoClicar)
document.addEventListener('idioma', escreverBolso)
alcaDoBolso.addEventListener('click', alternarBolso)
bolso.addEventListener('pointerenter', aoEntrarNaAlca)
bolso.addEventListener('pointerleave', () => fecharBolsoEm(ESPERA_PARA_FECHAR))
bolso.addEventListener('focusout', () => fecharBolsoEm(ESPERA_PARA_FECHAR))
bolso.addEventListener('keydown', (evento) => { if (evento.key === 'Escape') document.activeElement.blur() })
document.addEventListener('pointerdown', (evento) => { if (!bolso.contains(evento.target)) fecharBolsoEm(60) })
botaoLimpar.addEventListener('click', limparBolso)
new IntersectionObserver(aoVerAbertura, { threshold: 0.35 }).observe(aberturaDaPagina)
