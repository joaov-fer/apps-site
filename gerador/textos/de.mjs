import { aviso, captura, dica, escolhas, fichaDoApp, janelaDoFinder, passos, perguntas, resposta, tabela } from '../blocos.mjs'
import { ENDERECOS, PRECOS } from './comuns.mjs'
import { artigoHistorico, artigoMover } from './copiar/de.mjs'
import { de as produto } from './produto/de.mjs'

const idioma = 'de'
const precos = PRECOS.de
const { pastas, comparacao, alternativas } = ENDERECOS.de

const artigoPastas = {
  chave: 'pastas',
  endereco: pastas,
  titulo: 'Dateien aus verschiedenen Ordnern auswählen: 5 Wege am Mac',
  descricao: 'Der Finder zählt die Auswahl aus zwei Fenstern nicht zusammen. So sammelst du Dateien aus mehreren Ordnern: Liste, Suche, Tags, Ordner oder Ablage.',
  h1: 'Dateien aus verschiedenen Ordnern am Mac auswählen',
  chamada: 'Der Finder zählt die Auswahl aus zwei Fenstern nicht zusammen. Du kannst trotzdem alles auf einmal nehmen. Hier sind fünf Wege. Für vier musst du nichts installieren.',
  resumo: 'Fünf Wege, Dateien aus mehreren Ordnern zu sammeln. Vier sind schon im Mac.',
  cartaz: 'Dateien in verschiedenen Ordnern? Nimm alle auf einmal.',
  corpo: `
${resposta({
    titulo: 'Kurze Antwort',
    texto: '<p>Öffne den Ordner, in dem die anderen liegen, und drücke <kbd>⌘</kbd> <kbd>2</kbd>. Klicke auf den kleinen Pfeil neben jedem Ordner, um den Inhalt zu sehen. Halte dann <kbd>⌘</kbd> gedrückt und klicke auf jede Datei. Zieh eine davon, und die anderen kommen mit.</p>'
  })}

<h2>Welcher Weg passt?</h2>
${escolhas([
    ['Die Ordner liegen im selben Ordner', '<a href="#liste">Listenansicht</a>'],
    ['Die Dateien haben den gleichen Typ oder einen Teil des Namens gemeinsam', '<a href="#suche">Suche</a>'],
    ['Du suchst sie nach und nach aus, über mehrere Tage', '<a href="#tags">Tags</a>'],
    ['Du musst einen fertigen Ordner abgeben', '<a href="#ordner">Temporärer Ordner</a>'],
    ['Du machst das jede Woche, und die Ordner liegen weit auseinander', '<a href="#ablage">Ablage-App</a>']
  ])}

<h2 id="liste">1. Listenansicht</h2>
<p>Das ist der schnellste Weg, wenn die Ordner am selben Ort liegen.</p>
${passos([
    'Öffne im Finder den Ordner, in dem die anderen liegen.',
    'Drücke <kbd>⌘</kbd> <kbd>2</kbd>. Das ist dasselbe wie <b>Darstellung</b> › <b>Als Liste</b>.',
    'Klicke auf den kleinen Pfeil neben jedem Ordner. Er öffnet sich direkt dort, im selben Fenster.',
    'Klicke auf die erste Datei. Halte <kbd>⌘</kbd> gedrückt und klicke auf die anderen, egal in welchem offenen Ordner.',
    'Zieh eine der ausgewählten Dateien. Alle kommen mit.'
  ])}
${janelaDoFinder({
    titulo: 'Projekt',
    alt: 'Ein Fenster in Listenansicht mit drei Ordnern. Fotos und Verträge sind offen, in jedem ist eine Datei ausgewählt.',
    legenda: 'Illustration: zwei offene Ordner in derselben Liste, in jedem ist eine Datei ausgewählt.',
    linhas: [
      { nome: 'Fotos', estado: 'aberta' },
      { nome: 'Berge.jpg', desenho: 'montanhas', estado: 'dentro' },
      { nome: 'Strand.jpg', desenho: 'praia', estado: 'dentro marcado' },
      { nome: 'Verträge', estado: 'aberta' },
      { nome: 'Rechnung.pdf', desenho: 'nota', estado: 'dentro' },
      { nome: 'Vertrag.pdf', desenho: 'contrato', estado: 'dentro marcado' },
      { nome: 'Videos', estado: 'fechada' }
    ]
  })}
${dica('Mit der Tastatur: Ordner auswählen und <kbd>→</kbd> zum Öffnen oder <kbd>←</kbd> zum Schließen drücken.')}

<h2 id="suche">2. Suche im Finder</h2>
<p>Gut, wenn die Dateien etwas gemeinsam haben, zum Beispiel „alle PDFs“ oder „alles mit Vertrag im Namen“.</p>
${passos([
    'Öffne den Ordner, in dem die anderen liegen, und drücke <kbd>⌘</kbd> <kbd>F</kbd>.',
    'Klicke neben <b>Suchen</b> auf den Namen des Ordners. Bleibt <b>Diesen Mac</b> ausgewählt, wird der ganze Computer durchsucht.',
    'Tippe einen Teil des Namens. Oder nimm den Filter <b>Art</b> und wähle PDF, Bild oder etwas anderes.',
    'Drücke <kbd>⌘</kbd> <kbd>A</kbd>, um alle auszuwählen, oder klicke mit <kbd>⌘</kbd> auf einzelne.'
  ])}
<p>Die Suche schaut auch in die Unterordner. Deshalb steht im Ergebnis schon alles zusammen.</p>

<h2 id="tags">3. Farbige Tags</h2>
<p>Am besten, wenn du in Ruhe auswählen willst. Die Markierung bleibt an der Datei, bis du sie entfernst.</p>
${passos([
    'Klicke mit der rechten Maustaste auf eine Datei und wähle eine Farbe.',
    'Mach dasselbe mit den anderen, egal in welchem Ordner.',
    'Klicke in der Seitenleiste des Finders auf diese Farbe. Die Dateien erscheinen zusammen.',
    'Drücke <kbd>⌘</kbd> <kbd>A</kbd> und zieh alle.',
    'Entferne am Ende den Tag, damit die Farbe wieder frei ist.'
  ])}
${dica('Die Farbe fehlt in der Seitenleiste? Öffne die Einstellungen des Finders, geh zu <b>Tags</b> und hake die an, die du sehen willst.')}

<h2 id="ordner">4. Temporärer Ordner</h2>
<p>Das dauert etwas länger, aber du hast am Ende einen Ordner, den du verschicken oder komprimieren kannst.</p>
${passos([
    'Drücke auf dem Schreibtisch <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd>, um einen Ordner zu erstellen.',
    'Zieh die Dateien hinein und <b>halte dabei <kbd>⌥</kbd> Option gedrückt</b>. So landet eine Kopie darin.',
    'Benutze den Ordner. Danach kannst du ihn löschen.'
  ])}
${dica('Achtung: Ohne Option <b>bewegt</b> der Finder die Datei, wenn sie auf demselben Laufwerk bleibt. Sie ist dann nicht mehr im alten Ordner.')}

<h2 id="ablage">5. Eine Ablage-App</h2>
${aviso('Hier geht es um SimpleDrop, unsere eigene App. Es gibt andere, manche sind kostenlos. Hier ist die <a href="' + alternativas + '">Liste mit Preisen</a>.')}
<p>Eine Ablage hält deine Dateien fest, während du den Ordner wechselst. In SimpleDrop geht das so:</p>
${passos([
    'Zieh die erste Datei an den Bildschirmrand und leg sie in die Ablage.',
    'Öffne einen anderen Ordner und mach dasselbe. Das Original bleibt, wo es ist: Die Ablage merkt sich nur den Weg dorthin.',
    'Wenn alles da ist, zieh <b>Alle ziehen</b> in die E-Mail, auf die Website oder in den Ordner.'
  ])}
${captura({ idioma, nome: 'hero', alt: 'Die Ablage von SimpleDrop mit sechs Objekten und der Schaltfläche Alle ziehen', legenda: 'Die Ablage von SimpleDrop mit Objekten von verschiedenen Orten. „Alle ziehen“ nimmt alle sechs.' })}
<p>Du kannst die Ordner auch direkt in der Ablage durchsuchen. Wähle die Dateien aus, klicke auf <b>Zur Ablage hinzufügen</b> und geh zum nächsten Ordner.</p>
${captura({ idioma, nome: 'pastas', alt: 'Die Ablage mit dem Ordner Downloads und drei ausgewählten Dateien', legenda: 'Die Ordner des Mac, geöffnet in der Ablage, mit drei ausgewählten Dateien.' })}
<p>Lohnt sich das? Wenn du es jede Woche machst, ja. Für ein einziges Mal reichen die Wege oben, und die kosten nichts.</p>

<h2>Der häufigste Fehler</h2>
<p>In einem Ordner <kbd>⌘</kbd> <kbd>C</kbd> drücken, in einem anderen noch einmal kopieren und am Ende einsetzen. Das klappt nicht: Die zweite Kopie <b>ersetzt die erste</b>. Nur die letzten Dateien werden eingesetzt.</p>

<h2>Fragen</h2>
${perguntas([
    ['Kann ich in zwei Fenstern gleichzeitig auswählen?', 'Nein. Jedes Fenster hat seine eigene Auswahl, und nur die im aktiven Fenster zählt. In der Listenansicht siehst du die Ordner in einem einzigen Fenster.'],
    ['Wie bewege ich Dateien, statt sie zu kopieren?', 'Kopiere mit <kbd>⌘</kbd> <kbd>C</kbd>. Drücke im Zielordner <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Der Finder bewegt sie, statt eine Kopie einzusetzen.'],
    ['Wie wähle ich mehrere Dateien hintereinander aus?', 'Klicke in der Liste auf die erste, halte <kbd>⇧</kbd> gedrückt und klicke auf die letzte. Alles dazwischen wird ausgewählt.']
  ])}
`,
  conferencia: 'Menünamen geprüft unter macOS 26.5. Schritte im Finder geprüft in der Hilfe von Apple: <a href="https://support.apple.com/de-de/guide/mac-help/mchlp1378/mac">Objekte auswählen</a>, <a href="https://support.apple.com/de-de/guide/mac-help/mh35852/mac">Drag &amp; Drop</a> und <a href="https://support.apple.com/de-de/guide/mac-help/mchlp15236/mac">Tags</a>.'
}

const artigoComparacao = {
  chave: 'comparacao',
  endereco: comparacao,
  titulo: 'Dropover oder Yoink: Preise und Unterschiede 2027',
  descricao: 'Dropover oder Yoink? Preis, Testphase, Öffnen, Aktionen, Cloud und iPhone im Vergleich. Daten von den offiziellen Seiten, gelesen am 1. Januar 2027.',
  h1: 'Dropover oder Yoink: Was passt zu dir?',
  chamada: 'Beide halten deine Dateien fest, während du am Mac das Fenster wechselst. Der Unterschied liegt darin, was danach geht.',
  resumo: 'Preis, Testphase und was jede App kann, nebeneinander.',
  cartaz: 'Dropover oder Yoink. Preise und Unterschiede im Vergleich.',
  corpo: `
${aviso('<b>Wer schreibt:</b> Wir machen SimpleDrop, eine Konkurrenz zu beiden. Die Daten stammen von den offiziellen Seiten der Apps, gelesen am 1. Januar 2027. Das ist kein Praxistest.')}
${resposta({
    titulo: 'Kurze Antwort',
    texto: '<p><b>Nimm Dropover</b>, wenn du mit deinen Dateien etwas machen willst: komprimieren, umwandeln, per Link teilen, automatisieren. Du kannst es auch kostenlos weiter nutzen, mit kurzer Wartezeit.</p><p><b>Nimm Yoink</b>, wenn du etwas Einfaches willst. Es merkt sich außerdem, was du kopiert hast, und es gibt eine App für iPhone und iPad.</p>'
  })}

<h2>Im direkten Vergleich</h2>
${tabela({
    legenda: 'Dropover und Yoink laut ihren offiziellen Seiten am 1. Januar 2027',
    cabecalho: ['', 'Dropover 5.4', 'Yoink 3.7'],
    linhas: [
      ['Preis in Deutschland', `${precos.dropover}, einmalig`, `${precos.yoink}, einmalig`],
      ['Kostenlos testen', '14 Tage. Danach bleibt es kostenlos, mit 3 Sekunden Wartezeit', '28 Tage, beim Laden von der Website'],
      ['Wo kaufen', 'App Store', 'App Store, Website der App oder Setapp-Abo'],
      ['Braucht', 'macOS 13 oder neuer', 'macOS 12 oder neuer'],
      ['So öffnet es sich', 'Maus beim Ziehen schütteln, Kurzbefehl, Notch oder Menüleiste', 'Erscheint von selbst am Rand, sobald du etwas ziehst, oder per Kurzbefehl'],
      ['Ablagen', 'Mehrere, mit Namen und Farbe', 'Eine, die Dateien zu Stapeln bündelt'],
      ['Aktionen', 'ZIP, Bilder verkleinern und umwandeln, Text auslesen, PDF', 'Auf der Seite nicht erwähnt'],
      ['Per Link teilen', 'Ja, mit eigener Cloud, iCloud, Dropbox, Google Drive und anderen', 'Auf der Seite nicht erwähnt'],
      ['Verlauf der Zwischenablage', 'Auf der Website nicht gefunden. Es setzt die letzte Kopie ein und öffnet frühere Ablagen wieder', 'Ja. Passwortmanager bleiben außen vor'],
      ['iPhone und iPad', 'Auf der Seite nicht erwähnt', 'Ja, mit eigener App'],
      ['Automatisierung', 'Kurzbefehle von Apple, Skripte und überwachte Ordner', 'Kurzbefehle von Apple']
    ]
  })}

<h2>Das Öffnen macht den Unterschied</h2>
<p>Bei <b>Dropover</b> ziehst du eine Datei und schüttelst die Maus. Ein kleines Fenster erscheint beim Mauszeiger. Du kannst mehrere haben, eins für jede Aufgabe.</p>
<p>Bei <b>Yoink</b> fängst du einfach an zu ziehen. Die Ablage erscheint von selbst am Bildschirmrand. Den Ort kannst du in den Einstellungen ändern.</p>
<p>Wenn du keine Geste lernen willst, ist Yoink direkter. Wenn du vieles gleichzeitig machst, trennt Dropover es besser.</p>

<h2>Was es wirklich kostet</h2>
<p>Keine der beiden Apps ist ein Abo. Du zahlst einmal.</p>
<p>Die Preise liegen nah beieinander: ${precos.dropover} für <b>Dropover</b>, ${precos.yoink} für <b>Yoink</b>. Der Unterschied kommt nach der Testphase. Dropover läuft kostenlos weiter und lässt dich nur 3 Sekunden warten. Wenn du es ab und zu brauchst, kann das reichen.</p>

<h2>Welche App passt?</h2>
${escolhas([
    ['Ich will nichts bezahlen', 'Dropover, kostenlos mit Wartezeit'],
    ['Ich teile Dateien per Link', 'Dropover'],
    ['Ich will früher Kopiertes wiederfinden', 'Yoink'],
    ['Ich schicke Dateien zwischen Mac und iPhone hin und her', 'Yoink'],
    ['Ich komprimiere und wandle ständig um', 'Dropover'],
    ['Mein Mac ist bei macOS 12 geblieben', 'Yoink']
  ])}

<h2>Und SimpleDrop?</h2>
<p>Das ist unsere App. Sie vereint drei Dinge in einem Fenster: die Ablage, einen Verlauf von allem, was du kopierst, und die Ordner deines Mac. Sie sitzt am Rand, wie Yoink. Per Kurzbefehl öffnet sie sich in der Mitte des Bildschirms, bereit zum Suchen.</p>
<ul>
<li><b>Verlauf:</b> Er ist am Anfang aus. Wenn du ihn einschaltest, behält er deine Texte oder alles, was du kopierst. Was dein Passwortmanager als Passwort markiert, bleibt außen vor, wie bei Yoink. Auf der Website von Dropover haben wir keinen automatischen Verlauf gefunden.</li>
<li><b>Ordner:</b> Du öffnest, suchst, bewegst, benennst um und löschst Dateien, ohne die Ablage zu verlassen. Auf den Websites von Dropover und Yoink haben wir das nicht gefunden. Dropover kopiert und bewegt Dateien in die Ordner, die du oft nutzt.</li>
<li><b>Aktionen:</b> Sie komprimiert als ZIP, wandelt um und verkleinert Bilder, wie Dropover.</li>
</ul>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop mit dem Ordner Downloads und drei ausgewählten Dateien', legenda: 'In SimpleDrop öffnen sich die Ordner des Mac in der Ablage.' })}
<p><b>Was sie nicht hat:</b> eine App fürs iPhone, Teilen per Link, Text aus Bildern lesen, überwachte Ordner und Automatisierung. Dropover kann fast alles davon, und Yoink hat die App fürs iPhone. Wenn du das brauchst, nimm eine der beiden. Sie ist auch neu: Sie kam im Januar 2027 heraus, die anderen gibt es seit Jahren.</p>
<p>Sie kostet ${precos.simpledrop}, einmalig, für bis zu 3 Macs, mit 7 Tagen zum Testen. Sie läuft ab macOS 12.</p>

<h2>Unser Rat</h2>
<p>Teste, bevor du zahlst. Das geht bei allen dreien. Nutze jede zwei Tage bei deiner echten Arbeit und behalte die, die du öffnest, ohne nachzudenken. Passt keine, findest du hier <a href="${alternativas}">weitere Apps mit Preisen</a>.</p>
`,
  conferencia: 'Quellen, gelesen am 1. Januar 2027: <a href="https://dropoverapp.com/">Website von Dropover</a>, <a href="https://apps.apple.com/de/app/id1355679052">Dropover im App Store</a>, <a href="https://eternalstorms.at/yoink/mac/">Website von Yoink</a> und <a href="https://apps.apple.com/de/app/id457622435">Yoink im App Store</a>. Preise ändern sich. Schau vor dem Kauf noch einmal nach.'
}

const artigoAlternativas = {
  chave: 'alternativas',
  endereco: alternativas,
  titulo: '8 Alternativen zu Dropover für den Mac, mit Preisen 2027',
  descricao: 'Eine ehrliche Liste mit Alternativen zu Dropover: Yoink, Dockside, Unclutter, Dropzone und kostenlose Apps. Mit Preis, macOS-Version und wem sie passt.',
  h1: 'Alternativen zu Dropover für den Mac',
  chamada: 'Acht Apps, die Dateien festhalten, während du das Fenster wechselst. Mit Preis, macOS-Version und wem jede passt.',
  resumo: 'Acht Apps, drei davon kostenlos, und wem jede passt.',
  cartaz: '8 Alternativen zu Dropover, mit Preisen.',
  corpo: `
${aviso('<b>Wer schreibt:</b> Wir machen SimpleDrop, die App am Ende dieser Liste. Die Daten stammen von den offiziellen Seiten, gelesen am 1. Januar 2027. Wir haben nicht alle im Alltag benutzt.')}
${resposta({
    titulo: 'Kurze Antwort',
    texto: '<p><b>Am einfachsten:</b> Yoink. <b>Auch für Notizen und Kopiertes:</b> Unclutter oder Dockside. <b>Um Dateien auf Server zu schicken:</b> Dropzone. <b>Kostenlos:</b> Boring Notch oder Tokri.</p>'
  })}

<h2>Vielleicht musst du gar nicht wechseln</h2>
<p>Die Testphase von Dropover dauert 14 Tage, aber danach hört die App nicht auf. Sie bleibt kostenlos, mit 3 Sekunden Wartezeit. Wenn dich nur der Preis stört, probier das eine Woche lang aus.</p>

<h2>Übersicht</h2>
${tabela({
    legenda: 'Preise und Voraussetzungen am 1. Januar 2027',
    cabecalho: ['App', 'Gut für', 'Preis', 'macOS'],
    linhas: [
      ['<a href="#yoink">Yoink</a>', 'Etwas Einfaches am Rand', precos.yoink, '12+'],
      ['<a href="#dockside">Dockside</a>', 'Arbeiten neben dem Dock', precos.dockside, '13+'],
      ['<a href="#unclutter">Unclutter</a>', 'Dateien, Notizen und Kopiertes zusammen', precos.unclutter, '10.13+'],
      ['<a href="#dropzone">Dropzone</a>', 'Dateien auf Server schicken', precos.dropzone, '13+'],
      ['<a href="#boring">Boring Notch</a>', 'Die Notch nutzen', 'Kostenlos', '14+'],
      ['<a href="#tokri">Tokri</a>', 'Mac, Windows und Linux', 'Kostenlos', 'Siehe Seite'],
      ['<a href="#gladys">Gladys</a>', 'Objekte aufs iPhone mitnehmen', 'Kostenlos', '13+'],
      ['<a href="#simpledrop">SimpleDrop</a> (unsere)', 'Ablage mit den Ordnern des Mac', precos.simpledrop, '12+']
    ]
  })}

<h2>Kostenpflichtig</h2>
<div id="yoink">${fichaDoApp({
    nome: 'Yoink',
    para: 'Für alle, die es einfach wollen.',
    texto: '<p>Die Ablage erscheint am Rand, sobald du etwas ziehst. Sie merkt sich, was du kopiert hast, und arbeitet mit der App für iPhone und iPad zusammen, die es separat gibt.</p>',
    cuidado: 'Auf der Seite steht nichts über Komprimieren oder Umwandeln. Wir vergleichen die beiden in <a href="' + comparacao + '">Dropover oder Yoink</a>.',
    fatos: [`${precos.yoink}, einmalig`, '28 Tage Testphase über die Website', 'macOS 12 oder neuer'],
    site: '<a href="https://eternalstorms.at/yoink/mac/">Website von Yoink</a>'
  })}</div>
<div id="dockside">${fichaDoApp({
    nome: 'Dockside',
    para: 'Für alle, die viel mit dem Dock arbeiten.',
    texto: '<p>Die Ablage sitzt neben dem Dock oder an einem beliebigen Rand. Sie hat einen Verlauf für Kopiertes, ZIP und schnelle Notizen.</p>',
    cuidado: 'Das ist die günstigste der kostenpflichtigen Apps hier. Verkauft wird sie in Dollar, auf der Website.',
    fatos: [`${precos.dockside}, einmalig, bis zu 3 Macs`, '14 Tage Testphase', 'macOS 13 oder neuer'],
    site: '<a href="https://hachipoo.com/dockside-app">Website von Dockside</a>'
  })}</div>
<div id="unclutter">${fichaDoApp({
    nome: 'Unclutter',
    para: 'Für Dateien, Notizen und Kopiertes an einem Ort.',
    texto: '<p>Du bewegst die Maus an den oberen Rand, scrollst nach unten, und ein Fenster mit drei Teilen öffnet sich: Dateien, Notizen und der Verlauf von allem, was du kopiert hast.</p>',
    cuidado: 'Das ist eine der teuersten Apps hier. Sie lohnt sich nur, wenn du alle drei Teile nutzt.',
    fatos: [`${precos.unclutter}, einmalig`, '10 Tage Testphase', 'macOS 10.13 oder neuer'],
    site: '<a href="https://unclutterapp.com/">Website von Unclutter</a>'
  })}</div>
<div id="dropzone">${fichaDoApp({
    nome: 'Dropzone',
    para: 'Für alle, die den ganzen Tag Dateien verschicken.',
    texto: '<p>Du legst die Datei auf eine Aktion, und die erledigt den Rest: per SFTP oder Amazon S3 senden, Bilder verkleinern, in einen Ordner bewegen, einen Kurzbefehl starten.</p>',
    cuidado: 'Wenn du Dateien nur festhalten willst, ist das mehr, als du brauchst.',
    fatos: [`${precos.dropzone}, einmalig`, '14 Tage Testphase', 'macOS 13 oder neuer'],
    site: '<a href="https://aptonic.com/">Website von Dropzone</a>'
  })}</div>

<h2>Kostenlos</h2>
<p>Zwei dieser Apps sind nicht von Apple geprüft. Beim ersten Start blockiert macOS sie, und du musst sie in den Einstellungen oder im Terminal erlauben. Mach das nur, wenn du dem Anbieter vertraust, und lade sie immer von der offiziellen Seite.</p>
<div id="boring">${fichaDoApp({
    nome: 'Boring Notch',
    para: 'Damit die Notch einen Nutzen hat.',
    texto: '<p>Macht aus der Notch einen Bereich mit Dateiablage, AirDrop, Musik und Kalender. Der Code ist offen.</p>',
    cuidado: 'Nicht von Apple geprüft.',
    fatos: ['Kostenlos', 'macOS 14 oder neuer'],
    site: '<a href="https://github.com/TheBoredTeam/boring.notch">Seite von Boring Notch</a>'
  })}</div>
<div id="tokri">${fichaDoApp({
    nome: 'Tokri',
    para: 'Für alle, die auch Windows oder Linux nutzen.',
    texto: '<p>Öffnet sich, wenn du die Maus schüttelst, wie Dropover. Der Code ist offen.</p>',
    cuidado: 'Auf dem Mac nicht von Apple geprüft.',
    fatos: ['Kostenlos', 'Letzte Version: September 2026'],
    site: '<a href="https://github.com/ysuraj1999/tokri">Seite von Tokri</a>'
  })}</div>
<div id="gladys">${fichaDoApp({
    nome: 'Gladys',
    para: 'Um Objekte vom Mac aufs iPhone mitzunehmen.',
    texto: '<p>Bewahrt Dateien, Texte und Links mit Etiketten auf und hält über iCloud alles auf iPhone und iPad gleich.</p>',
    cuidado: 'Die letzte Version für den Mac ist vom Januar 2024.',
    fatos: ['Kostenlos, Trinkgeld möglich', 'macOS 13 oder neuer'],
    site: '<a href="https://apps.apple.com/de/app/gladys/id1382386877">Gladys im App Store</a>'
  })}</div>

<h2>Unsere App</h2>
<div id="simpledrop">${fichaDoApp({
    nome: 'SimpleDrop',
    para: 'Für die Ablage und die Ordner des Mac an einem Ort.',
    texto: `<p>Du ziehst an den Rand und lässt los. Sie öffnet sich auch per Kurzbefehl, in der Mitte des Bildschirms, mit Suche. Wenn du es einschaltest, behält sie auch, was du kopierst. Sie komprimiert, wandelt um, verkleinert Bilder und trennt deine Projekte. Deine Dateien verlassen den Mac nicht.</p>${captura({ idioma, nome: 'acoes', alt: 'Das Aktionsmenü von SimpleDrop, mit Als ZIP komprimieren, Umwandeln und Auf die Hälfte verkleinern', legenda: 'Die Aktionen von SimpleDrop, mit einem Rechtsklick.' })}`,
    cuidado: 'Sie hat keine App fürs iPhone, kein Teilen per Link und keine Automatisierung. Sie ist neu, vom Januar 2027, und vorerst nur für den Mac.',
    fatos: [`${precos.simpledrop}, einmalig, bis zu 3 Macs`, '7 Tage Testphase', 'macOS 12 oder neuer'],
    site: `<a href="${produto.endereco}">Seite von SimpleDrop</a>`
  })}</div>

<h2>So wählst du gut</h2>
${passos([
    'Überlege, was dich heute stört: der Preis, die Geste zum Öffnen oder etwas, das fehlt.',
    'Nimm zwei Apps aus der Liste, die das lösen. Teste nicht fünf.',
    'Nutze jede zwei Tage bei deiner normalen Arbeit.',
    'Behalte die, bei der du vergessen hast, dass es ein Test war.'
  ])}
<p>Willst du nur Dateien aus mehreren Ordnern sammeln, brauchst du vielleicht gar keine App. Hier sind <a href="${pastas}">fünf Wege am Mac</a>.</p>
`,
  conferencia: 'Preise und Voraussetzungen gelesen auf der offiziellen Seite jeder App am 1. Januar 2027. Preise ändern sich. Schau vor dem Kauf noch einmal nach.'
}

export const de = {
  codigo: idioma,
  html: 'de',
  regiao: 'de_DE',
  nome: 'Deutsch',
  base: '/de/simpledrop/artikel/',
  paginaDoApp: produto.endereco,
  produto,
  dataEscrita: '1. Januar 2027',
  interface: {
    pular: 'Zum Inhalt',
    artigos: 'Artikel',
    idiomas: 'Sprachen',
    trilha: 'Du bist hier',
    baixar: '7 Tage gratis testen',
    baixarCurto: 'Gratis testen',
    conhecer: 'So funktioniert es',
    assinatura: 'Von <b>ADOMN SOFTWARE</b>, den Machern von SimpleDrop',
    conferido: 'Geprüft am',
    final: 'Dein Mac kann eine Tasche haben.',
    finalTexto: 'SimpleDrop hält deine Dateien am Bildschirmrand fest. Einmal zahlen, ' + precos.simpledrop + '. macOS 12 oder neuer.',
    outros: 'Lies auch',
    suporte: 'Hilfe',
    privacidade: 'Datenschutz',
    apps: 'Alle Apps'
  },
  indice: {
    titulo: 'Artikel über Dateien am Mac · SimpleDrop',
    descricao: 'Kurze Anleitungen, um Dateien am Mac zu sammeln, zu bewegen und aufzuheben, und Vergleiche von Ablage-Apps mit Preisen und Datum.',
    h1: 'Artikel',
    chamada: 'Kurze Anleitungen für Dateien am Mac. Geschrieben von den Machern von SimpleDrop.'
  },
  artigos: [artigoPastas, artigoMover, artigoHistorico, artigoComparacao, artigoAlternativas]
}
