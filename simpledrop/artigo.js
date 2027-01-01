const menu = document.querySelector('.idioma-menu')

function fecharAoClicarFora(evento) {
  const clicouNoMenu = menu.contains(evento.target)
  if (!clicouNoMenu) menu.open = false
}

function fecharComEsc(evento) {
  if (evento.key === 'Escape') menu.open = false
}

document.addEventListener('click', fecharAoClicarFora)
document.addEventListener('keydown', fecharComEsc)
