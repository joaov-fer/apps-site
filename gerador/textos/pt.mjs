import { aviso, captura, dica, escolhas, fichaDoApp, janelaDoFinder, passos, perguntas, resposta, tabela } from '../blocos.mjs'
import { ENDERECOS, PRECOS } from './comuns.mjs'
import { artigoHistorico, artigoMover } from './copiar/pt.mjs'
import { pt as produto } from './produto/pt.mjs'

const idioma = 'pt'
const precos = PRECOS.pt
const { pastas, comparacao, alternativas } = ENDERECOS.pt

const artigoPastas = {
  chave: 'pastas',
  endereco: pastas,
  titulo: 'Selecionar arquivos de pastas diferentes no Mac: 5 jeitos',
  descricao: 'O Finder não soma a seleção de duas janelas. Veja como juntar arquivos de várias pastas com a visão em lista, a busca, as etiquetas e mais dois jeitos.',
  h1: 'Como selecionar arquivos de pastas diferentes no Mac',
  chamada: 'O Finder não soma a seleção de duas janelas. Mas dá para pegar tudo de uma vez. Veja cinco jeitos. Quatro não precisam instalar nada.',
  resumo: 'Cinco jeitos de juntar arquivos de várias pastas. Quatro já vêm no Mac.',
  cartaz: 'Arquivos de pastas diferentes? Pegue todos de uma vez.',
  corpo: `
${resposta({
    titulo: 'Resposta curta',
    texto: '<p>Abra a pasta que contém as outras e aperte <kbd>⌘</kbd> <kbd>2</kbd>. Clique na setinha ao lado de cada pasta para ver o que tem dentro. Depois, segure <kbd>⌘</kbd> e clique em cada arquivo. Arraste um deles e os outros vão junto.</p>'
  })}

<h2>Qual jeito usar?</h2>
${escolhas([
    ['As pastas estão dentro de uma mesma pasta', '<a href="#lista">Visão em lista</a>'],
    ['Os arquivos têm o mesmo tipo ou parte do nome igual', '<a href="#busca">Busca</a>'],
    ['Você vai escolher aos poucos, em vários dias', '<a href="#etiquetas">Etiquetas</a>'],
    ['Você precisa entregar uma pasta pronta', '<a href="#pasta">Pasta temporária</a>'],
    ['Você faz isso toda semana, com pastas longe uma da outra', '<a href="#bandeja">App de bandeja</a>']
  ])}

<h2 id="lista">1. Visão em lista</h2>
<p>É o jeito mais rápido quando as pastas estão no mesmo lugar.</p>
${passos([
    'No Finder, abra a pasta que contém as outras.',
    'Aperte <kbd>⌘</kbd> <kbd>2</kbd>. É o mesmo que o menu <b>Visualizar</b> › <b>como Lista</b>.',
    'Clique na setinha ao lado de cada pasta. Ela abre ali mesmo, sem trocar de janela.',
    'Clique no primeiro arquivo. Segure <kbd>⌘</kbd> e clique nos outros, em qualquer pasta aberta.',
    'Arraste um dos arquivos marcados. Todos vão junto.'
  ])}
${janelaDoFinder({
    titulo: 'Projeto',
    alt: 'Uma janela em lista com três pastas. Fotos e Contratos estão abertas, com um arquivo marcado em cada uma.',
    legenda: 'Ilustração: duas pastas abertas na mesma lista, com um arquivo marcado em cada uma.',
    linhas: [
      { nome: 'Contratos', estado: 'aberta' },
      { nome: 'Contrato.pdf', desenho: 'contrato', estado: 'dentro marcado' },
      { nome: 'Nota fiscal.pdf', desenho: 'nota', estado: 'dentro' },
      { nome: 'Fotos', estado: 'aberta' },
      { nome: 'Montanhas.jpg', desenho: 'montanhas', estado: 'dentro' },
      { nome: 'Praia.jpg', desenho: 'praia', estado: 'dentro marcado' },
      { nome: 'Vídeos', estado: 'fechada' }
    ]
  })}
${dica('Pelo teclado, selecione uma pasta e aperte <kbd>→</kbd> para abrir ou <kbd>←</kbd> para fechar.')}

<h2 id="busca">2. Busca do Finder</h2>
<p>Serve quando os arquivos têm algo em comum, como “todos os PDFs” ou “tudo com a palavra contrato”.</p>
${passos([
    'Abra a pasta que contém as outras e aperte <kbd>⌘</kbd> <kbd>F</kbd>.',
    'Em <b>Buscar</b>, clique no nome da pasta. Se ficar em <b>Este Mac</b>, a busca olha o computador inteiro.',
    'Digite parte do nome. Ou use o filtro <b>Tipo</b> e escolha PDF, imagem ou outro.',
    'Aperte <kbd>⌘</kbd> <kbd>A</kbd> para marcar todos, ou <kbd>⌘</kbd> e clique para escolher.'
  ])}
<p>A busca entra nas pastas de dentro. Por isso o resultado já vem com tudo junto.</p>

<h2 id="etiquetas">3. Etiquetas coloridas</h2>
<p>É o melhor jeito para escolher com calma. A marca fica no arquivo até você tirar.</p>
${passos([
    'Clique num arquivo com o botão direito e escolha uma cor.',
    'Faça o mesmo nos outros, em qualquer pasta.',
    'Na barra lateral do Finder, clique nessa cor. Os arquivos aparecem juntos.',
    'Aperte <kbd>⌘</kbd> <kbd>A</kbd> e arraste todos.',
    'No fim, tire a etiqueta para usar a cor de novo.'
  ])}
${dica('A cor não aparece na barra lateral? Abra os ajustes do Finder, vá em <b>Etiquetas</b> e marque a que você quer ver.')}

<h2 id="pasta">4. Pasta temporária</h2>
<p>Dá mais trabalho, mas deixa uma pasta pronta para mandar ou comprimir.</p>
${passos([
    'Na Mesa, aperte <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd> para criar uma pasta.',
    'Arraste os arquivos para ela <b>segurando <kbd>⌥</kbd> Option</b>. Assim vai uma cópia.',
    'Use a pasta. Depois, apague.'
  ])}
${dica('Cuidado: sem segurar Option, no mesmo disco, o Finder <b>move</b> o arquivo. Ele sai da pasta original.')}

<h2 id="bandeja">5. App de bandeja</h2>
${aviso('Aqui falamos do SimpleDrop, que é o nosso app. Existem outros, alguns grátis. Veja a <a href="' + alternativas + '">lista com preços</a>.')}
<p>Uma bandeja segura os arquivos enquanto você troca de pasta. No SimpleDrop, é assim:</p>
${passos([
    'Arraste o primeiro arquivo até a borda da tela e solte na bandeja.',
    'Abra outra pasta e faça o mesmo. O original não sai do lugar: a bandeja guarda só um atalho para ele.',
    'Quando juntar tudo, puxe <b>Arrastar tudo</b> para o email, o site ou a pasta.'
  ])}
${captura({ idioma, nome: 'hero', alt: 'A bandeja do SimpleDrop com seis itens guardados e o botão Arrastar tudo', legenda: 'A bandeja do SimpleDrop com itens de vários lugares. “Arrastar tudo” leva os seis.' })}
<p>Também dá para navegar nas pastas dentro da própria bandeja. Marque os arquivos, clique em <b>Adicionar à bandeja</b> e passe para a próxima pasta.</p>
${captura({ idioma, nome: 'pastas', alt: 'A bandeja mostrando a pasta Downloads com três arquivos marcados', legenda: 'As pastas do Mac abertas dentro da bandeja, com três arquivos marcados.' })}
<p>Vale a pena? Se você faz isso toda semana, sim. Se é uma vez só, os jeitos de cima resolvem de graça.</p>

<h2>O erro mais comum</h2>
<p>Copiar com <kbd>⌘</kbd> <kbd>C</kbd> numa pasta, copiar de novo em outra e colar no fim. Não funciona: a segunda cópia <b>apaga a primeira</b>. Só os últimos arquivos são colados.</p>

<h2>Dúvidas</h2>
${perguntas([
    ['Dá para selecionar em duas janelas ao mesmo tempo?', 'Não. Cada janela tem a sua seleção, e só vale a da janela em uso. Use a visão em lista para ver as pastas na mesma janela.'],
    ['Como mover os arquivos em vez de copiar?', 'Copie com <kbd>⌘</kbd> <kbd>C</kbd>. Na pasta de destino, aperte <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. O Finder move em vez de colar uma cópia.'],
    ['Como marcar vários arquivos seguidos?', 'Na lista, clique no primeiro, segure <kbd>⇧</kbd> e clique no último. Tudo que está no meio fica marcado.']
  ])}
`,
  conferencia: 'Nomes dos menus conferidos no macOS 26.5. Passos do Finder conferidos na ajuda da Apple: <a href="https://support.apple.com/pt-br/guide/mac-help/mchlp1378/mac">selecionar itens</a>, <a href="https://support.apple.com/pt-br/guide/mac-help/mh35852/mac">arrastar e soltar</a> e <a href="https://support.apple.com/pt-br/guide/mac-help/mchlp15236/mac">etiquetas</a>.'
}

const artigoComparacao = {
  chave: 'comparacao',
  endereco: comparacao,
  titulo: 'Dropover ou Yoink: preços e diferenças em 2027',
  descricao: 'Dropover ou Yoink? Veja preço no Brasil, teste grátis, como cada um abre, ações, nuvem e iPhone. Dados das páginas oficiais, lidos em 1º de janeiro de 2027.',
  h1: 'Dropover ou Yoink: qual escolher?',
  chamada: 'Os dois seguram seus arquivos enquanto você troca de janela no Mac. A diferença está no que cada um faz depois.',
  resumo: 'Preço no Brasil, teste grátis e o que cada um faz, lado a lado.',
  cartaz: 'Dropover ou Yoink? Preços e diferenças, lado a lado.',
  corpo: `
${aviso('<b>Quem escreve:</b> nós fazemos o SimpleDrop, que concorre com os dois. Os dados vêm das páginas oficiais de cada app, lidas em 1º de janeiro de 2027. Não é um teste de uso.')}
${resposta({
    titulo: 'Resposta curta',
    texto: `<p><b>Escolha o Dropover</b> se você quer fazer coisas com os arquivos: comprimir, converter, mandar por link, criar automações.</p><p><b>Escolha o Yoink</b> se você quer algo simples. No Brasil ele custa metade, guarda o histórico do que você copia e tem app para iPhone e iPad.</p>`
  })}

<h2>Lado a lado</h2>
${tabela({
    legenda: 'Dropover e Yoink, segundo as páginas oficiais em 1º de janeiro de 2027',
    cabecalho: ['', 'Dropover 5.4', 'Yoink 3.7'],
    linhas: [
      ['Preço no Brasil', `${precos.dropover}, uma vez`, `${precos.yoink}, uma vez`],
      ['Teste grátis', '14 dias. Depois continua grátis, com 3 segundos de espera', '28 dias, baixando pelo site'],
      ['Onde comprar', 'App Store', 'App Store, site do app ou assinatura Setapp'],
      ['Precisa de', 'macOS 13 ou mais novo', 'macOS 12 ou mais novo'],
      ['Como abre', 'Balançando o mouse enquanto arrasta, por atalho, pelo notch ou pela barra de menus', 'Aparece sozinho na borda quando você começa a arrastar, ou por atalho'],
      ['Bandejas', 'Várias, com nome e cor', 'Uma, que junta arquivos em pilhas'],
      ['Ações', 'ZIP, reduzir e converter imagem, extrair texto, PDF', 'A página não cita'],
      ['Mandar por link', 'Sim, com nuvem própria, iCloud, Dropbox, Google Drive e outras', 'A página não cita'],
      ['Histórico do que você copia', 'Não encontramos no site. Ele cola a última cópia e reabre bandejas recentes', 'Sim. Deixa de fora os gerenciadores de senha'],
      ['iPhone e iPad', 'A página não cita', 'Sim, com um app separado'],
      ['Automação', 'Atalhos da Apple, scripts e pastas vigiadas', 'Atalhos da Apple']
    ]
  })}

<h2>O jeito de abrir muda tudo</h2>
<p>No <b>Dropover</b>, você arrasta um arquivo e balança o mouse. Uma janelinha aparece onde o mouse está. Dá para ter várias, uma para cada tarefa.</p>
<p>No <b>Yoink</b>, você só começa a arrastar. A bandeja aparece sozinha na borda da tela. Nos ajustes, dá para trocar o lugar.</p>
<p>Se você não quer aprender nenhum gesto, o Yoink é mais direto. Se você cuida de várias coisas ao mesmo tempo, o Dropover separa melhor.</p>

<h2>Quanto custa de verdade</h2>
<p>Nenhum dos dois é assinatura. Você paga uma vez.</p>
<p>O <b>Yoink</b> é o mais barato no Brasil: ${precos.yoink}. O <b>Dropover</b> custa ${precos.dropover}, mas dá para usar sem pagar. Passados os 14 dias, ele só faz você esperar 3 segundos. Para uso de vez em quando, isso pode bastar.</p>

<h2>Qual escolher</h2>
${escolhas([
    ['Quero gastar pouco', 'Yoink, ou Dropover grátis com a espera'],
    ['Mando arquivos por link', 'Dropover'],
    ['Quero achar o que copiei antes', 'Yoink'],
    ['Passo arquivos entre Mac e iPhone', 'Yoink'],
    ['Comprimo e converto toda hora', 'Dropover'],
    ['Meu Mac parou no macOS 12', 'Yoink']
  ])}

<h2>E o SimpleDrop?</h2>
<p>É o nosso. Ele junta três coisas no mesmo painel: a bandeja, o histórico do que você copia e as pastas do Mac. Fica na borda, como o Yoink. Com um atalho, abre no meio da tela, pronto para buscar.</p>
<ul>
<li><b>Histórico:</b> vem desligado. Se você ligar, ele guarda os textos ou tudo o que você copia. O que o gerenciador de senhas marca como senha fica de fora, como no Yoink. No site do Dropover, não encontramos um histórico automático.</li>
<li><b>Pastas:</b> você abre, busca, move, renomeia e apaga arquivos sem sair da bandeja. Não encontramos isso nos sites do Dropover e do Yoink. O Dropover copia e move para as pastas que você mais usa.</li>
<li><b>Ações:</b> comprime em ZIP, converte e reduz imagens, como o Dropover.</li>
</ul>
${captura({ idioma, nome: 'pastas', alt: 'O SimpleDrop com a pasta Downloads aberta e três arquivos marcados', legenda: 'No SimpleDrop, as pastas do Mac abrem dentro da bandeja.' })}
<p><b>O que ele não tem:</b> app para iPhone, envio por link, leitura de texto em imagem, pastas vigiadas e automação. O Dropover faz quase tudo isso, e o Yoink tem o app de iPhone. Se você precisa disso, fique com um deles. Ele também é novo: saiu em janeiro de 2027, e os outros têm anos de estrada.</p>
<p>Custa ${precos.simpledrop}, uma vez, para até 3 Macs, com 7 dias de teste. Roda no macOS 12 ou mais novo.</p>

<h2>Nosso conselho</h2>
<p>Teste antes de pagar. Os três deixam. Use cada um por dois dias no seu trabalho de verdade e fique com o que você abrir sem pensar. Se nenhum servir, veja <a href="${alternativas}">outras opções com preços</a>.</p>
`,
  conferencia: 'Fontes, lidas em 1º de janeiro de 2027: <a href="https://dropoverapp.com/">site do Dropover</a>, <a href="https://apps.apple.com/br/app/id1355679052">Dropover na App Store</a>, <a href="https://eternalstorms.at/yoink/mac/">site do Yoink</a> e <a href="https://apps.apple.com/br/app/id457622435">Yoink na App Store</a>. Preços mudam. Confira antes de comprar.'
}

const artigoAlternativas = {
  chave: 'alternativas',
  endereco: alternativas,
  titulo: '9 alternativas ao Dropover no Mac, com preços de 2027',
  descricao: 'Lista honesta de alternativas ao Dropover: Yoink, Dockside, Unclutter, Dropzone e opções grátis. Com preço, macOS e para quem cada uma serve.',
  h1: 'Alternativas ao Dropover no Mac',
  chamada: 'Nove apps que seguram arquivos enquanto você troca de janela. Com preço, versão do macOS e para quem cada um serve.',
  resumo: 'Nove apps, quatro deles grátis, e para quem cada um serve.',
  cartaz: '9 alternativas ao Dropover, com preços.',
  corpo: `
${aviso('<b>Quem escreve:</b> nós fazemos o SimpleDrop, que está no fim desta lista. Os dados vêm das páginas oficiais, lidas em 1º de janeiro de 2027. Não testamos todos no uso.')}
${resposta({
    titulo: 'Resposta curta',
    texto: '<p><b>Mais simples:</b> Yoink. <b>Para guardar também o que você copia e anotações:</b> Unclutter ou Dockside. <b>Para mandar arquivos a servidores:</b> Dropzone. <b>Grátis:</b> Boring Notch, Tokri ou Easier Drop.</p>'
  })}

<h2>Talvez você não precise trocar</h2>
<p>O teste do Dropover dura 14 dias, mas o app não para depois disso. Ele continua grátis, com 3 segundos de espera. Se o seu problema é só o preço, experimente ficar assim por uma semana.</p>

<h2>Resumo</h2>
${tabela({
    legenda: 'Preços e requisitos em 1º de janeiro de 2027',
    cabecalho: ['App', 'Melhor para', 'Preço', 'macOS'],
    linhas: [
      ['<a href="#yoink">Yoink</a>', 'Algo simples na borda', precos.yoink, '12+'],
      ['<a href="#dockside">Dockside</a>', 'Usar ao lado do Dock', precos.dockside, '13+'],
      ['<a href="#unclutter">Unclutter</a>', 'Arquivos, notas e cópias juntos', precos.unclutter, '10.13+'],
      ['<a href="#dropzone">Dropzone</a>', 'Mandar para servidores', precos.dropzone, '13+'],
      ['<a href="#boring">Boring Notch</a>', 'Usar o notch', 'Grátis', '14+'],
      ['<a href="#tokri">Tokri</a>', 'Mac, Windows e Linux', 'Grátis', 'Veja o site'],
      ['<a href="#easier">Easier Drop</a>', 'App brasileiro e aberto', 'Grátis', 'Veja o site'],
      ['<a href="#gladys">Gladys</a>', 'Levar itens para o iPhone', 'Grátis', '13+'],
      ['<a href="#simpledrop">SimpleDrop</a> (nosso)', 'Bandeja com as pastas do Mac', precos.simpledrop, '12+']
    ]
  })}

<h2>Pagos</h2>
<div id="yoink">${fichaDoApp({
    nome: 'Yoink',
    para: 'Para quem quer algo simples.',
    texto: '<p>A bandeja aparece na borda quando você começa a arrastar. Guarda o histórico do que você copia e conversa com o app de iPhone e iPad, que é vendido à parte.</p>',
    cuidado: 'A página não fala em comprimir nem converter arquivos. Comparamos os dois em <a href="' + comparacao + '">Dropover ou Yoink</a>.',
    fatos: [`${precos.yoink}, uma vez`, '28 dias de teste pelo site', 'macOS 12 ou mais novo'],
    site: '<a href="https://eternalstorms.at/yoink/mac/">Site do Yoink</a>'
  })}</div>
<div id="dockside">${fichaDoApp({
    nome: 'Dockside',
    para: 'Para quem vive no Dock.',
    texto: '<p>A bandeja fica ao lado do Dock ou em qualquer borda. Tem histórico do que você copia, ZIP e notas rápidas.</p>',
    cuidado: 'É vendido em dólar, no site do app.',
    fatos: [`${precos.dockside}, uma vez, até 3 Macs`, '14 dias de teste', 'macOS 13 ou mais novo'],
    site: '<a href="https://hachipoo.com/dockside-app">Site do Dockside</a>'
  })}</div>
<div id="unclutter">${fichaDoApp({
    nome: 'Unclutter',
    para: 'Para juntar arquivos, notas e cópias num lugar só.',
    texto: '<p>Você leva o mouse até o topo da tela, rola para baixo e abre um painel com três partes: arquivos, notas e o histórico do que você copiou.</p>',
    cuidado: 'É o mais caro da lista no Brasil. Só compensa se você for usar as três partes.',
    fatos: [`${precos.unclutter}, uma vez`, '10 dias de teste', 'macOS 10.13 ou mais novo'],
    site: '<a href="https://unclutterapp.com/">Site do Unclutter</a>'
  })}</div>
<div id="dropzone">${fichaDoApp({
    nome: 'Dropzone',
    para: 'Para quem envia arquivos o dia todo.',
    texto: '<p>Você solta o arquivo numa ação e ele faz o resto: manda por SFTP ou Amazon S3, reduz imagens, move para uma pasta, roda um atalho.</p>',
    cuidado: 'Para só segurar arquivos, é mais do que você precisa.',
    fatos: [`${precos.dropzone}, uma vez`, '14 dias de teste', 'macOS 13 ou mais novo'],
    site: '<a href="https://aptonic.com/">Site do Dropzone</a>'
  })}</div>

<h2>Grátis</h2>
<p>Alguns destes apps não têm a verificação da Apple. Na primeira vez, o macOS bloqueia e você precisa liberar nos Ajustes ou no Terminal. Só faça isso se confiar em quem publica, e baixe sempre da página oficial.</p>
<div id="boring">${fichaDoApp({
    nome: 'Boring Notch',
    para: 'Para dar um uso ao notch.',
    texto: '<p>Transforma o recorte da tela numa área com bandeja de arquivos, AirDrop, música e calendário. O código é aberto.</p>',
    cuidado: 'Não tem a verificação da Apple.',
    fatos: ['Grátis', 'macOS 14 ou mais novo'],
    site: '<a href="https://github.com/TheBoredTeam/boring.notch">Página do Boring Notch</a>'
  })}</div>
<div id="tokri">${fichaDoApp({
    nome: 'Tokri',
    para: 'Para quem também usa Windows ou Linux.',
    texto: '<p>Abre quando você balança o mouse, como o Dropover. O código é aberto.</p>',
    cuidado: 'No Mac, não tem a verificação da Apple.',
    fatos: ['Grátis', 'Última versão: setembro de 2026'],
    site: '<a href="https://github.com/ysuraj1999/tokri">Página do Tokri</a>'
  })}</div>
<div id="easier">${fichaDoApp({
    nome: 'Easier Drop',
    para: 'Para quem quer um app brasileiro.',
    texto: '<p>Abre balançando o mouse, aceita várias janelas e recebe arquivos colados com <kbd>⌘</kbd> <kbd>V</kbd>. O código é aberto.</p>',
    cuidado: 'Projeto pequeno e recente. Não tem a verificação da Apple.',
    fatos: ['Grátis', 'Última versão: agosto de 2026'],
    site: '<a href="https://github.com/victorcmarinho/EasierDrop">Página do Easier Drop</a>'
  })}</div>
<div id="gladys">${fichaDoApp({
    nome: 'Gladys',
    para: 'Para levar itens do Mac ao iPhone.',
    texto: '<p>Guarda arquivos, textos e links com etiquetas e mantém tudo igual no iPhone e no iPad pelo iCloud.</p>',
    cuidado: 'A última versão para Mac é de janeiro de 2024.',
    fatos: ['Grátis, aceita gorjeta', 'macOS 13 ou mais novo'],
    site: '<a href="https://apps.apple.com/br/app/gladys/id1382386877">Gladys na App Store</a>'
  })}</div>

<h2>O nosso</h2>
<div id="simpledrop">${fichaDoApp({
    nome: 'SimpleDrop',
    para: 'Para ter a bandeja e as pastas do Mac no mesmo lugar.',
    texto: `<p>Você arrasta até a borda e solta. Também abre com um atalho, no meio da tela, com busca. Se você ligar a opção, guarda também o que você copia. Comprime, converte, reduz imagens e separa as coisas por projeto. Os arquivos não saem do Mac.</p>${captura({ idioma, nome: 'acoes', alt: 'O menu de ações do SimpleDrop, com comprimir em ZIP, converter e reduzir pela metade', legenda: 'As ações do SimpleDrop num clique com o botão direito.' })}`,
    cuidado: 'Não tem app de iPhone, envio por link nem automação. É novo, de janeiro de 2027, e por enquanto só para Mac.',
    fatos: [`${precos.simpledrop}, uma vez, até 3 Macs`, '7 dias de teste', 'macOS 12 ou mais novo'],
    site: `<a href="${produto.endereco}">Página do SimpleDrop</a>`
  })}</div>

<h2>Como escolher sem errar</h2>
${passos([
    'Pense no que irrita hoje: o preço, o gesto de abrir ou algo que falta.',
    'Escolha dois da lista que resolvem isso. Não teste cinco.',
    'Use cada um por dois dias no trabalho normal.',
    'Fique com o que você abriu sem lembrar que era um teste.'
  ])}
<p>Se a sua dificuldade é só juntar arquivos de várias pastas, talvez nem precise de app. Veja <a href="${pastas}">cinco jeitos de fazer isso no Mac</a>.</p>
`,
  conferencia: 'Preços e requisitos lidos nas páginas oficiais de cada app em 1º de janeiro de 2027. Preços mudam. Confira antes de comprar.'
}

export const pt = {
  codigo: idioma,
  html: 'pt-BR',
  regiao: 'pt_BR',
  nome: 'Português',
  base: '/simpledrop/artigos/',
  paginaDoApp: produto.endereco,
  produto,
  dataEscrita: '1º de janeiro de 2027',
  interface: {
    pular: 'Pular para o conteúdo',
    artigos: 'Artigos',
    idiomas: 'Idiomas',
    trilha: 'Você está em',
    baixar: 'Testar 7 dias grátis',
    baixarCurto: 'Testar grátis',
    conhecer: 'Ver como funciona',
    assinatura: 'Por <b>ADOMN SOFTWARE</b>, que faz o SimpleDrop',
    conferido: 'Conferido em',
    final: 'Seu Mac pode ter um bolso.',
    finalTexto: 'O SimpleDrop segura seus arquivos na borda da tela. Pague uma vez, ' + precos.simpledrop + '. macOS 12 ou mais novo.',
    outros: 'Leia também',
    suporte: 'Suporte',
    privacidade: 'Privacidade',
    apps: 'Todos os apps'
  },
  indice: {
    titulo: 'Artigos sobre arquivos no Mac · SimpleDrop',
    descricao: 'Guias curtos para juntar, mover e guardar arquivos no Mac, e comparações de apps de bandeja com preços e datas.',
    h1: 'Artigos',
    chamada: 'Guias curtos para cuidar dos arquivos no Mac. Escritos por quem faz o SimpleDrop.'
  },
  artigos: [artigoPastas, artigoMover, artigoHistorico, artigoComparacao, artigoAlternativas]
}
