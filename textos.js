const CAPAS_DA_HOME = [
  'garconete', 'sereia', 'loba-da-serra', 'noiva-substituta',
  'o-sinal-da-kestrel', 'filho-escolheu', 'genro', 'um-ano-antes',
  'filha-trocada', 'aviso-do-futuro', 'viuvo-da-vinicola', 'baronesa-da-borracha',
  'bastidores-da-novela', 'noiva-do-dragao', 'pena-da-irma', 'casei-com-o-mafioso'
]

function imagensDaHome(idioma) {
  const capas = CAPAS_DA_HOME.map((capa) => [`booksia/media/capa-${capa}.webp`, `booksia/media/${idioma}/capa-${capa}.webp`])
  return {
    ...Object.fromEntries(capas),
    'simpledrop/media/pt-hero.webp': 'simpledrop/media/en-hero.webp',
    'booksia/media/tela-inicio.webp': `booksia/media/${idioma}/tela-inicio.webp`
  }
}

window.TEXTOS_DA_PAGINA = {
  en: {
    'ADOMN SOFTWARE · Apps': 'ADOMN SOFTWARE · Apps',
    'Apps simples para Mac, Windows e celular, feitos com atenção a cada detalhe.': 'Simple apps for Mac, Windows and mobile, made with care in every detail.',
    'Apps para Mac, Windows e celular': 'Apps for Mac, Windows and mobile',
    'Pequenos apps.<br><span class="soft">Feitos com capricho.</span>': 'Small apps.<br><span class="soft">Made with care.</span>',
    'Para trabalhar melhor e para se perder numa boa história.': 'To work better, and to get lost in a good story.',
    'Novo': 'New',
    'Orçamento.xlsx': 'Budget.xlsx',
    'Nota fiscal.pdf': 'Invoice.pdf',
    'Captura.png': 'Screenshot.png',
    'Seus arquivos a uma borda de distância.': 'Your files, one edge away.',
    'Em breve no iPhone e Android': 'Coming soon to iPhone and Android',
    'HQs e livros para maratonar.': 'Comics and books to binge.',
    'Mais apps a caminho.': 'More apps on the way.',
    'A bandeja do SimpleDrop aberta na borda da tela, com imagens, um PDF, um vídeo, um texto e um link': 'The SimpleDrop shelf open on the edge of the screen, with images, a PDF, a video, a text and a link',
    'Tela inicial do Booksia com capas de HQs e livros': 'Booksia home screen with comic and book covers',
    '@imagens': imagensDaHome('en')
  },
  es: {
    'ADOMN SOFTWARE · Apps': 'ADOMN SOFTWARE · Apps',
    'Apps simples para Mac, Windows e celular, feitos com atenção a cada detalhe.': 'Apps simples para Mac, Windows y celular, hechas con atención a cada detalle.',
    'Apps para Mac, Windows e celular': 'Apps para Mac, Windows y celular',
    'Pequenos apps.<br><span class="soft">Feitos com capricho.</span>': 'Apps pequeñas.<br><span class="soft">Hechas con esmero.</span>',
    'Para trabalhar melhor e para se perder numa boa história.': 'Para trabajar mejor y para perderte en una buena historia.',
    'Novo': 'Nuevo',
    'Orçamento.xlsx': 'Presupuesto.xlsx',
    'Nota fiscal.pdf': 'Factura.pdf',
    'Captura.png': 'Captura.png',
    'Seus arquivos a uma borda de distância.': 'Tus archivos, a un borde de distancia.',
    'Em breve no iPhone e Android': 'Muy pronto en iPhone y Android',
    'HQs e livros para maratonar.': 'Cómics y libros para maratonear.',
    'Mais apps a caminho.': 'Más apps en camino.',
    'A bandeja do SimpleDrop aberta na borda da tela, com imagens, um PDF, um vídeo, um texto e um link': 'La bandeja de SimpleDrop abierta en el borde de la pantalla, con imágenes, un PDF, un video, un texto y un enlace',
    'Tela inicial do Booksia com capas de HQs e livros': 'Pantalla de inicio de Booksia con portadas de cómics y libros',
    '@imagens': imagensDaHome('es')
  }
}
