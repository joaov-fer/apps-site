import { aviso, captura, dica, escolhas, fichaDoApp, janelaDoFinder, passos, perguntas, resposta, tabela } from '../blocos.mjs'
import { ENDERECOS, PRECOS } from './comuns.mjs'
import { artigoHistorico, artigoMover } from './copiar/en.mjs'
import { en as produto } from './produto/en.mjs'

const idioma = 'en'
const precos = PRECOS.en
const { pastas, comparacao, alternativas } = ENDERECOS.en

const artigoPastas = {
  chave: 'pastas',
  endereco: pastas,
  titulo: 'Select files from different folders on a Mac: 5 ways',
  descricao: 'Finder can’t add up selections from two windows. Here is how to pick files from several folders with list view, search, tags and two more ways.',
  h1: 'How to select files from different folders on a Mac',
  chamada: 'Finder can’t add up selections from two windows. You can still grab everything at once. Here are five ways. Four need nothing installed.',
  resumo: 'Five ways to gather files from several folders. Four are already on your Mac.',
  cartaz: 'Files in different folders? Grab them all at once.',
  corpo: `
${resposta({
    titulo: 'Short answer',
    texto: '<p>Open the folder that holds the others and press <kbd>⌘</kbd> <kbd>2</kbd>. Click the small arrow next to each folder to see what’s inside. Then hold <kbd>⌘</kbd> and click each file. Drag one of them and the rest come along.</p>'
  })}

<h2>Which way fits you?</h2>
${escolhas([
    ['The folders live inside the same folder', '<a href="#list">List view</a>'],
    ['The files share a type or part of the name', '<a href="#search">Search</a>'],
    ['You’ll pick files little by little, over days', '<a href="#tags">Tags</a>'],
    ['You need to hand over a finished folder', '<a href="#folder">Temporary folder</a>'],
    ['You do this every week, with folders far apart', '<a href="#shelf">Shelf app</a>']
  ])}

<h2 id="list">1. List view</h2>
<p>This is the fastest way when the folders sit in the same place.</p>
${passos([
    'In Finder, open the folder that holds the others.',
    'Press <kbd>⌘</kbd> <kbd>2</kbd>. It’s the same as <b>View</b> › <b>as List</b>.',
    'Click the small arrow next to each folder. It opens right there, in the same window.',
    'Click the first file. Hold <kbd>⌘</kbd> and click the others, in any open folder.',
    'Drag one of the selected files. They all come along.'
  ])}
${janelaDoFinder({
    titulo: 'Project',
    alt: 'A list view window with three folders. Contracts and Photos are open, with one file selected in each.',
    legenda: 'Illustration: two folders open in the same list, with one file selected in each.',
    linhas: [
      { nome: 'Contracts', estado: 'aberta' },
      { nome: 'Contract.pdf', desenho: 'contrato', estado: 'dentro marcado' },
      { nome: 'Invoice.pdf', desenho: 'nota', estado: 'dentro' },
      { nome: 'Photos', estado: 'aberta' },
      { nome: 'Beach.jpg', desenho: 'praia', estado: 'dentro marcado' },
      { nome: 'Mountains.jpg', desenho: 'montanhas', estado: 'dentro' },
      { nome: 'Videos', estado: 'fechada' }
    ]
  })}
${dica('From the keyboard, select a folder and press <kbd>→</kbd> to open it or <kbd>←</kbd> to close it.')}

<h2 id="search">2. Finder search</h2>
<p>Use it when the files have something in common, like “all the PDFs” or “everything named contract”.</p>
${passos([
    'Open the folder that holds the others and press <kbd>⌘</kbd> <kbd>F</kbd>.',
    'Next to <b>Search</b>, click the name of the folder. If you leave it on <b>This Mac</b>, it looks through the whole computer.',
    'Type part of the name. Or use the <b>Kind</b> filter and pick PDF, image or another type.',
    'Press <kbd>⌘</kbd> <kbd>A</kbd> to select everything, or hold <kbd>⌘</kbd> and click to choose.'
  ])}
<p>The search looks inside every folder below. That’s why the results are already gathered for you.</p>

<h2 id="tags">3. Color tags</h2>
<p>This is the best way to choose slowly. The mark stays on the file until you remove it.</p>
${passos([
    'Right-click a file and pick a color.',
    'Do the same with the others, in any folder.',
    'In the Finder sidebar, click that color. The files show up together.',
    'Press <kbd>⌘</kbd> <kbd>A</kbd> and drag them all.',
    'When you’re done, remove the tag so the color is free again.'
  ])}
${dica('Can’t see the color in the sidebar? Open Finder’s settings, go to <b>Tags</b> and check the ones you want.')}

<h2 id="folder">4. Temporary folder</h2>
<p>It takes more work, but you end up with a folder ready to send or compress.</p>
${passos([
    'On the Desktop, press <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd> to create a folder.',
    'Drag the files into it <b>while holding <kbd>⌥</kbd> Option</b>. That way a copy goes in.',
    'Use the folder. Then delete it.'
  ])}
${dica('Careful: without Option, on the same disk, Finder <b>moves</b> the file. It leaves its original folder.')}

<h2 id="shelf">5. A shelf app</h2>
${aviso('This part is about SimpleDrop, the app we make. There are others, some of them free. See the <a href="' + alternativas + '">list with prices</a>.')}
<p>A shelf holds your files while you move between folders. In SimpleDrop it goes like this:</p>
${passos([
    'Drag the first file to the edge of the screen and drop it on the shelf.',
    'Open another folder and do the same. The original stays put: the shelf only keeps a shortcut to it.',
    'When you have everything, pull <b>Drag all</b> into the email, the website or the folder.'
  ])}
${captura({ idioma, nome: 'hero', alt: 'The SimpleDrop shelf holding six items, with the Drag all button', legenda: 'The SimpleDrop shelf with items from several places. “Drag all” takes the six of them.' })}
<p>You can also browse folders inside the shelf itself. Select the files, click <b>Add to shelf</b> and move on to the next folder.</p>
${captura({ idioma, nome: 'pastas', alt: 'The shelf showing the Downloads folder with three files selected', legenda: 'Your Mac’s folders open inside the shelf, with three files selected.' })}
<p>Is it worth it? If you do this every week, yes. If it’s just once, the ways above solve it for free.</p>

<h2>The most common mistake</h2>
<p>Pressing <kbd>⌘</kbd> <kbd>C</kbd> in one folder, copying again in another and pasting at the end. It doesn’t work: the second copy <b>replaces the first</b>. Only the last files get pasted.</p>

<h2>Questions</h2>
${perguntas([
    ['Can I select files in two windows at the same time?', 'No. Each window keeps its own selection, and only the one you’re using counts. Use list view to see the folders in a single window.'],
    ['How do I move the files instead of copying them?', 'Copy with <kbd>⌘</kbd> <kbd>C</kbd>. In the destination folder, press <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Finder moves them instead of pasting a copy.'],
    ['How do I select many files in a row?', 'In a list, click the first one, hold <kbd>⇧</kbd> and click the last one. Everything in between gets selected.']
  ])}
`,
  conferencia: 'Menu names checked on macOS 26.5. Finder steps checked against Apple’s help pages: <a href="https://support.apple.com/guide/mac-help/mchlp1378/mac">select items</a>, <a href="https://support.apple.com/guide/mac-help/mh35852/mac">drag and drop</a> and <a href="https://support.apple.com/guide/mac-help/mchlp15236/mac">tags</a>.'
}

const artigoComparacao = {
  chave: 'comparacao',
  endereco: comparacao,
  titulo: 'Dropover vs Yoink: prices and differences in 2027',
  descricao: 'Dropover or Yoink? Price, free trial, how each one opens, file actions, cloud links and iPhone. Data from the official pages, read on January 1, 2027.',
  h1: 'Dropover vs Yoink: which one should you pick?',
  chamada: 'Both hold your files while you switch windows on a Mac. The difference is what each one does next.',
  resumo: 'Price, free trial and what each one does, side by side.',
  cartaz: 'Dropover vs Yoink. Prices and differences, side by side.',
  corpo: `
${aviso('<b>Who’s writing:</b> we make SimpleDrop, which competes with both. The data comes from each app’s official pages, read on January 1, 2027. This is not a hands-on review.')}
${resposta({
    titulo: 'Short answer',
    texto: '<p><b>Pick Dropover</b> if you want to do things with your files: compress, convert, share by link, automate. You can also keep using it for free, with a short wait.</p><p><b>Pick Yoink</b> if you want something simple. It also keeps a history of what you copy and has an app for iPhone and iPad.</p>'
  })}

<h2>Side by side</h2>
${tabela({
    legenda: 'Dropover and Yoink, according to their official pages on January 1, 2027',
    cabecalho: ['', 'Dropover 5.4', 'Yoink 3.7'],
    linhas: [
      ['Price in the US', `${precos.dropover}, once`, `${precos.yoink}, once`],
      ['Free trial', '14 days. After that it stays free, with a 3-second wait', '28 days, if you download it from the website'],
      ['Where to buy', 'App Store', 'App Store, the app’s website or a Setapp subscription'],
      ['Needs', 'macOS 13 or later', 'macOS 12 or later'],
      ['How it opens', 'Shake the mouse while dragging, or use a shortcut, the notch or the menu bar', 'Shows up at the edge by itself when you start dragging, or with a shortcut'],
      ['Shelves', 'Many, with names and colors', 'One, which groups files into stacks'],
      ['Actions', 'ZIP, resize and convert images, extract text, PDF', 'Not mentioned on its page'],
      ['Share by link', 'Yes, with its own cloud, iCloud, Dropbox, Google Drive and others', 'Not mentioned on its page'],
      ['History of what you copy', 'We didn’t find it on the site. It pastes your last copy and reopens recent shelves', 'Yes. Leaves password managers out'],
      ['iPhone and iPad', 'Not mentioned on its page', 'Yes, with a separate app'],
      ['Automation', 'Apple Shortcuts, scripts and watched folders', 'Apple Shortcuts']
    ]
  })}

<h2>How they open changes everything</h2>
<p>With <b>Dropover</b>, you drag a file and shake the mouse. A small window appears where the pointer is. You can have several, one for each task.</p>
<p>With <b>Yoink</b>, you just start dragging. The shelf shows up by itself at the edge of the screen. You can change the place in its settings.</p>
<p>If you don’t want to learn a gesture, Yoink is more direct. If you juggle many things at once, Dropover keeps them apart better.</p>

<h2>What they really cost</h2>
<p>Neither is a subscription. You pay once.</p>
<p>The prices are close: ${precos.dropover} for <b>Dropover</b> and ${precos.yoink} for <b>Yoink</b>. The real difference comes after the trial. Dropover keeps working for free and only makes you wait 3 seconds. If you use it now and then, that may be enough.</p>

<h2>Which one to pick</h2>
${escolhas([
    ['I don’t want to pay', 'Dropover, free with the wait'],
    ['I share files by link', 'Dropover'],
    ['I want to find things I copied earlier', 'Yoink'],
    ['I move files between Mac and iPhone', 'Yoink'],
    ['I compress and convert all the time', 'Dropover'],
    ['My Mac is stuck on macOS 12', 'Yoink']
  ])}

<h2>What about SimpleDrop?</h2>
<p>That’s ours. It puts three things in one panel: the shelf, a history of what you copy and your Mac’s folders. It sits at the edge, like Yoink. With a shortcut, it opens in the middle of the screen, ready to search.</p>
<ul>
<li><b>History:</b> it’s off by default. If you turn it on, it keeps your texts, or everything you copy. Anything your password manager marks as a password is left out, as in Yoink. We didn’t find an automatic history on Dropover’s site.</li>
<li><b>Folders:</b> you open, search, move, rename and delete files without leaving the shelf. We didn’t find this on the Dropover and Yoink sites. Dropover copies and moves files to the folders you use most.</li>
<li><b>Actions:</b> it compresses to ZIP, converts and shrinks images, like Dropover.</li>
</ul>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop with the Downloads folder open and three files selected', legenda: 'In SimpleDrop, your Mac’s folders open inside the shelf.' })}
<p><b>What it doesn’t have:</b> an iPhone app, sharing by link, reading text in images, watched folders, or automation. Dropover does almost all of that, and Yoink has the iPhone app. If you need those, go with one of them. It’s also new: it came out in January 2027, and the others have years behind them.</p>
<p>It costs ${precos.simpledrop}, once, for up to 3 Macs, with a 7-day trial. It runs on macOS 12 or later.</p>

<h2>Our advice</h2>
<p>Try before you pay. All three let you. Use each one for two days in your real work and keep the one you open without thinking. If none fits, see <a href="${alternativas}">other options with prices</a>.</p>
`,
  conferencia: 'Sources, read on January 1, 2027: <a href="https://dropoverapp.com/">Dropover’s website</a>, <a href="https://apps.apple.com/us/app/id1355679052">Dropover on the App Store</a>, <a href="https://eternalstorms.at/yoink/mac/">Yoink’s website</a> and <a href="https://apps.apple.com/us/app/id457622435">Yoink on the App Store</a>. Prices change. Check before you buy.'
}

const artigoAlternativas = {
  chave: 'alternativas',
  endereco: alternativas,
  titulo: '8 Dropover alternatives for Mac, with 2027 prices',
  descricao: 'An honest list of Dropover alternatives: Yoink, Dockside, Unclutter, Dropzone and free options. With price, macOS version and who each one is for.',
  h1: 'Dropover alternatives for Mac',
  chamada: 'Eight apps that hold files while you switch windows. With price, macOS version and who each one is for.',
  resumo: 'Eight apps, three of them free, and who each one is for.',
  cartaz: '8 Dropover alternatives, with prices.',
  corpo: `
${aviso('<b>Who’s writing:</b> we make SimpleDrop, which is at the end of this list. The data comes from the official pages, read on January 1, 2027. We haven’t used all of them day to day.')}
${resposta({
    titulo: 'Short answer',
    texto: '<p><b>Simplest:</b> Yoink. <b>To also keep notes and what you copy:</b> Unclutter or Dockside. <b>To send files to servers:</b> Dropzone. <b>Free:</b> Boring Notch or Tokri.</p>'
  })}

<h2>You may not need to switch</h2>
<p>Dropover’s trial lasts 14 days, but the app doesn’t stop after that. It stays free, with a 3-second wait. If price is your only problem, try living with that for a week.</p>

<h2>Summary</h2>
${tabela({
    legenda: 'Prices and requirements on January 1, 2027',
    cabecalho: ['App', 'Best for', 'Price', 'macOS'],
    linhas: [
      ['<a href="#yoink">Yoink</a>', 'Something simple at the edge', precos.yoink, '12+'],
      ['<a href="#dockside">Dockside</a>', 'Working next to the Dock', precos.dockside, '13+'],
      ['<a href="#unclutter">Unclutter</a>', 'Files, notes and copies together', precos.unclutter, '10.13+'],
      ['<a href="#dropzone">Dropzone</a>', 'Sending to servers', precos.dropzone, '13+'],
      ['<a href="#boring">Boring Notch</a>', 'Using the notch', 'Free', '14+'],
      ['<a href="#tokri">Tokri</a>', 'Mac, Windows and Linux', 'Free', 'See its page'],
      ['<a href="#gladys">Gladys</a>', 'Taking items to your iPhone', 'Free', '13+'],
      ['<a href="#simpledrop">SimpleDrop</a> (ours)', 'A shelf with your Mac’s folders', precos.simpledrop, '12+']
    ]
  })}

<h2>Paid</h2>
<div id="yoink">${fichaDoApp({
    nome: 'Yoink',
    para: 'For people who want something simple.',
    texto: '<p>The shelf shows up at the edge when you start dragging. It keeps a history of what you copy and talks to the iPhone and iPad app, which is sold separately.</p>',
    cuidado: 'Its page says nothing about compressing or converting files. We compare the two in <a href="' + comparacao + '">Dropover vs Yoink</a>.',
    fatos: [`${precos.yoink}, once`, '28-day trial from the website', 'macOS 12 or later'],
    site: '<a href="https://eternalstorms.at/yoink/mac/">Yoink’s website</a>'
  })}</div>
<div id="dockside">${fichaDoApp({
    nome: 'Dockside',
    para: 'For people who live in the Dock.',
    texto: '<p>The shelf sits next to the Dock or at any edge. It has a history of what you copy, ZIP and quick notes.</p>',
    cuidado: 'It’s the cheapest paid app on this list.',
    fatos: [`${precos.dockside}, once, up to 3 Macs`, '14-day trial', 'macOS 13 or later'],
    site: '<a href="https://hachipoo.com/dockside-app">Dockside’s website</a>'
  })}</div>
<div id="unclutter">${fichaDoApp({
    nome: 'Unclutter',
    para: 'For files, notes and copies in one place.',
    texto: '<p>Move the mouse to the top of the screen, scroll down and a panel opens with three parts: files, notes and the history of what you copied.</p>',
    cuidado: 'It’s one of the most expensive here. It only pays off if you use all three parts.',
    fatos: [`${precos.unclutter}, once`, '10-day trial', 'macOS 10.13 or later'],
    site: '<a href="https://unclutterapp.com/">Unclutter’s website</a>'
  })}</div>
<div id="dropzone">${fichaDoApp({
    nome: 'Dropzone',
    para: 'For people who send files all day.',
    texto: '<p>You drop the file on an action and it does the rest: sends it over SFTP or Amazon S3, shrinks images, moves it to a folder, runs a shortcut.</p>',
    cuidado: 'If you only want to hold files, it’s more than you need.',
    fatos: [`${precos.dropzone}, once`, '14-day trial', 'macOS 13 or later'],
    site: '<a href="https://aptonic.com/">Dropzone’s website</a>'
  })}</div>

<h2>Free</h2>
<p>Two of these apps aren’t verified by Apple. The first time, macOS blocks them and you have to allow them in Settings or in Terminal. Only do that if you trust the publisher, and always download from the official page.</p>
<div id="boring">${fichaDoApp({
    nome: 'Boring Notch',
    para: 'For putting the notch to use.',
    texto: '<p>It turns the notch into an area with a file shelf, AirDrop, music and calendar. It’s open source.</p>',
    cuidado: 'Not verified by Apple.',
    fatos: ['Free', 'macOS 14 or later'],
    site: '<a href="https://github.com/TheBoredTeam/boring.notch">Boring Notch’s page</a>'
  })}</div>
<div id="tokri">${fichaDoApp({
    nome: 'Tokri',
    para: 'For people who also use Windows or Linux.',
    texto: '<p>It opens when you shake the mouse, like Dropover. It’s open source.</p>',
    cuidado: 'On the Mac, it’s not verified by Apple.',
    fatos: ['Free', 'Latest version: September 2026'],
    site: '<a href="https://github.com/ysuraj1999/tokri">Tokri’s page</a>'
  })}</div>
<div id="gladys">${fichaDoApp({
    nome: 'Gladys',
    para: 'For taking items from the Mac to the iPhone.',
    texto: '<p>It keeps files, texts and links with labels, and keeps everything the same on iPhone and iPad through iCloud.</p>',
    cuidado: 'The latest Mac version is from January 2024.',
    fatos: ['Free, accepts tips', 'macOS 13 or later'],
    site: '<a href="https://apps.apple.com/us/app/gladys/id1382386877">Gladys on the App Store</a>'
  })}</div>

<h2>Ours</h2>
<div id="simpledrop">${fichaDoApp({
    nome: 'SimpleDrop',
    para: 'For having the shelf and your Mac’s folders in one place.',
    texto: `<p>Drag to the edge and drop. It also opens with a shortcut, in the middle of the screen, with search. If you turn it on, it also keeps what you copy. It compresses, converts, shrinks images and keeps projects apart. Your files never leave the Mac.</p>${captura({ idioma, nome: 'acoes', alt: 'The SimpleDrop action menu, with compress to ZIP, convert and shrink by half', legenda: 'SimpleDrop’s actions, one right-click away.' })}`,
    cuidado: 'It has no iPhone app, sharing by link or automation. It’s new, from January 2027, and only for Mac for now.',
    fatos: [`${precos.simpledrop}, once, up to 3 Macs`, '7-day trial', 'macOS 12 or later'],
    site: `<a href="${produto.endereco}">SimpleDrop’s page</a>`
  })}</div>

<h2>How to choose well</h2>
${passos([
    'Think about what bothers you today: the price, the opening gesture or something missing.',
    'Pick two from the list that solve it. Don’t test five.',
    'Use each one for two days in your normal work.',
    'Keep the one you opened without remembering it was a trial.'
  ])}
<p>If all you need is to gather files from several folders, you may not need an app. See <a href="${pastas}">five ways to do it on a Mac</a>.</p>
`,
  conferencia: 'Prices and requirements read on each app’s official page on January 1, 2027. Prices change. Check before you buy.'
}

export const en = {
  codigo: idioma,
  html: 'en',
  regiao: 'en_US',
  nome: 'English',
  base: '/en/simpledrop/articles/',
  paginaDoApp: produto.endereco,
  produto,
  dataEscrita: 'January 1, 2027',
  interface: {
    pular: 'Skip to content',
    artigos: 'Articles',
    idiomas: 'Languages',
    trilha: 'You are in',
    baixar: 'Try free for 7 days',
    baixarCurto: 'Try free',
    conhecer: 'See how it works',
    assinatura: 'By <b>ADOMN SOFTWARE</b>, makers of SimpleDrop',
    conferido: 'Checked on',
    final: 'Your Mac could have a pocket.',
    finalTexto: 'SimpleDrop holds your files at the edge of the screen. Pay once, ' + precos.simpledrop + '. macOS 12 or later.',
    outros: 'Read next',
    suporte: 'Support',
    privacidade: 'Privacy',
    apps: 'All apps'
  },
  indice: {
    titulo: 'Articles about files on the Mac · SimpleDrop',
    descricao: 'Short guides to gather, move and keep files on a Mac, and comparisons of shelf apps with prices and dates.',
    h1: 'Articles',
    chamada: 'Short guides to handle files on a Mac. Written by the people who make SimpleDrop.'
  },
  artigos: [artigoPastas, artigoMover, artigoHistorico, artigoComparacao, artigoAlternativas]
}
