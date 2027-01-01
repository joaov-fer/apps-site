const ESPERA_DO_PASSEIO = 1100
const CURVA_DO_CURSOR = 'cubic-bezier(0.45, 0.05, 0.25, 1)'
const FILMES = { pt: 'demo-pt', en: 'demo-en', es: 'demo-en' }
const MAIS_COISAS_NO_FINAL = 7

const filme = document.querySelector('[data-filme]')
const cursorDoPasseio = document.getElementById('cursor')
const dicaDaAbertura = document.getElementById('dica')
const tituloDoFinal = document.getElementById('final-titulo')
const coisasDoFinal = document.getElementById('final-coisas')

function esperar(duracao) {
  return new Promise((resolver) => setTimeout(resolver, duracao))
}

function trocarFilme() {
  const nome = FILMES[idiomaDaPagina()]
  const endereco = `media/${nome}.mp4`
  if (filme.getAttribute('src') === endereco) return
  filme.src = endereco
  filme.poster = `media/${nome}.jpg`
  filme.setAttribute('aria-label', textoDoBolso('filme'))
}

function tocarQuandoVisivel(entradas) {
  const visivel = entradas.at(-1).isIntersecting
  if (!visivel) filme.pause()
  if (visivel && !semMovimento.matches) filme.play().catch(() => {})
}

function fraseDoFinal(total) {
  if (total === 0) return textoDoBolso('finalVazio')
  if (total === 1) return textoDoBolso('finalUma')
  return textoDoBolso('finalVarias', { total })
}

function iconeDoFinal() {
  const icone = document.createElement('img')
  icone.src = '../assets/simpledrop-icon.png'
  icone.alt = ''
  icone.className = 'final-icone'
  return icone
}

function pintarFinal() {
  const mostradas = guardados.slice(0, MAIS_COISAS_NO_FINAL)
  const figuras = mostradas.map(criarFigura)
  const conteudo = figuras.length > 0 ? figuras : [iconeDoFinal()]
  tituloDoFinal.textContent = fraseDoFinal(guardados.length)
  coisasDoFinal.replaceChildren(...conteudo)
  dicaDaAbertura.classList.toggle('feita', guardados.length > 1)
}

async function levarCursor(caminho) {
  const { de, para, duracao, fantasma } = caminho
  const quadros = [de, para].map((ponto) => ({ transform: `translate(${ponto.x}px, ${ponto.y}px)` }))
  const tempo = { duration: duracao, easing: CURVA_DO_CURSOR, fill: 'forwards' }
  const animacao = cursorDoPasseio.animate(quadros, tempo)
  if (fantasma) {
    const meiaLargura = fantasma.offsetWidth / 2
    const meiaAltura = fantasma.offsetHeight / 2
    const passos = [de, para].map((ponto) => ({ transform: `translate(${ponto.x - meiaLargura}px, ${ponto.y - meiaAltura}px) rotate(-4deg)` }))
    fantasma.animate(passos, tempo)
  }
  await animacao.finished
}

async function passear() {
  const naoPode = jaInteragiu || semMovimento.matches || window.innerWidth < LARGURA_COM_BOLSO_ABERTO || window.scrollY > 200
  if (naoPode) return
  const praia = document.querySelector('.mesa [data-coisa="praia"]')
  const origem = centroDe(praia)
  const descanso = { x: origem.x - 120, y: origem.y + 260 }
  const destino = { x: window.innerWidth - 170, y: window.innerHeight / 2 - 40 }
  cursorDoPasseio.classList.add('visivel')
  await levarCursor({ de: descanso, para: origem, duracao: 800 })
  const fantasma = criarFantasma(praia, 'praia')
  posicionar(fantasma, origem, -4)
  praia.classList.add('erguida')
  estadoDoBolso('armado')
  setTimeout(abrirBolso, 620)
  await levarCursor({ de: origem, para: destino, duracao: 1150, fantasma })
  posicionar(fantasma, destino, -4)
  praia.classList.remove('erguida')
  cursorDoPasseio.classList.remove('visivel')
  for (const animacao of fantasma.getAnimations()) animacao.cancel()
  await guardarVoando(fantasma, 'praia')
}

function aoTrocarIdioma() {
  trocarFilme()
  pintarFinal()
}

async function comecar() {
  await esperar(ESPERA_DO_PASSEIO)
  passear()
}

document.addEventListener('idioma', aoTrocarIdioma)
document.addEventListener('bolso', pintarFinal)
new IntersectionObserver(tocarQuandoVisivel, { threshold: 0.4 }).observe(filme)
comecar()
