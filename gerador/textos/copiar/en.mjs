import { aviso, captura, dica, escolhas, passos, perguntas, resposta, tabela } from '../../blocos.mjs'
import { ENDERECOS, PRECOS } from '../comuns.mjs'

const idioma = 'en'
const precos = PRECOS.en
const { pastas, comparacao, mover, historico } = ENDERECOS.en

export const artigoMover = {
  chave: 'mover',
  endereco: mover,
  titulo: 'Cut and paste files on a Mac: the right shortcut',
  descricao: 'In Finder, ⌘X does not cut files. Copy with ⌘C and paste with ⌥⌘V: the file moves instead of being duplicated. Also from the menu and by dragging.',
  h1: 'How to cut and paste files on a Mac',
  chamada: 'In Finder, the cut comes at the end, not at the start. First you copy. When you paste, you say you want to move.',
  resumo: 'The shortcut that moves a file instead of making a copy.',
  cartaz: 'Cut and paste files on a Mac: the right shortcut.',
  corpo: `
${resposta({
    titulo: 'Short answer',
    texto: '<p>Click the file and press <kbd>⌘</kbd> <kbd>C</kbd>. Open the destination folder and press <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. The file leaves the old folder and lands in the new one.</p>'
  })}

<h2>Step by step</h2>
${passos([
    'In Finder, click the file. To pick several, hold <kbd>⌘</kbd> and click each one.',
    'Press <kbd>⌘</kbd> <kbd>C</kbd>. Nothing changes on screen yet.',
    'Open the folder where it should go.',
    'Press <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Done, the file has moved.'
  ])}
${dica('Moved it to the wrong place? Press <kbd>⌘</kbd> <kbd>Z</kbd> right away to undo.')}

<h2>Why doesn’t ⌘X work?</h2>
<p>On a Mac, <kbd>⌘</kbd> <kbd>X</kbd> cuts text, not files. In Finder, you choose between copying and moving at the very end.</p>
<p>There is an upside. If you change your mind halfway, the file is still in its original folder.</p>

<h2>From the menu, nothing to memorize</h2>
${passos([
    'Copy the file and open the destination folder.',
    'Click the <b>Edit</b> menu at the top of the screen.',
    'Hold <kbd>⌥</kbd> Option. The paste command turns into <b>Move Item Here</b>. Click it.'
  ])}

<h2>By dragging</h2>
<p>When you drag, the Mac decides based on where you drop. One key changes that.</p>
${escolhas([
    ['Drag to another folder on the same disk', 'Moves'],
    ['The same, holding <kbd>⌥</kbd> Option', 'Copies'],
    ['Drag to another disk, like a USB drive', 'Copies'],
    ['The same, holding <kbd>⌘</kbd> Command', 'Moves']
  ])}

<h2>What if the files are in different folders?</h2>
<p><kbd>⌘</kbd> <kbd>C</kbd> only remembers your last copy. If you copy in one folder and then in another, the first one is lost. Move one folder at a time, or gather everything first. See <a href="${pastas}">five ways to gather files from several folders</a>.</p>

<h2>When you do this all day</h2>
${aviso('This part is about SimpleDrop, which is our app. To move a file now and then, the shortcut above does the job for free.')}
<p>SimpleDrop opens your Mac’s folders in a panel at the edge of the screen. Drag a file onto a folder and it moves there. Hold <kbd>⌥</kbd> Option and it’s copied. You can search, rename and create folders right there, without piling up Finder windows.</p>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop with the Downloads folder open and three files selected', legenda: 'Your Mac’s folders open in SimpleDrop, with three files selected.' })}
<p>It costs ${precos.simpledrop}, once, with a 7-day trial. It runs on macOS 12 or later.</p>

<h2>Questions</h2>
${perguntas([
    ['Does it work with whole folders?', 'Yes. Copy the folder with <kbd>⌘</kbd> <kbd>C</kbd> and paste with <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Everything inside goes along.'],
    ['The shortcut did nothing. Why?', 'Check that you copied the file and not its name. Also check that the destination window is in front. In text apps, the same shortcut does something else: it pastes the style.'],
    ['How do I delete with the keyboard?', 'Click the file and press <kbd>⌘</kbd> <kbd>⌫</kbd>. It goes to the Trash.']
  ])}
`,
  conferencia: 'Shortcuts checked on Apple’s page: <a href="https://support.apple.com/en-us/102650">Mac keyboard shortcuts</a>. Menu name checked on macOS 26.5.'
}

export const artigoHistorico = {
  chave: 'historico',
  endereco: historico,
  titulo: 'Clipboard history on a Mac: how to see it',
  descricao: 'On macOS 26 or later, press ⌘ Space and then ⌘4 to see what you copied. On older Macs, only an app keeps a history. Here are your options.',
  h1: 'How to see your clipboard history on a Mac',
  chamada: 'macOS 26 got its own history, inside Spotlight. Before that, a Mac only remembers your last copy.',
  resumo: 'Where macOS keeps the history, and what to do on an older Mac.',
  cartaz: 'See everything you copied on your Mac.',
  corpo: `
${resposta({
    titulo: 'Short answer',
    texto: '<p><b>macOS 26 or later:</b> press <kbd>⌘</kbd> <kbd>Space</kbd>, then <kbd>⌘</kbd> <kbd>4</kbd>.</p><p><b>macOS 15 or earlier:</b> there is no built-in history. You need an app, and it only keeps what you copy from then on.</p>'
  })}
${dica('Not sure which one you have? Click the apple in the corner of the screen, then <b>About This Mac</b>.')}

<h2>On macOS 26 or later</h2>
${passos([
    'Press <kbd>⌘</kbd> <kbd>Space</kbd> to open Spotlight.',
    'Press <kbd>⌘</kbd> <kbd>4</kbd>, or click the Clipboard button next to the search field.',
    'The first time, your Mac asks for permission. Accept to turn the history on.',
    'Find the item, select it and press <kbd>⌘</kbd> <kbd>C</kbd>.',
    'Click where you want it and press <kbd>⌘</kbd> <kbd>V</kbd>.'
  ])}

<h2>How long does it keep things?</h2>
<p>Since macOS 26.1, you choose: 30 minutes, 8 hours or 7 days. It’s in <b>System Settings</b> › <b>Spotlight</b>, under <b>Results from Clipboard</b>. The button to clear the history is there too.</p>

<h2>On an older Mac</h2>
<p>In Finder, <b>Edit</b> › <b>Show Clipboard</b> shows only your last copy. To see earlier ones, you need an app that was already running when you copied.</p>
${aviso('SimpleDrop, in this list, is our app. The data comes from the official pages, read on January 1, 2027. We have not used the others hands-on.')}
${tabela({
    legenda: 'Apps that keep what you copy, on January 1, 2027',
    cabecalho: ['App', 'Best for', 'Price', 'macOS'],
    linhas: [
      ['<a href="https://maccy.app/">Maccy</a>', 'Just the history, nothing else', 'Free on its site', '14+'],
      ['<a href="https://eternalstorms.at/yoink/mac/">Yoink</a>', 'History and a file shelf', precos.yoink, '12+'],
      ['<a href="/en/simpledrop/">SimpleDrop</a> (ours)', 'History, shelf and folders together', precos.simpledrop, '12+']
    ]
  })}

<h2>Which one to use?</h2>
${escolhas([
    ['I have macOS 26 and just want to find some text', 'Spotlight, already on your Mac'],
    ['My Mac is older and I don’t want to pay', 'Maccy'],
    ['I copy text and also gather files', 'Yoink or SimpleDrop'],
    ['I want to keep things for more than 7 days', 'An app']
  ])}
<p>Torn between Yoink and SimpleDrop? See the <a href="${comparacao}">comparison with Dropover</a>, which covers all three.</p>

<h2>How to turn it on in SimpleDrop</h2>
<p>The history is off by default. It’s your call.</p>
${passos([
    'Click the SimpleDrop icon in the menu bar.',
    'Under <b>Keep what I copy</b>, choose <b>Text only</b> or <b>Everything</b>.',
    'To find a copy, press right <kbd>⌥</kbd> and <kbd>?</kbd>. The shelf opens in the middle of the screen. Type part of the text.',
    'Press <kbd>↵</kbd> to copy it again. Then paste.'
  ])}
${captura({ idioma, nome: 'busca', alt: 'The SimpleDrop shelf in the middle of the screen, with a search and its results', legenda: 'SimpleDrop’s search looks at file names and inside your texts too.' })}

<h2>What about passwords?</h2>
<p>A history can keep things you didn’t mean to keep. In Spotlight, Apple itself warns that sensitive information may appear. In SimpleDrop, anything your password manager marks as a password is left out. A password copied from a note has no such mark, so it goes in like any other text.</p>

<h2>Questions</h2>
${perguntas([
    ['Can I recover something I copied before turning it on?', 'No. Without a history, the Mac keeps only the last copy. Each new copy erases the one before.'],
    ['Does the Spotlight history last forever?', 'No. The maximum is 7 days. For text you use all the time, the Notes app is a better place.'],
    ['⌘4 did nothing. Now what?', 'Open Spotlight first with <kbd>⌘</kbd> <kbd>Space</kbd>. <kbd>⌘</kbd> <kbd>4</kbd> only works while it is open, on macOS 26 or later.']
  ])}
`,
  conferencia: 'Sources, read on January 1, 2027: <a href="https://support.apple.com/guide/mac-help/mchl40d5b86b/mac">Apple’s help on clipboard history in Spotlight</a>, <a href="https://www.macrumors.com/2025/11/04/more-spotlight-clipboard-settings-macos-26-1/">MacRumors on how long it lasts</a>, <a href="https://maccy.app/">Maccy</a> and <a href="https://eternalstorms.at/yoink/mac/">Yoink</a>. Menu names checked on macOS 26.5.'
}
