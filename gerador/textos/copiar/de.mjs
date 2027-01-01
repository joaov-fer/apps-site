import { aviso, captura, dica, escolhas, passos, perguntas, resposta, tabela } from '../../blocos.mjs'
import { ENDERECOS, PRECOS } from '../comuns.mjs'

const idioma = 'de'
const precos = PRECOS.de
const { pastas, comparacao, mover, historico } = ENDERECOS.de

export const artigoMover = {
  chave: 'mover',
  endereco: mover,
  titulo: 'Dateien am Mac ausschneiden: der richtige Kurzbefehl',
  descricao: 'Im Finder schneidet ⌘X keine Dateien aus. Kopiere mit ⌘C und setz mit ⌥⌘V ein: Die Datei wird bewegt, statt doppelt da zu sein. Auch per Menü.',
  h1: 'Dateien am Mac ausschneiden und einfügen',
  chamada: 'Im Finder kommt das Ausschneiden am Ende, nicht am Anfang. Erst kopierst du. Beim Einsetzen sagst du, dass du bewegen willst.',
  resumo: 'Der Kurzbefehl, der eine Datei bewegt, statt sie zu kopieren.',
  cartaz: 'Dateien am Mac ausschneiden: so geht es.',
  corpo: `
${resposta({
    titulo: 'Kurze Antwort',
    texto: '<p>Klick auf die Datei und drück <kbd>⌘</kbd> <kbd>C</kbd>. Öffne den Zielordner und drück <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Die Datei verlässt den alten Ordner und liegt im neuen.</p>'
  })}

<h2>Schritt für Schritt</h2>
${passos([
    'Klick im Finder auf die Datei. Für mehrere halte <kbd>⌘</kbd> und klick auf jede.',
    'Drück <kbd>⌘</kbd> <kbd>C</kbd>. Auf dem Bildschirm ändert sich noch nichts.',
    'Öffne den Ordner, in den sie soll.',
    'Drück <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Fertig, die Datei ist umgezogen.'
  ])}
${dica('Am falschen Ort gelandet? Drück gleich danach <kbd>⌘</kbd> <kbd>Z</kbd>, um es rückgängig zu machen.')}

<h2>Warum geht ⌘X nicht?</h2>
<p>Am Mac schneidet <kbd>⌘</kbd> <kbd>X</kbd> Text aus, keine Dateien. Im Finder entscheidest du erst am Ende, ob du kopierst oder bewegst.</p>
<p>Das hat etwas Gutes. Wenn du es dir unterwegs anders überlegst, liegt die Datei noch im alten Ordner.</p>

<h2>Über das Menü, ohne etwas zu merken</h2>
${passos([
    'Kopiere die Datei und öffne den Zielordner.',
    'Klick oben auf das Menü <b>Bearbeiten</b>.',
    'Halte <kbd>⌥</kbd> Option. Aus dem Einsetzen wird <b>Objekt hierherbewegen</b>. Klick darauf.'
  ])}

<h2>Durch Ziehen</h2>
<p>Beim Ziehen entscheidet der Mac nach dem Ziel. Eine Taste ändert das.</p>
${escolhas([
    ['In einen anderen Ordner auf demselben Laufwerk ziehen', 'Bewegt'],
    ['Dasselbe mit <kbd>⌥</kbd> Option', 'Kopiert'],
    ['Auf ein anderes Laufwerk ziehen, etwa einen USB-Stick', 'Kopiert'],
    ['Dasselbe mit <kbd>⌘</kbd> Command', 'Bewegt']
  ])}

<h2>Und wenn die Dateien in verschiedenen Ordnern liegen?</h2>
<p><kbd>⌘</kbd> <kbd>C</kbd> merkt sich nur die letzte Kopie. Wenn du in einem Ordner kopierst und dann in einem anderen, ist die erste weg. Beweg einen Ordner nach dem anderen oder sammle vorher alles. Hier sind <a href="${pastas}">fünf Wege, Dateien aus mehreren Ordnern zu sammeln</a>.</p>

<h2>Wenn du das den ganzen Tag machst</h2>
${aviso('Hier geht es um SimpleDrop, unsere App. Um ab und zu eine Datei zu bewegen, reicht der Kurzbefehl oben, und er kostet nichts.')}
<p>SimpleDrop öffnet die Ordner deines Mac in einem Fenster am Bildschirmrand. Zieh eine Datei auf einen Ordner, und sie wird bewegt. Mit <kbd>⌥</kbd> Option wird sie kopiert. Du kannst dort suchen, umbenennen und Ordner anlegen, ohne viele Finder-Fenster zu öffnen.</p>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop mit dem Ordner Downloads und drei ausgewählten Dateien', legenda: 'Die Ordner des Mac in SimpleDrop, mit drei ausgewählten Dateien.' })}
<p>Sie kostet ${precos.simpledrop}, einmalig, mit 7 Tagen zum Testen. Sie läuft ab macOS 12.</p>

<h2>Fragen</h2>
${perguntas([
    ['Geht das auch mit ganzen Ordnern?', 'Ja. Kopiere den Ordner mit <kbd>⌘</kbd> <kbd>C</kbd> und setz ihn mit <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd> ein. Alles darin kommt mit.'],
    ['Der Kurzbefehl macht nichts. Warum?', 'Schau, ob du die Datei kopiert hast und nicht ihren Namen. Schau auch, ob das Zielfenster vorn ist. In Textprogrammen macht derselbe Kurzbefehl etwas anderes: Er setzt den Stil ein.'],
    ['Wie lösche ich mit der Tastatur?', 'Klick auf die Datei und drück <kbd>⌘</kbd> <kbd>⌫</kbd>. Sie kommt in den Papierkorb.']
  ])}
`,
  conferencia: 'Kurzbefehle auf der Seite von Apple geprüft: <a href="https://support.apple.com/de-de/102650">Tastaturkurzbefehle auf dem Mac</a>. Menüname unter macOS 26.5 geprüft.'
}

export const artigoHistorico = {
  chave: 'historico',
  endereco: historico,
  titulo: 'Verlauf der Zwischenablage am Mac anzeigen',
  descricao: 'Ab macOS 26 drückst du ⌘ Leertaste und dann ⌘4, um Kopiertes zu sehen. Auf älteren Macs hilft nur eine App. Das sind deine Möglichkeiten.',
  h1: 'Verlauf der Zwischenablage am Mac anzeigen',
  chamada: 'macOS 26 hat einen eigenen Verlauf, in Spotlight. Davor merkt sich der Mac nur die letzte Kopie.',
  resumo: 'Wo der Verlauf in macOS steckt und was auf einem älteren Mac hilft.',
  cartaz: 'Alles wiederfinden, was du kopiert hast.',
  corpo: `
${resposta({
    titulo: 'Kurze Antwort',
    texto: '<p><b>macOS 26 oder neuer:</b> Drück <kbd>⌘</kbd> <kbd>Leertaste</kbd> und dann <kbd>⌘</kbd> <kbd>4</kbd>.</p><p><b>macOS 15 oder älter:</b> Es gibt keinen eingebauten Verlauf. Du brauchst eine App, und sie behält nur, was du ab dann kopierst.</p>'
  })}
${dica('Du weißt nicht, welches du hast? Klick auf den Apfel in der Ecke des Bildschirms und dann auf <b>Über diesen Mac</b>.')}

<h2>Mit macOS 26 oder neuer</h2>
${passos([
    'Drück <kbd>⌘</kbd> <kbd>Leertaste</kbd>, um Spotlight zu öffnen.',
    'Drück <kbd>⌘</kbd> <kbd>4</kbd> oder klick neben dem Suchfeld auf die Taste Zwischenablage.',
    'Beim ersten Mal fragt der Mac um Erlaubnis. Stimm zu, um den Verlauf einzuschalten.',
    'Such das Objekt, wähl es aus und drück <kbd>⌘</kbd> <kbd>C</kbd>.',
    'Klick dorthin, wo du es brauchst, und drück <kbd>⌘</kbd> <kbd>V</kbd>.'
  ])}

<h2>Wie lange bleibt alles gespeichert?</h2>
<p>Seit macOS 26.1 wählst du selbst: 30 Minuten, 8 Stunden oder 7 Tage. Das steht in <b>Systemeinstellungen</b> › <b>Spotlight</b> unter <b>Ergebnisse aus Zwischenablage</b>. Dort ist auch die Taste, die den Verlauf löscht.</p>

<h2>Auf einem älteren Mac</h2>
<p>Im Finder zeigt <b>Bearbeiten</b> › <b>Zwischenablage einblenden</b> nur die letzte Kopie. Für frühere brauchst du eine App, die beim Kopieren schon lief.</p>
${aviso('SimpleDrop in dieser Liste ist unsere App. Die Daten stammen von den offiziellen Seiten, gelesen am 1. Januar 2027. Die anderen haben wir nicht im Alltag getestet.')}
${tabela({
    legenda: 'Apps, die Kopiertes behalten, am 1. Januar 2027',
    cabecalho: ['App', 'Gut für', 'Preis', 'macOS'],
    linhas: [
      ['<a href="https://maccy.app/">Maccy</a>', 'Nur der Verlauf, sonst nichts', 'Gratis auf der Website', '14+'],
      ['<a href="https://eternalstorms.at/yoink/mac/">Yoink</a>', 'Verlauf und Dateiablage', precos.yoink, '12+'],
      ['<a href="/de/simpledrop/">SimpleDrop</a> (unsere)', 'Verlauf, Ablage und Ordner zusammen', precos.simpledrop, '12+']
    ]
  })}

<h2>Was passt zu dir?</h2>
${escolhas([
    ['Ich habe macOS 26 und will nur einen Text finden', 'Spotlight, schon auf dem Mac'],
    ['Mein Mac ist älter und ich will nichts zahlen', 'Maccy'],
    ['Ich kopiere Texte und sammle auch Dateien', 'Yoink oder SimpleDrop'],
    ['Ich will etwas länger als 7 Tage behalten', 'Eine App']
  ])}
<p>Du schwankst zwischen Yoink und SimpleDrop? Im <a href="${comparacao}">Vergleich mit Dropover</a> geht es um alle drei.</p>

<h2>So schaltest du ihn in SimpleDrop ein</h2>
<p>Der Verlauf ist am Anfang aus. Du entscheidest.</p>
${passos([
    'Klick auf das Symbol von SimpleDrop in der Menüleiste.',
    'Wähl unter <b>Kopiertes behalten</b> entweder <b>Nur Text</b> oder <b>Alles</b>.',
    'Um etwas wiederzufinden, drück die rechte <kbd>⌥</kbd> und <kbd>?</kbd>. Die Ablage öffnet sich in der Mitte des Bildschirms. Tipp einen Teil des Textes.',
    'Drück <kbd>↵</kbd>, um ihn wieder zu kopieren. Dann setz ihn ein.'
  ])}
${captura({ idioma, nome: 'busca', alt: 'Die Ablage von SimpleDrop in der Mitte des Bildschirms mit einer Suche und den Ergebnissen', legenda: 'Die Suche von SimpleDrop schaut auf Dateinamen und auch in deine Texte.' })}

<h2>Und Passwörter?</h2>
<p>Ein Verlauf kann Dinge behalten, die du nicht behalten wolltest. Bei Spotlight warnt Apple selbst, dass sensible Daten auftauchen können. In SimpleDrop bleibt außen vor, was dein Passwortmanager als Passwort markiert. Ein Passwort, das du aus einer Notiz kopierst, hat diese Markierung nicht und kommt deshalb wie jeder Text hinein.</p>

<h2>Fragen</h2>
${perguntas([
    ['Kann ich etwas von vorher zurückholen?', 'Nein. Ohne Verlauf behält der Mac nur die letzte Kopie. Jede neue Kopie löscht die vorige.'],
    ['Bleibt der Verlauf in Spotlight für immer?', 'Nein. Nach höchstens 7 Tagen ist Schluss. Ein Text, den du ständig brauchst, ist in der App Notizen besser aufgehoben.'],
    ['⌘4 hat nichts geöffnet. Was nun?', 'Öffne zuerst Spotlight mit <kbd>⌘</kbd> <kbd>Leertaste</kbd>. <kbd>⌘</kbd> <kbd>4</kbd> geht nur, wenn es offen ist, ab macOS 26.']
  ])}
`,
  conferencia: 'Quellen, gelesen am 1. Januar 2027: <a href="https://support.apple.com/de-de/guide/mac-help/mchl40d5b86b/mac">Hilfe von Apple zum Verlauf in Spotlight</a>, <a href="https://www.macrumors.com/2025/11/04/more-spotlight-clipboard-settings-macos-26-1/">MacRumors zur Speicherdauer</a>, <a href="https://maccy.app/">Maccy</a> und <a href="https://eternalstorms.at/yoink/mac/">Yoink</a>. Menünamen unter macOS 26.5 geprüft.'
}
