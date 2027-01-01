import { aviso, captura, dica, escolhas, fichaDoApp, janelaDoFinder, passos, perguntas, resposta, tabela } from '../blocos.mjs'
import { ENDERECOS, PRECOS } from './comuns.mjs'
import { artigoHistorico, artigoMover } from './copiar/fr.mjs'
import { fr as produto } from './produto/fr.mjs'

const idioma = 'fr'
const precos = PRECOS.fr
const { pastas, comparacao, alternativas } = ENDERECOS.fr

const artigoPastas = {
  chave: 'pastas',
  endereco: pastas,
  titulo: 'Sélectionner des fichiers dans plusieurs dossiers sur Mac',
  descricao: 'Le Finder n’additionne pas les sélections de deux fenêtres. Voici cinq façons de réunir des fichiers : liste, recherche, tags, dossier temporaire, étagère.',
  h1: 'Comment sélectionner des fichiers dans plusieurs dossiers sur Mac',
  chamada: 'Le Finder n’additionne pas les sélections de deux fenêtres. Vous pouvez quand même tout prendre d’un coup. Voici cinq façons. Quatre ne demandent rien à installer.',
  resumo: 'Cinq façons de réunir des fichiers de plusieurs dossiers. Quatre sont déjà dans le Mac.',
  cartaz: 'Des fichiers dans plusieurs dossiers ? Prenez‑les d’un coup.',
  corpo: `
${resposta({
    titulo: 'Réponse courte',
    texto: '<p>Ouvrez le dossier qui contient les autres et appuyez sur <kbd>⌘</kbd> <kbd>2</kbd>. Cliquez sur la petite flèche à côté de chaque dossier pour voir son contenu. Ensuite, gardez <kbd>⌘</kbd> enfoncée et cliquez sur chaque fichier. Faites-en glisser un : les autres suivent.</p>'
  })}

<h2>Quelle façon choisir ?</h2>
${escolhas([
    ['Les dossiers sont dans un même dossier', '<a href="#liste">Présentation en liste</a>'],
    ['Les fichiers ont le même type ou une partie du nom en commun', '<a href="#recherche">Recherche</a>'],
    ['Vous allez choisir petit à petit, sur plusieurs jours', '<a href="#tags">Tags</a>'],
    ['Vous devez remettre un dossier prêt', '<a href="#dossier">Dossier temporaire</a>'],
    ['Vous le faites chaque semaine, avec des dossiers éloignés', '<a href="#etagere">App d’étagère</a>']
  ])}

<h2 id="liste">1. Présentation en liste</h2>
<p>C’est le plus rapide quand les dossiers sont au même endroit.</p>
${passos([
    'Dans le Finder, ouvrez le dossier qui contient les autres.',
    'Appuyez sur <kbd>⌘</kbd> <kbd>2</kbd>. C’est la même chose que le menu <b>Présentation</b> › <b>Par liste</b>.',
    'Cliquez sur la petite flèche à côté de chaque dossier. Il s’ouvre sur place, dans la même fenêtre.',
    'Cliquez sur le premier fichier. Gardez <kbd>⌘</kbd> enfoncée et cliquez sur les autres, dans n’importe quel dossier ouvert.',
    'Faites glisser un des fichiers sélectionnés. Ils partent tous ensemble.'
  ])}
${janelaDoFinder({
    titulo: 'Projet',
    alt: 'Une fenêtre en liste avec trois dossiers. Contrats et Photos sont ouverts, avec un fichier sélectionné dans chacun.',
    legenda: 'Illustration : deux dossiers ouverts dans la même liste, avec un fichier sélectionné dans chacun.',
    linhas: [
      { nome: 'Contrats', estado: 'aberta' },
      { nome: 'Contrat.pdf', desenho: 'contrato', estado: 'dentro marcado' },
      { nome: 'Facture.pdf', desenho: 'nota', estado: 'dentro' },
      { nome: 'Photos', estado: 'aberta' },
      { nome: 'Montagnes.jpg', desenho: 'montanhas', estado: 'dentro' },
      { nome: 'Plage.jpg', desenho: 'praia', estado: 'dentro marcado' },
      { nome: 'Vidéos', estado: 'fechada' }
    ]
  })}
${dica('Au clavier, sélectionnez un dossier et appuyez sur <kbd>→</kbd> pour l’ouvrir ou sur <kbd>←</kbd> pour le fermer.')}

<h2 id="recherche">2. Recherche du Finder</h2>
<p>Utile quand les fichiers ont un point commun, comme « tous les PDF » ou « tout ce qui contient contrat ».</p>
${passos([
    'Ouvrez le dossier qui contient les autres et appuyez sur <kbd>⌘</kbd> <kbd>F</kbd>.',
    'À côté de <b>Rechercher</b>, cliquez sur le nom du dossier. Si vous laissez <b>Ce Mac</b>, la recherche parcourt tout l’ordinateur.',
    'Tapez une partie du nom. Ou utilisez le filtre <b>Type</b> et choisissez PDF, image ou autre.',
    'Appuyez sur <kbd>⌘</kbd> <kbd>A</kbd> pour tout sélectionner, ou gardez <kbd>⌘</kbd> enfoncée et cliquez pour choisir.'
  ])}
<p>La recherche entre dans les sous-dossiers. Le résultat est donc déjà réuni.</p>

<h2 id="tags">3. Tags de couleur</h2>
<p>C’est le mieux pour choisir tranquillement. La marque reste sur le fichier jusqu’à ce que vous l’enleviez.</p>
${passos([
    'Faites un clic droit sur un fichier et choisissez une couleur.',
    'Faites pareil avec les autres, dans n’importe quel dossier.',
    'Dans la barre latérale du Finder, cliquez sur cette couleur. Les fichiers apparaissent ensemble.',
    'Appuyez sur <kbd>⌘</kbd> <kbd>A</kbd> et faites tout glisser.',
    'À la fin, enlevez le tag pour réutiliser la couleur.'
  ])}
${dica('La couleur n’apparaît pas dans la barre latérale ? Ouvrez les réglages du Finder, allez dans <b>Tags</b> et cochez celles que vous voulez voir.')}

<h2 id="dossier">4. Dossier temporaire</h2>
<p>C’est un peu plus long, mais vous obtenez un dossier prêt à envoyer ou à compresser.</p>
${passos([
    'Sur le Bureau, appuyez sur <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd> pour créer un dossier.',
    'Faites-y glisser les fichiers <b>en gardant <kbd>⌥</kbd> Option enfoncée</b>. C’est alors une copie qui part.',
    'Utilisez le dossier. Puis supprimez-le.'
  ])}
${dica('Attention : sans Option, sur le même disque, le Finder <b>déplace</b> le fichier. Il quitte son dossier d’origine.')}

<h2 id="etagere">5. Une app d’étagère</h2>
${aviso('Ici, nous parlons de SimpleDrop, notre app. Il en existe d’autres, parfois gratuites. Voyez la <a href="' + alternativas + '">liste avec les prix</a>.')}
<p>Une étagère garde vos fichiers pendant que vous changez de dossier. Dans SimpleDrop, ça se passe ainsi :</p>
${passos([
    'Faites glisser le premier fichier jusqu’au bord de l’écran et déposez-le sur l’étagère.',
    'Ouvrez un autre dossier et recommencez. L’original ne bouge pas : l’étagère garde seulement un raccourci.',
    'Quand tout est réuni, tirez <b>Tout glisser</b> vers l’e-mail, le site ou le dossier.'
  ])}
${captura({ idioma, nome: 'hero', alt: 'L’étagère de SimpleDrop avec six éléments et le bouton Tout glisser', legenda: 'L’étagère de SimpleDrop avec des éléments de plusieurs endroits. « Tout glisser » prend les six.' })}
<p>Vous pouvez aussi parcourir les dossiers dans l’étagère elle-même. Sélectionnez les fichiers, cliquez sur <b>Ajouter à l’étagère</b> et passez au dossier suivant.</p>
${captura({ idioma, nome: 'pastas', alt: 'L’étagère avec le dossier Téléchargements ouvert et trois fichiers sélectionnés', legenda: 'Les dossiers du Mac ouverts dans l’étagère, avec trois fichiers sélectionnés.' })}
<p>Est-ce que ça vaut le coup ? Si vous le faites chaque semaine, oui. Pour une seule fois, les façons ci-dessus suffisent, et c’est gratuit.</p>

<h2>L’erreur la plus courante</h2>
<p>Copier avec <kbd>⌘</kbd> <kbd>C</kbd> dans un dossier, copier encore dans un autre, puis coller à la fin. Ça ne marche pas : la deuxième copie <b>remplace la première</b>. Seuls les derniers fichiers sont collés.</p>

<h2>Questions</h2>
${perguntas([
    ['Peut-on sélectionner dans deux fenêtres à la fois ?', 'Non. Chaque fenêtre a sa propre sélection, et seule celle de la fenêtre active compte. Passez en liste pour voir les dossiers dans une seule fenêtre.'],
    ['Comment déplacer les fichiers au lieu de les copier ?', 'Copiez avec <kbd>⌘</kbd> <kbd>C</kbd>. Dans le dossier d’arrivée, appuyez sur <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Le Finder les déplace au lieu de coller une copie.'],
    ['Comment sélectionner plusieurs fichiers à la suite ?', 'Dans la liste, cliquez sur le premier, gardez <kbd>⇧</kbd> enfoncée et cliquez sur le dernier. Tout ce qui est entre les deux est sélectionné.']
  ])}
`,
  conferencia: 'Noms des menus vérifiés sur macOS 26.5. Étapes du Finder vérifiées dans l’aide d’Apple : <a href="https://support.apple.com/fr-fr/guide/mac-help/mchlp1378/mac">sélectionner des éléments</a>, <a href="https://support.apple.com/fr-fr/guide/mac-help/mh35852/mac">glisser-déposer</a> et <a href="https://support.apple.com/fr-fr/guide/mac-help/mchlp15236/mac">tags</a>.'
}

const artigoComparacao = {
  chave: 'comparacao',
  endereco: comparacao,
  titulo: 'Dropover ou Yoink : prix et différences en 2027',
  descricao: 'Dropover ou Yoink ? Prix, essai gratuit, ouverture, actions, cloud et iPhone. Données des pages officielles, lues le 1er janvier 2027.',
  h1: 'Dropover ou Yoink : lequel choisir ?',
  chamada: 'Les deux gardent vos fichiers pendant que vous changez de fenêtre sur Mac. La différence, c’est ce que chacun fait ensuite.',
  resumo: 'Prix, essai gratuit et ce que fait chacun, côte à côte.',
  cartaz: 'Dropover ou Yoink. Prix et différences, côte à côte.',
  corpo: `
${aviso('<b>Qui écrit :</b> nous faisons SimpleDrop, un concurrent des deux. Les données viennent des pages officielles de chaque app, lues le 1er janvier 2027. Ce n’est pas un test d’utilisation.')}
${resposta({
    titulo: 'Réponse courte',
    texto: '<p><b>Prenez Dropover</b> si vous voulez agir sur vos fichiers : compresser, convertir, partager par lien, automatiser. Vous pouvez aussi continuer à l’utiliser gratuitement, avec une courte attente.</p><p><b>Prenez Yoink</b> si vous voulez quelque chose de simple. Il garde aussi l’historique de ce que vous copiez et existe sur iPhone et iPad.</p>'
  })}

<h2>Côte à côte</h2>
${tabela({
    legenda: 'Dropover et Yoink, selon leurs pages officielles le 1er janvier 2027',
    cabecalho: ['', 'Dropover 5.4', 'Yoink 3.7'],
    linhas: [
      ['Prix en France', `${precos.dropover}, une fois`, `${precos.yoink}, une fois`],
      ['Essai gratuit', '14 jours. Ensuite, il reste gratuit, avec 3 secondes d’attente', '28 jours, en le téléchargeant sur son site'],
      ['Où l’acheter', 'App Store', 'App Store, son site ou l’abonnement Setapp'],
      ['Il faut', 'macOS 13 ou plus récent', 'macOS 12 ou plus récent'],
      ['Ouverture', 'En secouant la souris pendant le glissement, avec un raccourci, l’encoche ou la barre des menus', 'Il apparaît tout seul au bord quand vous commencez à glisser, ou avec un raccourci'],
      ['Étagères', 'Plusieurs, avec un nom et une couleur', 'Une seule, qui regroupe les fichiers en piles'],
      ['Actions', 'ZIP, réduire et convertir des images, extraire du texte, PDF', 'Sa page n’en parle pas'],
      ['Partage par lien', 'Oui, avec son propre cloud, iCloud, Dropbox, Google Drive et d’autres', 'Sa page n’en parle pas'],
      ['Historique de ce que vous copiez', 'Nous ne l’avons pas trouvé sur son site. Il colle la dernière copie et rouvre les étagères récentes', 'Oui. Il laisse de côté les gestionnaires de mots de passe'],
      ['iPhone et iPad', 'Sa page n’en parle pas', 'Oui, avec une app à part'],
      ['Automatisation', 'Raccourcis d’Apple, scripts et dossiers surveillés', 'Raccourcis d’Apple']
    ]
  })}

<h2>La façon d’ouvrir change tout</h2>
<p>Avec <b>Dropover</b>, vous faites glisser un fichier et vous secouez la souris. Une petite fenêtre apparaît sous le pointeur. Vous pouvez en avoir plusieurs, une par tâche.</p>
<p>Avec <b>Yoink</b>, vous commencez juste à glisser. L’étagère apparaît toute seule au bord de l’écran. Vous pouvez changer l’endroit dans les réglages.</p>
<p>Si vous ne voulez apprendre aucun geste, Yoink est plus direct. Si vous menez plusieurs choses à la fois, Dropover les sépare mieux.</p>

<h2>Le vrai prix</h2>
<p>Aucun des deux n’est un abonnement. Vous payez une fois.</p>
<p>Les prix sont proches : ${precos.dropover} pour <b>Dropover</b>, ${precos.yoink} pour <b>Yoink</b>. La différence vient après l’essai. Dropover continue de marcher gratuitement et vous fait seulement attendre 3 secondes. Pour un usage de temps en temps, cela peut suffire.</p>

<h2>Lequel choisir</h2>
${escolhas([
    ['Je ne veux pas payer', 'Dropover, gratuit avec l’attente'],
    ['Je partage des fichiers par lien', 'Dropover'],
    ['Je veux retrouver ce que j’ai copié avant', 'Yoink'],
    ['Je passe des fichiers entre Mac et iPhone', 'Yoink'],
    ['Je compresse et convertis souvent', 'Dropover'],
    ['Mon Mac est resté sur macOS 12', 'Yoink']
  ])}

<h2>Et SimpleDrop ?</h2>
<p>C’est la nôtre. Elle réunit trois choses dans le même panneau : l’étagère, l’historique de ce que vous copiez et les dossiers du Mac. Elle se tient au bord, comme Yoink. Avec un raccourci, elle s’ouvre au milieu de l’écran, prête à chercher.</p>
<ul>
<li><b>Historique :</b> il est désactivé au départ. Si vous l’activez, il garde les textes ou tout ce que vous copiez. Ce que votre gestionnaire de mots de passe marque comme mot de passe est laissé de côté, comme dans Yoink. Sur le site de Dropover, nous n’avons pas trouvé d’historique automatique.</li>
<li><b>Dossiers :</b> vous ouvrez, cherchez, déplacez, renommez et supprimez des fichiers sans quitter l’étagère. Nous ne l’avons pas trouvé sur les sites de Dropover et de Yoink. Dropover copie et déplace vers les dossiers que vous utilisez le plus.</li>
<li><b>Actions :</b> elle compresse en ZIP, convertit et réduit des images, comme Dropover.</li>
</ul>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop avec le dossier Téléchargements ouvert et trois fichiers sélectionnés', legenda: 'Dans SimpleDrop, les dossiers du Mac s’ouvrent dans l’étagère.' })}
<p><b>Ce qu’elle n’a pas :</b> une app iPhone, le partage par lien, la lecture du texte dans les images, les dossiers surveillés et l’automatisation. Dropover fait presque tout cela, et Yoink a l’app iPhone. Si vous en avez besoin, prenez l’une des deux. Elle est aussi toute nouvelle : elle est sortie en janvier 2027, et les autres existent depuis des années.</p>
<p>Elle coûte ${precos.simpledrop}, une fois, pour 3 Mac au maximum, avec 7 jours d’essai. Elle marche avec macOS 12 ou plus récent.</p>

<h2>Notre conseil</h2>
<p>Essayez avant de payer. Les trois le permettent. Utilisez chacune deux jours dans votre vrai travail et gardez celle que vous ouvrez sans y penser. Si aucune ne convient, voyez <a href="${alternativas}">d’autres options avec les prix</a>.</p>
`,
  conferencia: 'Sources, lues le 1er janvier 2027 : <a href="https://dropoverapp.com/">site de Dropover</a>, <a href="https://apps.apple.com/fr/app/id1355679052">Dropover sur l’App Store</a>, <a href="https://eternalstorms.at/yoink/mac/">site de Yoink</a> et <a href="https://apps.apple.com/fr/app/id457622435">Yoink sur l’App Store</a>. Les prix changent. Vérifiez avant d’acheter.'
}

const artigoAlternativas = {
  chave: 'alternativas',
  endereco: alternativas,
  titulo: '8 alternatives à Dropover sur Mac, avec les prix 2027',
  descricao: 'Une liste honnête d’alternatives à Dropover : Yoink, Dockside, Unclutter, Dropzone et des options gratuites. Prix, version de macOS et usage de chacune.',
  h1: 'Alternatives à Dropover sur Mac',
  chamada: 'Huit apps qui gardent vos fichiers pendant que vous changez de fenêtre. Avec le prix, la version de macOS et à qui chacune convient.',
  resumo: 'Huit apps, dont trois gratuites, et à qui chacune convient.',
  cartaz: '8 alternatives à Dropover, avec les prix.',
  corpo: `
${aviso('<b>Qui écrit :</b> nous faisons SimpleDrop, à la fin de cette liste. Les données viennent des pages officielles, lues le 1er janvier 2027. Nous n’avons pas utilisé toutes ces apps au quotidien.')}
${resposta({
    titulo: 'Réponse courte',
    texto: '<p><b>La plus simple :</b> Yoink. <b>Pour garder aussi des notes et ce que vous copiez :</b> Unclutter ou Dockside. <b>Pour envoyer des fichiers vers des serveurs :</b> Dropzone. <b>Gratuit :</b> Boring Notch ou Tokri.</p>'
  })}

<h2>Vous n’avez peut-être pas besoin de changer</h2>
<p>L’essai de Dropover dure 14 jours, mais l’app ne s’arrête pas ensuite. Elle reste gratuite, avec 3 secondes d’attente. Si seul le prix vous gêne, essayez de l’utiliser ainsi pendant une semaine.</p>

<h2>Résumé</h2>
${tabela({
    legenda: 'Prix et configuration requise le 1er janvier 2027',
    cabecalho: ['App', 'Idéale pour', 'Prix', 'macOS'],
    linhas: [
      ['<a href="#yoink">Yoink</a>', 'Quelque chose de simple au bord', precos.yoink, '12+'],
      ['<a href="#dockside">Dockside</a>', 'Travailler à côté du Dock', precos.dockside, '13+'],
      ['<a href="#unclutter">Unclutter</a>', 'Fichiers, notes et copies ensemble', precos.unclutter, '10.13+'],
      ['<a href="#dropzone">Dropzone</a>', 'Envoyer vers des serveurs', precos.dropzone, '13+'],
      ['<a href="#boring">Boring Notch</a>', 'Utiliser l’encoche', 'Gratuit', '14+'],
      ['<a href="#tokri">Tokri</a>', 'Mac, Windows et Linux', 'Gratuit', 'Voir sa page'],
      ['<a href="#gladys">Gladys</a>', 'Emporter des éléments sur l’iPhone', 'Gratuit', '13+'],
      ['<a href="#simpledrop">SimpleDrop</a> (la nôtre)', 'Une étagère avec les dossiers du Mac', precos.simpledrop, '12+']
    ]
  })}

<h2>Payantes</h2>
<div id="yoink">${fichaDoApp({
    nome: 'Yoink',
    para: 'Pour ceux qui veulent du simple.',
    texto: '<p>L’étagère apparaît au bord quand vous commencez à glisser. Elle garde l’historique de ce que vous copiez et communique avec l’app iPhone et iPad, vendue à part.</p>',
    cuidado: 'Sa page ne parle pas de compresser ni de convertir des fichiers. Nous comparons les deux dans <a href="' + comparacao + '">Dropover ou Yoink</a>.',
    fatos: [`${precos.yoink}, une fois`, '28 jours d’essai depuis son site', 'macOS 12 ou plus récent'],
    site: '<a href="https://eternalstorms.at/yoink/mac/">Site de Yoink</a>'
  })}</div>
<div id="dockside">${fichaDoApp({
    nome: 'Dockside',
    para: 'Pour ceux qui vivent dans le Dock.',
    texto: '<p>L’étagère se place à côté du Dock ou sur n’importe quel bord. Elle a un historique de ce que vous copiez, le ZIP et des notes rapides.</p>',
    cuidado: 'C’est la moins chère des apps payantes de cette liste. Elle est vendue en dollars, sur son site.',
    fatos: [`${precos.dockside}, une fois, jusqu’à 3 Mac`, '14 jours d’essai', 'macOS 13 ou plus récent'],
    site: '<a href="https://hachipoo.com/dockside-app">Site de Dockside</a>'
  })}</div>
<div id="unclutter">${fichaDoApp({
    nome: 'Unclutter',
    para: 'Pour réunir fichiers, notes et copies au même endroit.',
    texto: '<p>Amenez la souris en haut de l’écran, faites défiler vers le bas et un panneau s’ouvre avec trois parties : fichiers, notes et historique de ce que vous avez copié.</p>',
    cuidado: 'C’est une des plus chères de la liste. Elle ne vaut son prix que si vous utilisez les trois parties.',
    fatos: [`${precos.unclutter}, une fois`, '10 jours d’essai', 'macOS 10.13 ou plus récent'],
    site: '<a href="https://unclutterapp.com/">Site d’Unclutter</a>'
  })}</div>
<div id="dropzone">${fichaDoApp({
    nome: 'Dropzone',
    para: 'Pour ceux qui envoient des fichiers toute la journée.',
    texto: '<p>Vous déposez le fichier sur une action et elle fait le reste : envoi par SFTP ou Amazon S3, réduction d’images, déplacement dans un dossier, lancement d’un raccourci.</p>',
    cuidado: 'Pour simplement garder des fichiers sous la main, c’est plus qu’il n’en faut.',
    fatos: [`${precos.dropzone}, une fois`, '14 jours d’essai', 'macOS 13 ou plus récent'],
    site: '<a href="https://aptonic.com/">Site de Dropzone</a>'
  })}</div>

<h2>Gratuites</h2>
<p>Deux de ces apps ne sont pas vérifiées par Apple. La première fois, macOS les bloque et vous devez les autoriser dans les Réglages ou dans le Terminal. Faites-le seulement si vous faites confiance à l’éditeur, et téléchargez toujours depuis la page officielle.</p>
<div id="boring">${fichaDoApp({
    nome: 'Boring Notch',
    para: 'Pour donner une utilité à l’encoche.',
    texto: '<p>Elle transforme l’encoche en zone avec étagère de fichiers, AirDrop, musique et calendrier. Le code est ouvert.</p>',
    cuidado: 'Non vérifiée par Apple.',
    fatos: ['Gratuit', 'macOS 14 ou plus récent'],
    site: '<a href="https://github.com/TheBoredTeam/boring.notch">Page de Boring Notch</a>'
  })}</div>
<div id="tokri">${fichaDoApp({
    nome: 'Tokri',
    para: 'Pour ceux qui utilisent aussi Windows ou Linux.',
    texto: '<p>Elle s’ouvre quand vous secouez la souris, comme Dropover. Le code est ouvert.</p>',
    cuidado: 'Sur Mac, elle n’est pas vérifiée par Apple.',
    fatos: ['Gratuit', 'Dernière version : septembre 2026'],
    site: '<a href="https://github.com/ysuraj1999/tokri">Page de Tokri</a>'
  })}</div>
<div id="gladys">${fichaDoApp({
    nome: 'Gladys',
    para: 'Pour passer des éléments du Mac à l’iPhone.',
    texto: '<p>Elle garde des fichiers, des textes et des liens avec des étiquettes, et les synchronise sur iPhone et iPad avec iCloud.</p>',
    cuidado: 'La dernière version pour Mac date de janvier 2024.',
    fatos: ['Gratuit, pourboires possibles', 'macOS 13 ou plus récent'],
    site: '<a href="https://apps.apple.com/fr/app/gladys/id1382386877">Gladys sur l’App Store</a>'
  })}</div>

<h2>La nôtre</h2>
<div id="simpledrop">${fichaDoApp({
    nome: 'SimpleDrop',
    para: 'Pour avoir l’étagère et les dossiers du Mac au même endroit.',
    texto: `<p>Vous glissez jusqu’au bord et vous déposez. Elle s’ouvre aussi avec un raccourci, au milieu de l’écran, avec une recherche. Si vous activez l’option, elle garde aussi ce que vous copiez. Elle compresse, convertit, réduit des images et sépare vos projets. Vos fichiers ne quittent pas le Mac.</p>${captura({ idioma, nome: 'acoes', alt: 'Le menu d’actions de SimpleDrop, avec compresser en ZIP, convertir et réduire de moitié', legenda: 'Les actions de SimpleDrop, en un clic droit.' })}`,
    cuidado: 'Elle n’a pas d’app iPhone, de partage par lien ni d’automatisation. Elle est nouvelle, de janvier 2027, et seulement sur Mac pour l’instant.',
    fatos: [`${precos.simpledrop}, une fois, jusqu’à 3 Mac`, '7 jours d’essai', 'macOS 12 ou plus récent'],
    site: `<a href="${produto.endereco}">Page de SimpleDrop</a>`
  })}</div>

<h2>Comment bien choisir</h2>
${passos([
    'Pensez à ce qui vous gêne aujourd’hui : le prix, le geste d’ouverture ou une fonction qui manque.',
    'Choisissez deux apps de la liste qui règlent ce point. N’en testez pas cinq.',
    'Utilisez chacune deux jours dans votre travail normal.',
    'Gardez celle que vous avez ouverte en oubliant que c’était un essai.'
  ])}
<p>Si vous voulez juste réunir des fichiers de plusieurs dossiers, une app n’est peut-être pas utile. Voyez <a href="${pastas}">cinq façons de le faire sur Mac</a>.</p>
`,
  conferencia: 'Prix et configuration requise lus sur la page officielle de chaque app le 1er janvier 2027. Les prix changent. Vérifiez avant d’acheter.'
}

export const fr = {
  codigo: idioma,
  html: 'fr',
  regiao: 'fr_FR',
  nome: 'Français',
  base: '/fr/simpledrop/articles/',
  paginaDoApp: produto.endereco,
  produto,
  dataEscrita: '1er janvier 2027',
  interface: {
    pular: 'Aller au contenu',
    artigos: 'Articles',
    idiomas: 'Langues',
    trilha: 'Vous êtes dans',
    baixar: 'Essayer 7 jours gratuits',
    baixarCurto: 'Essai gratuit',
    conhecer: 'Voir comment ça marche',
    assinatura: 'Par <b>ADOMN SOFTWARE</b>, qui fait SimpleDrop',
    conferido: 'Vérifié le',
    final: 'Votre Mac peut avoir une poche.',
    finalTexto: 'SimpleDrop garde vos fichiers au bord de l’écran. Un seul paiement, ' + precos.simpledrop + '. macOS 12 ou plus récent.',
    outros: 'À lire aussi',
    suporte: 'Assistance',
    privacidade: 'Confidentialité',
    apps: 'Toutes les apps'
  },
  indice: {
    titulo: 'Articles sur les fichiers du Mac · SimpleDrop',
    descricao: 'Des guides courts pour réunir, déplacer et garder des fichiers sur Mac, et des comparatifs d’apps d’étagère avec prix et dates.',
    h1: 'Articles',
    chamada: 'Des guides courts pour gérer vos fichiers sur Mac. Écrits par ceux qui font SimpleDrop.'
  },
  artigos: [artigoPastas, artigoMover, artigoHistorico, artigoComparacao, artigoAlternativas]
}
