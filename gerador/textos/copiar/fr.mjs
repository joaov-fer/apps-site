import { aviso, captura, dica, escolhas, passos, perguntas, resposta, tabela } from '../../blocos.mjs'
import { ENDERECOS, PRECOS } from '../comuns.mjs'

const idioma = 'fr'
const precos = PRECOS.fr
const { pastas, comparacao, mover, historico } = ENDERECOS.fr

export const artigoMover = {
  chave: 'mover',
  endereco: mover,
  titulo: 'Couper-coller des fichiers sur Mac : le bon raccourci',
  descricao: 'Dans le Finder, ⌘X ne coupe pas les fichiers. Copiez avec ⌘C et collez avec ⌥⌘V : le fichier change de dossier au lieu d’être dupliqué.',
  h1: 'Comment couper-coller des fichiers sur Mac',
  chamada: 'Dans le Finder, on coupe à la fin, pas au début. D’abord, vous copiez. Au moment de coller, vous dites que vous voulez déplacer.',
  resumo: 'Le raccourci qui déplace le fichier au lieu de créer une copie.',
  cartaz: 'Couper des fichiers sur Mac : le bon raccourci.',
  corpo: `
${resposta({
    titulo: 'Réponse courte',
    texto: '<p>Cliquez sur le fichier et appuyez sur <kbd>⌘</kbd> <kbd>C</kbd>. Ouvrez le dossier de destination et appuyez sur <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Le fichier quitte l’ancien dossier et passe dans le nouveau.</p>'
  })}

<h2>Étape par étape</h2>
${passos([
    'Dans le Finder, cliquez sur le fichier. Pour en prendre plusieurs, maintenez <kbd>⌘</kbd> et cliquez sur chacun.',
    'Appuyez sur <kbd>⌘</kbd> <kbd>C</kbd>. Rien ne change encore à l’écran.',
    'Ouvrez le dossier où il doit aller.',
    'Appuyez sur <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Voilà, le fichier a changé de place.'
  ])}
${dica('Déplacé au mauvais endroit ? Appuyez tout de suite sur <kbd>⌘</kbd> <kbd>Z</kbd> pour annuler.')}

<h2>Pourquoi ⌘X ne marche pas ?</h2>
<p>Sur Mac, <kbd>⌘</kbd> <kbd>X</kbd> coupe du texte, pas des fichiers. Dans le Finder, vous choisissez entre copier et déplacer à la fin.</p>
<p>Il y a un avantage. Si vous changez d’avis en route, le fichier est toujours dans son dossier d’origine.</p>

<h2>Par le menu, sans rien retenir</h2>
${passos([
    'Copiez le fichier et ouvrez le dossier de destination.',
    'Cliquez sur le menu <b>Édition</b>, en haut de l’écran.',
    'Maintenez <kbd>⌥</kbd> Option. La commande pour coller devient <b>Déplacer l’élément ici</b>. Cliquez dessus.'
  ])}

<h2>En faisant glisser</h2>
<p>Quand vous faites glisser, le Mac décide selon la destination. Une touche change cette décision.</p>
${escolhas([
    ['Glisser vers un autre dossier du même disque', 'Déplace'],
    ['La même chose, avec <kbd>⌥</kbd> Option', 'Copie'],
    ['Glisser vers un autre disque, comme une clé USB', 'Copie'],
    ['La même chose, avec <kbd>⌘</kbd> Commande', 'Déplace']
  ])}

<h2>Et si les fichiers sont dans des dossiers différents ?</h2>
<p><kbd>⌘</kbd> <kbd>C</kbd> ne retient que la dernière copie. Si vous copiez dans un dossier puis dans un autre, la première est perdue. Déplacez un dossier à la fois, ou réunissez tout avant. Voyez <a href="${pastas}">cinq façons de réunir des fichiers de plusieurs dossiers</a>.</p>

<h2>Quand vous le faites toute la journée</h2>
${aviso('Ici, nous parlons de SimpleDrop, notre app. Pour déplacer un fichier de temps en temps, le raccourci ci-dessus suffit, et il est gratuit.')}
<p>SimpleDrop ouvre les dossiers du Mac dans un panneau au bord de l’écran. Glissez un fichier sur un dossier et il est déplacé. Avec <kbd>⌥</kbd> Option, il est copié. Vous pouvez chercher, renommer et créer des dossiers sur place, sans empiler les fenêtres du Finder.</p>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop avec le dossier Téléchargements ouvert et trois fichiers sélectionnés', legenda: 'Les dossiers du Mac ouverts dans SimpleDrop, avec trois fichiers sélectionnés.' })}
<p>Elle coûte ${precos.simpledrop}, une fois, avec 7 jours d’essai. Elle marche avec macOS 12 ou plus récent.</p>

<h2>Questions</h2>
${perguntas([
    ['Ça marche avec des dossiers entiers ?', 'Oui. Copiez le dossier avec <kbd>⌘</kbd> <kbd>C</kbd> et collez avec <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Tout ce qu’il contient suit.'],
    ['Le raccourci n’a rien fait. Pourquoi ?', 'Vérifiez que vous avez copié le fichier et pas son nom. Vérifiez aussi que la fenêtre de destination est au premier plan. Dans les apps de texte, le même raccourci fait autre chose : il colle le style.'],
    ['Comment supprimer avec le clavier ?', 'Cliquez sur le fichier et appuyez sur <kbd>⌘</kbd> <kbd>⌫</kbd>. Il va dans la corbeille.']
  ])}
`,
  conferencia: 'Raccourcis vérifiés sur la page d’Apple : <a href="https://support.apple.com/fr-fr/102650">raccourcis clavier Mac</a>. Nom du menu vérifié sur macOS 26.5.'
}

export const artigoHistorico = {
  chave: 'historico',
  endereco: historico,
  titulo: 'Historique du presse-papiers sur Mac : comment le voir',
  descricao: 'Sur macOS 26 ou plus récent, appuyez sur ⌘ Espace puis ⌘4 pour voir ce que vous avez copié. Sur un Mac plus ancien, il faut une app. Voici les options.',
  h1: 'Comment voir l’historique du presse-papiers sur Mac',
  chamada: 'macOS 26 a son propre historique, dans Spotlight. Avant cela, le Mac ne retient que la dernière copie.',
  resumo: 'Où se trouve l’historique de macOS, et que faire sur un Mac plus ancien.',
  cartaz: 'Retrouvez tout ce que vous avez copié.',
  corpo: `
${resposta({
    titulo: 'Réponse courte',
    texto: '<p><b>macOS 26 ou plus récent :</b> appuyez sur <kbd>⌘</kbd> <kbd>Espace</kbd>, puis sur <kbd>⌘</kbd> <kbd>4</kbd>.</p><p><b>macOS 15 ou plus ancien :</b> il n’y a pas d’historique intégré. Il vous faut une app, et elle ne garde que ce que vous copiez à partir de là.</p>'
  })}
${dica('Vous ne savez pas lequel vous avez ? Cliquez sur la pomme, dans le coin de l’écran, puis sur <b>À propos de ce Mac</b>.')}

<h2>Sur macOS 26 ou plus récent</h2>
${passos([
    'Appuyez sur <kbd>⌘</kbd> <kbd>Espace</kbd> pour ouvrir Spotlight.',
    'Appuyez sur <kbd>⌘</kbd> <kbd>4</kbd>, ou cliquez sur le bouton Presse-papiers, à côté de la recherche.',
    'La première fois, le Mac demande votre accord. Acceptez pour activer l’historique.',
    'Trouvez l’élément, sélectionnez-le et appuyez sur <kbd>⌘</kbd> <kbd>C</kbd>.',
    'Cliquez là où vous voulez l’utiliser et appuyez sur <kbd>⌘</kbd> <kbd>V</kbd>.'
  ])}

<h2>Combien de temps garde-t-il les copies ?</h2>
<p>Depuis macOS 26.1, vous choisissez : 30 minutes, 8 heures ou 7 jours. C’est dans <b>Réglages Système</b> › <b>Spotlight</b>, à <b>Résultats du presse-papiers</b>. Le bouton pour effacer l’historique s’y trouve aussi.</p>

<h2>Sur un Mac plus ancien</h2>
<p>Dans le Finder, <b>Édition</b> › <b>Afficher le presse-papiers</b> ne montre que la dernière copie. Pour voir les précédentes, il faut une app qui était déjà ouverte quand vous avez copié.</p>
${aviso('SimpleDrop, dans cette liste, est notre app. Les données viennent des pages officielles, lues le 1er janvier 2027. Nous n’avons pas testé les autres à l’usage.')}
${tabela({
    legenda: 'Les apps qui gardent ce que vous copiez, le 1er janvier 2027',
    cabecalho: ['App', 'Idéale pour', 'Prix', 'macOS'],
    linhas: [
      ['<a href="https://maccy.app/">Maccy</a>', 'L’historique seul, rien de plus', 'Gratuit sur son site', '14+'],
      ['<a href="https://eternalstorms.at/yoink/mac/">Yoink</a>', 'L’historique et une étagère de fichiers', precos.yoink, '12+'],
      ['<a href="/fr/simpledrop/">SimpleDrop</a> (la nôtre)', 'L’historique, l’étagère et les dossiers ensemble', precos.simpledrop, '12+']
    ]
  })}

<h2>Laquelle utiliser ?</h2>
${escolhas([
    ['J’ai macOS 26 et je veux juste retrouver un texte', 'Spotlight, déjà dans le Mac'],
    ['Mon Mac est plus ancien et je ne veux pas payer', 'Maccy'],
    ['Je copie des textes et je réunis aussi des fichiers', 'Yoink ou SimpleDrop'],
    ['Je veux garder plus de 7 jours', 'Une app']
  ])}
<p>Vous hésitez entre Yoink et SimpleDrop ? Voyez la <a href="${comparacao}">comparaison avec Dropover</a>, qui parle des trois.</p>

<h2>Comment l’activer dans SimpleDrop</h2>
<p>L’historique est désactivé au départ. C’est vous qui décidez.</p>
${passos([
    'Cliquez sur l’icône de SimpleDrop, dans la barre des menus.',
    'Dans <b>Garder ce que je copie</b>, choisissez <b>Texte uniquement</b> ou <b>Tout</b>.',
    'Pour retrouver une copie, appuyez sur <kbd>⌥</kbd> droite et <kbd>?</kbd>. L’étagère s’ouvre au milieu de l’écran. Tapez une partie du texte.',
    'Appuyez sur <kbd>↵</kbd> pour le copier à nouveau. Ensuite, collez.'
  ])}
${captura({ idioma, nome: 'busca', alt: 'L’étagère de SimpleDrop au milieu de l’écran, avec une recherche et ses résultats', legenda: 'La recherche de SimpleDrop regarde les noms des fichiers et aussi dans les textes.' })}

<h2>Et les mots de passe ?</h2>
<p>Un historique peut garder des choses que vous ne vouliez pas garder. Pour Spotlight, Apple prévient que des informations sensibles peuvent apparaître. Dans SimpleDrop, ce que votre gestionnaire de mots de passe marque comme mot de passe est laissé de côté. Un mot de passe copié depuis une note n’a pas cette marque, donc il entre comme n’importe quel texte.</p>

<h2>Questions</h2>
${perguntas([
    ['Puis-je récupérer ce que j’ai copié avant de l’activer ?', 'Non. Sans historique, le Mac ne garde que la dernière copie. Chaque nouvelle copie efface la précédente.'],
    ['L’historique de Spotlight dure-t-il toujours ?', 'Non. Le maximum est de 7 jours. Pour un texte que vous utilisez souvent, l’app Notes est un meilleur endroit.'],
    ['⌘4 n’a rien ouvert. Que faire ?', 'Ouvrez d’abord Spotlight avec <kbd>⌘</kbd> <kbd>Espace</kbd>. <kbd>⌘</kbd> <kbd>4</kbd> ne marche que lorsqu’il est ouvert, sur macOS 26 ou plus récent.']
  ])}
`,
  conferencia: 'Sources, lues le 1er janvier 2027 : <a href="https://support.apple.com/fr-fr/guide/mac-help/mchl40d5b86b/mac">aide d’Apple sur l’historique dans Spotlight</a>, <a href="https://www.macrumors.com/2025/11/04/more-spotlight-clipboard-settings-macos-26-1/">MacRumors, sur la durée</a>, <a href="https://maccy.app/">Maccy</a> et <a href="https://eternalstorms.at/yoink/mac/">Yoink</a>. Noms des menus vérifiés sur macOS 26.5.'
}
