const miniaturas = window.makeThumbs()

for (const imagem of document.querySelectorAll('img[data-miniatura]')) {
  imagem.src = miniaturas[imagem.dataset.miniatura]
}
