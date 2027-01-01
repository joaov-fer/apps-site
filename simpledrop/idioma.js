const CHAVE_IDIOMA = 'adomn-idioma'

const menu = document.querySelector('.idioma-menu')
const convites = [...document.querySelectorAll('[data-convite]')]
const idiomaDaPagina = document.documentElement.lang.slice(0, 2)

function fecharAoClicarFora(evento) {
  const clicouNoMenu = menu.contains(evento.target)
  if (!clicouNoMenu) menu.open = false
}

function fecharComEsc(evento) {
  if (evento.key === 'Escape') menu.open = false
}

function lembrarIdioma(idioma) {
  localStorage.setItem(CHAVE_IDIOMA, idioma)
}

function aoEscolherIdioma(evento) {
  const ligacao = evento.target.closest('a[data-idioma]')
  if (ligacao) lembrarIdioma(ligacao.dataset.idioma)
}

function idiomaDoVisitante() {
  const idiomasDoSite = [idiomaDaPagina, ...convites.map((convite) => convite.dataset.convite)]
  const salvo = localStorage.getItem(CHAVE_IDIOMA)
  const doNavegador = navigator.languages.map((codigo) => codigo.slice(0, 2).toLowerCase())
  const preferidos = [salvo, ...doNavegador]
  return preferidos.find((idioma) => idiomasDoSite.includes(idioma))
}

function dispensarConvite(convite) {
  convite.hidden = true
  lembrarIdioma(idiomaDaPagina)
}

function mostrarConvite() {
  const idioma = idiomaDoVisitante()
  const convite = convites.find((candidato) => candidato.dataset.convite === idioma)
  if (!convite) return
  convite.querySelector('a').hash = location.hash
  convite.querySelector('button').addEventListener('click', () => dispensarConvite(convite))
  convite.hidden = false
}

document.addEventListener('click', fecharAoClicarFora)
document.addEventListener('click', aoEscolherIdioma)
document.addEventListener('keydown', fecharComEsc)
mostrarConvite()
