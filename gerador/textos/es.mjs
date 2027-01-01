import { aviso, captura, dica, escolhas, fichaDoApp, janelaDoFinder, passos, perguntas, resposta, tabela } from '../blocos.mjs'
import { ENDERECOS, PRECOS } from './comuns.mjs'
import { artigoHistorico, artigoMover } from './copiar/es.mjs'
import { es as produto } from './produto/es.mjs'

const idioma = 'es'
const precos = PRECOS.es
const { pastas, comparacao, alternativas } = ENDERECOS.es

const artigoPastas = {
  chave: 'pastas',
  endereco: pastas,
  titulo: 'Seleccionar archivos de carpetas diferentes en Mac: 5 formas',
  descricao: 'El Finder no suma la selección de dos ventanas. Así puedes reunir archivos de varias carpetas con la vista de lista, la búsqueda, las etiquetas y más.',
  h1: 'Cómo seleccionar archivos de carpetas diferentes en Mac',
  chamada: 'El Finder no suma la selección de dos ventanas. Pero sí puedes llevarte todo de una vez. Aquí van cinco formas. Cuatro no piden instalar nada.',
  resumo: 'Cinco formas de reunir archivos de varias carpetas. Cuatro ya vienen en el Mac.',
  cartaz: '¿Archivos en carpetas diferentes? Llévatelos todos de una vez.',
  corpo: `
${resposta({
    titulo: 'Respuesta corta',
    texto: '<p>Abre la carpeta que contiene a las demás y pulsa <kbd>⌘</kbd> <kbd>2</kbd>. Haz clic en la flechita de cada carpeta para ver lo que hay dentro. Después, mantén pulsada <kbd>⌘</kbd> y haz clic en cada archivo. Arrastra uno y los demás van con él.</p>'
  })}

<h2>¿Qué forma te conviene?</h2>
${escolhas([
    ['Las carpetas están dentro de una misma carpeta', '<a href="#lista">Vista de lista</a>'],
    ['Los archivos son del mismo tipo o comparten parte del nombre', '<a href="#busqueda">Búsqueda</a>'],
    ['Vas a elegir poco a poco, en varios días', '<a href="#etiquetas">Etiquetas</a>'],
    ['Tienes que entregar una carpeta lista', '<a href="#carpeta">Carpeta temporal</a>'],
    ['Lo haces cada semana, con carpetas lejos una de otra', '<a href="#bandeja">App de bandeja</a>']
  ])}

<h2 id="lista">1. Vista de lista</h2>
<p>Es lo más rápido cuando las carpetas están en el mismo sitio.</p>
${passos([
    'En el Finder, abre la carpeta que contiene a las demás.',
    'Pulsa <kbd>⌘</kbd> <kbd>2</kbd>. Es lo mismo que el menú <b>Visualización</b> › <b>como lista</b>.',
    'Haz clic en la flechita que hay junto a cada carpeta. Se abre ahí mismo, sin cambiar de ventana.',
    'Haz clic en el primer archivo. Mantén pulsada <kbd>⌘</kbd> y haz clic en los demás, en cualquier carpeta abierta.',
    'Arrastra uno de los archivos marcados. Van todos juntos.'
  ])}
${janelaDoFinder({
    titulo: 'Proyecto',
    alt: 'Una ventana en lista con tres carpetas. Contratos y Fotos están abiertas, con un archivo marcado en cada una.',
    legenda: 'Ilustración: dos carpetas abiertas en la misma lista, con un archivo marcado en cada una.',
    linhas: [
      { nome: 'Contratos', estado: 'aberta' },
      { nome: 'Contrato.pdf', desenho: 'contrato', estado: 'dentro marcado' },
      { nome: 'Factura.pdf', desenho: 'nota', estado: 'dentro' },
      { nome: 'Fotos', estado: 'aberta' },
      { nome: 'Montañas.jpg', desenho: 'montanhas', estado: 'dentro' },
      { nome: 'Playa.jpg', desenho: 'praia', estado: 'dentro marcado' },
      { nome: 'Vídeos', estado: 'fechada' }
    ]
  })}
${dica('Con el teclado, selecciona una carpeta y pulsa <kbd>→</kbd> para abrirla o <kbd>←</kbd> para cerrarla.')}

<h2 id="busqueda">2. Búsqueda del Finder</h2>
<p>Sirve cuando los archivos tienen algo en común, como “todos los PDF” o “todo lo que diga contrato”.</p>
${passos([
    'Abre la carpeta que contiene a las demás y pulsa <kbd>⌘</kbd> <kbd>F</kbd>.',
    'En <b>Buscar</b>, haz clic en el nombre de la carpeta. Si dejas <b>Este Mac</b>, busca en todo el equipo.',
    'Escribe parte del nombre. O usa el filtro <b>Clase</b> y elige PDF, imagen u otro.',
    'Pulsa <kbd>⌘</kbd> <kbd>A</kbd> para marcar todos, o <kbd>⌘</kbd> y clic para elegir.'
  ])}
<p>La búsqueda entra en las carpetas de dentro. Por eso el resultado ya sale todo junto.</p>

<h2 id="etiquetas">3. Etiquetas de colores</h2>
<p>Es lo mejor para elegir con calma. La marca se queda en el archivo hasta que la quitas.</p>
${passos([
    'Haz clic con el botón derecho en un archivo y elige un color.',
    'Haz lo mismo con los demás, en cualquier carpeta.',
    'En la barra lateral del Finder, haz clic en ese color. Los archivos aparecen juntos.',
    'Pulsa <kbd>⌘</kbd> <kbd>A</kbd> y arrástralos todos.',
    'Al terminar, quita la etiqueta para volver a usar el color.'
  ])}
${dica('¿No ves el color en la barra lateral? Abre los ajustes del Finder, entra en <b>Etiquetas</b> y marca las que quieras ver.')}

<h2 id="carpeta">4. Carpeta temporal</h2>
<p>Da más trabajo, pero te deja una carpeta lista para enviar o comprimir.</p>
${passos([
    'En el Escritorio, pulsa <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd> para crear una carpeta.',
    'Arrastra los archivos hasta ella <b>con <kbd>⌥</kbd> Opción pulsada</b>. Así va una copia.',
    'Usa la carpeta. Después, bórrala.'
  ])}
${dica('Cuidado: sin Opción, en el mismo disco, el Finder <b>mueve</b> el archivo. Desaparece de su carpeta original.')}

<h2 id="bandeja">5. Una app de bandeja</h2>
${aviso('Aquí hablamos de SimpleDrop, que es nuestra app. Hay otras, algunas gratis. Mira la <a href="' + alternativas + '">lista con precios</a>.')}
<p>Una bandeja sujeta los archivos mientras cambias de carpeta. En SimpleDrop es así:</p>
${passos([
    'Arrastra el primer archivo hasta el borde de la pantalla y suéltalo en la bandeja.',
    'Abre otra carpeta y haz lo mismo. El original no se mueve: la bandeja solo guarda un acceso directo.',
    'Cuando lo tengas todo, lleva <b>Arrastrar todo</b> al correo, a la web o a la carpeta.'
  ])}
${captura({ idioma, nome: 'hero', alt: 'La bandeja de SimpleDrop con seis elementos guardados y el botón Arrastrar todo', legenda: 'La bandeja de SimpleDrop con elementos de varios sitios. “Arrastrar todo” se lleva los seis.' })}
<p>También puedes recorrer las carpetas dentro de la propia bandeja. Marca los archivos, haz clic en <b>Añadir a la bandeja</b> y pasa a la siguiente carpeta.</p>
${captura({ idioma, nome: 'pastas', alt: 'La bandeja con la carpeta Descargas abierta y tres archivos marcados', legenda: 'Las carpetas del Mac abiertas dentro de la bandeja, con tres archivos marcados.' })}
<p>¿Vale la pena? Si lo haces cada semana, sí. Si es solo una vez, las formas de arriba lo resuelven gratis.</p>

<h2>El error más común</h2>
<p>Copiar con <kbd>⌘</kbd> <kbd>C</kbd> en una carpeta, copiar otra vez en otra y pegar al final. No funciona: la segunda copia <b>borra la primera</b>. Solo se pegan los últimos archivos.</p>

<h2>Preguntas</h2>
${perguntas([
    ['¿Puedo seleccionar en dos ventanas a la vez?', 'No. Cada ventana tiene su propia selección, y solo cuenta la de la ventana en uso. Usa la vista de lista para ver las carpetas en una sola ventana.'],
    ['¿Cómo muevo los archivos en vez de copiarlos?', 'Copia con <kbd>⌘</kbd> <kbd>C</kbd>. En la carpeta de destino, pulsa <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. El Finder los mueve en vez de pegar una copia.'],
    ['¿Cómo marco varios archivos seguidos?', 'En la lista, haz clic en el primero, mantén pulsada <kbd>⇧</kbd> y haz clic en el último. Se marca todo lo que hay en medio.']
  ])}
`,
  conferencia: 'Nombres de los menús comprobados en macOS 26.5, en español de España. Pasos del Finder comprobados en la ayuda de Apple: <a href="https://support.apple.com/es-es/guide/mac-help/mchlp1378/mac">seleccionar ítems</a>, <a href="https://support.apple.com/es-es/guide/mac-help/mh35852/mac">arrastrar y soltar</a> y <a href="https://support.apple.com/es-es/guide/mac-help/mchlp15236/mac">etiquetas</a>.'
}

const artigoComparacao = {
  chave: 'comparacao',
  endereco: comparacao,
  titulo: 'Dropover o Yoink: precios y diferencias en 2027',
  descricao: '¿Dropover o Yoink? Precio, prueba gratis, cómo se abre cada uno, acciones, nube y iPhone. Datos de las páginas oficiales, leídos el 1 de enero de 2027.',
  h1: 'Dropover o Yoink: ¿cuál elegir?',
  chamada: 'Los dos sujetan tus archivos mientras cambias de ventana en el Mac. La diferencia está en lo que hace cada uno después.',
  resumo: 'Precio, prueba gratis y lo que hace cada uno, lado a lado.',
  cartaz: 'Dropover o Yoink. Precios y diferencias, lado a lado.',
  corpo: `
${aviso('<b>Quién escribe:</b> hacemos SimpleDrop, que compite con los dos. Los datos salen de las páginas oficiales de cada app, leídas el 1 de enero de 2027. No es una prueba de uso.')}
${resposta({
    titulo: 'Respuesta corta',
    texto: '<p><b>Elige Dropover</b> si quieres hacer cosas con los archivos: comprimir, convertir, compartir con un enlace, automatizar. También puedes seguir usándolo gratis, con una pequeña espera.</p><p><b>Elige Yoink</b> si quieres algo simple. Además guarda el historial de lo que copias y tiene app para iPhone y iPad.</p>'
  })}

<h2>Lado a lado</h2>
${tabela({
    legenda: 'Dropover y Yoink, según sus páginas oficiales el 1 de enero de 2027',
    cabecalho: ['', 'Dropover 5.4', 'Yoink 3.7'],
    linhas: [
      ['Precio, una sola vez', precos.dropover, precos.yoink],
      ['Prueba gratis', '14 días. Después sigue gratis, con 3 segundos de espera', '28 días, si lo descargas de su web'],
      ['Dónde comprar', 'App Store', 'App Store, su web o la suscripción Setapp'],
      ['Necesita', 'macOS 13 o posterior', 'macOS 12 o posterior'],
      ['Cómo se abre', 'Agitando el puntero mientras arrastras, con un atajo, con el notch o desde la barra de menús', 'Aparece solo en el borde cuando empiezas a arrastrar, o con un atajo'],
      ['Bandejas', 'Varias, con nombre y color', 'Una, que agrupa archivos en pilas'],
      ['Acciones', 'ZIP, reducir y convertir imágenes, extraer texto, PDF', 'Su página no lo menciona'],
      ['Compartir con enlace', 'Sí, con nube propia, iCloud, Dropbox, Google Drive y otras', 'Su página no lo menciona'],
      ['Historial de lo que copias', 'No lo encontramos en su web. Pega lo último que copiaste y reabre bandejas recientes', 'Sí. Deja fuera los gestores de contraseñas'],
      ['iPhone y iPad', 'Su página no lo menciona', 'Sí, con una app aparte'],
      ['Automatización', 'Atajos de Apple, scripts y carpetas vigiladas', 'Atajos de Apple']
    ]
  })}

<h2>La forma de abrir lo cambia todo</h2>
<p>En <b>Dropover</b>, arrastras un archivo y agitas el puntero. Aparece una ventanita donde está el cursor. Puedes tener varias, una para cada tarea.</p>
<p>En <b>Yoink</b>, solo empiezas a arrastrar. La bandeja aparece sola en el borde de la pantalla. En los ajustes puedes cambiar el sitio.</p>
<p>Si no quieres aprender ningún gesto, Yoink es más directo. Si llevas varias cosas a la vez, Dropover las separa mejor.</p>

<h2>Cuánto cuestan de verdad</h2>
<p>Ninguno es una suscripción. Pagas una vez.</p>
<p>En España cuestan casi lo mismo: 8,99 € <b>Dropover</b> y 9,99 € <b>Yoink</b>. En México, Yoink es más barato: MX$99 contra MX$179.</p>
<p>La diferencia llega después de la prueba. Dropover sigue funcionando gratis y solo te hace esperar 3 segundos. Si lo usas de vez en cuando, puede bastar.</p>

<h2>Cuál elegir</h2>
${escolhas([
    ['No quiero pagar', 'Dropover, gratis con la espera'],
    ['Comparto archivos con un enlace', 'Dropover'],
    ['Quiero encontrar lo que copié antes', 'Yoink'],
    ['Paso archivos entre el Mac y el iPhone', 'Yoink'],
    ['Comprimo y convierto a menudo', 'Dropover'],
    ['Mi Mac se quedó en macOS 12', 'Yoink']
  ])}

<h2>¿Y SimpleDrop?</h2>
<p>Es la nuestra. Junta tres cosas en el mismo panel: la bandeja, el historial de lo que copias y las carpetas del Mac. Vive en el borde, como Yoink. Con un atajo, se abre en el centro de la pantalla, lista para buscar.</p>
<ul>
<li><b>Historial:</b> viene desactivado. Si lo activas, guarda los textos o todo lo que copias. Lo que tu gestor de contraseñas marca como contraseña queda fuera, como en Yoink. En la web de Dropover no encontramos un historial automático.</li>
<li><b>Carpetas:</b> abres, buscas, mueves, renombras y borras archivos sin salir de la bandeja. No lo encontramos en las webs de Dropover y Yoink. Dropover copia y mueve archivos a las carpetas que más usas.</li>
<li><b>Acciones:</b> comprime en ZIP, convierte y reduce imágenes, como Dropover.</li>
</ul>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop con la carpeta Descargas abierta y tres archivos marcados', legenda: 'En SimpleDrop, las carpetas del Mac se abren dentro de la bandeja.' })}
<p><b>Lo que no tiene:</b> app para iPhone, enlaces para compartir, lectura de texto en imágenes, carpetas vigiladas ni automatización. Dropover hace casi todo eso, y Yoink tiene la app de iPhone. Si lo necesitas, quédate con una de ellas. También es nueva: salió en enero de 2027, y las otras llevan años.</p>
<p>Cuesta ${precos.simpledrop}, una sola vez, para hasta 3 Mac, con 7 días de prueba. Funciona en macOS 12 o posterior.</p>

<h2>Nuestro consejo</h2>
<p>Prueba antes de pagar. Las tres te dejan. Usa cada una dos días en tu trabajo de verdad y quédate con la que abras sin pensar. Si ninguna te sirve, mira <a href="${alternativas}">otras opciones con precios</a>.</p>
`,
  conferencia: 'Fuentes, leídas el 1 de enero de 2027: <a href="https://dropoverapp.com/">web de Dropover</a>, <a href="https://apps.apple.com/es/app/id1355679052">Dropover en la App Store</a>, <a href="https://eternalstorms.at/yoink/mac/">web de Yoink</a> y <a href="https://apps.apple.com/es/app/id457622435">Yoink en la App Store</a>. Los precios cambian. Compruébalos antes de comprar.'
}

const artigoAlternativas = {
  chave: 'alternativas',
  endereco: alternativas,
  titulo: '8 alternativas a Dropover para Mac, con precios de 2027',
  descricao: 'Lista honesta de alternativas a Dropover: Yoink, Dockside, Unclutter, Dropzone y opciones gratis. Con precio, macOS y para quién sirve cada una.',
  h1: 'Alternativas a Dropover para Mac',
  chamada: 'Ocho apps que sujetan archivos mientras cambias de ventana. Con precio, versión de macOS y para quién sirve cada una.',
  resumo: 'Ocho apps, tres de ellas gratis, y para quién sirve cada una.',
  cartaz: '8 alternativas a Dropover, con precios.',
  corpo: `
${aviso('<b>Quién escribe:</b> hacemos SimpleDrop, que está al final de esta lista. Los datos salen de las páginas oficiales, leídas el 1 de enero de 2027. No hemos usado todas en el día a día.')}
${resposta({
    titulo: 'Respuesta corta',
    texto: '<p><b>La más simple:</b> Yoink. <b>Para guardar también notas y lo que copias:</b> Unclutter o Dockside. <b>Para enviar archivos a servidores:</b> Dropzone. <b>Gratis:</b> Boring Notch o Tokri.</p>'
  })}

<h2>Quizá no necesites cambiar</h2>
<p>La prueba de Dropover dura 14 días, pero la app no se detiene después. Sigue gratis, con 3 segundos de espera. Si tu problema es solo el precio, prueba a usarla así una semana.</p>

<h2>Resumen</h2>
${tabela({
    legenda: 'Precios y requisitos el 1 de enero de 2027',
    cabecalho: ['App', 'Mejor para', 'Precio', 'macOS'],
    linhas: [
      ['<a href="#yoink">Yoink</a>', 'Algo simple en el borde', '9,99 € · MX$99', '12+'],
      ['<a href="#dockside">Dockside</a>', 'Usar junto al Dock', precos.dockside, '13+'],
      ['<a href="#unclutter">Unclutter</a>', 'Archivos, notas y copias juntos', '32,99 € · MX$699', '10.13+'],
      ['<a href="#dropzone">Dropzone</a>', 'Enviar a servidores', precos.dropzone, '13+'],
      ['<a href="#boring">Boring Notch</a>', 'Usar el notch', 'Gratis', '14+'],
      ['<a href="#tokri">Tokri</a>', 'Mac, Windows y Linux', 'Gratis', 'Ver su página'],
      ['<a href="#gladys">Gladys</a>', 'Llevar cosas al iPhone', 'Gratis', '13+'],
      ['<a href="#simpledrop">SimpleDrop</a> (nuestra)', 'Bandeja con las carpetas del Mac', precos.simpledrop, '12+']
    ]
  })}

<h2>De pago</h2>
<div id="yoink">${fichaDoApp({
    nome: 'Yoink',
    para: 'Para quien quiere algo simple.',
    texto: '<p>La bandeja aparece en el borde cuando empiezas a arrastrar. Guarda el historial de lo que copias y se entiende con la app de iPhone y iPad, que se vende aparte.</p>',
    cuidado: 'Su página no habla de comprimir ni convertir archivos. Comparamos las dos en <a href="' + comparacao + '">Dropover o Yoink</a>.',
    fatos: [`${precos.yoink}, una vez`, '28 días de prueba desde su web', 'macOS 12 o posterior'],
    site: '<a href="https://eternalstorms.at/yoink/mac/">Web de Yoink</a>'
  })}</div>
<div id="dockside">${fichaDoApp({
    nome: 'Dockside',
    para: 'Para quien vive en el Dock.',
    texto: '<p>La bandeja está junto al Dock o en cualquier borde. Tiene historial de lo que copias, ZIP y notas rápidas.</p>',
    cuidado: 'Se vende en dólares, en la web de la app.',
    fatos: [`${precos.dockside}, una vez, hasta 3 Mac`, '14 días de prueba', 'macOS 13 o posterior'],
    site: '<a href="https://hachipoo.com/dockside-app">Web de Dockside</a>'
  })}</div>
<div id="unclutter">${fichaDoApp({
    nome: 'Unclutter',
    para: 'Para tener archivos, notas y copias en un solo lugar.',
    texto: '<p>Llevas el puntero a la parte de arriba de la pantalla, te desplazas hacia abajo y se abre un panel con tres partes: archivos, notas y el historial de lo que copiaste.</p>',
    cuidado: 'Es de las más caras de la lista. Solo compensa si vas a usar las tres partes.',
    fatos: [`${precos.unclutter}, una vez`, '10 días de prueba', 'macOS 10.13 o posterior'],
    site: '<a href="https://unclutterapp.com/">Web de Unclutter</a>'
  })}</div>
<div id="dropzone">${fichaDoApp({
    nome: 'Dropzone',
    para: 'Para quien envía archivos todo el día.',
    texto: '<p>Sueltas el archivo en una acción y ella hace el resto: lo manda por SFTP o Amazon S3, reduce imágenes, lo mueve a una carpeta, ejecuta un atajo.</p>',
    cuidado: 'Si solo quieres sujetar archivos, es más de lo que necesitas.',
    fatos: [`${precos.dropzone}, una vez`, '14 días de prueba', 'macOS 13 o posterior'],
    site: '<a href="https://aptonic.com/">Web de Dropzone</a>'
  })}</div>

<h2>Gratis</h2>
<p>Dos de estas apps no tienen la verificación de Apple. La primera vez, macOS las bloquea y tienes que permitirlas en Ajustes o en Terminal. Hazlo solo si confías en quien las publica, y descárgalas siempre de su página oficial.</p>
<div id="boring">${fichaDoApp({
    nome: 'Boring Notch',
    para: 'Para dar uso al notch.',
    texto: '<p>Convierte el notch en una zona con bandeja de archivos, AirDrop, música y calendario. Es de código abierto.</p>',
    cuidado: 'No tiene la verificación de Apple.',
    fatos: ['Gratis', 'macOS 14 o posterior'],
    site: '<a href="https://github.com/TheBoredTeam/boring.notch">Página de Boring Notch</a>'
  })}</div>
<div id="tokri">${fichaDoApp({
    nome: 'Tokri',
    para: 'Para quien también usa Windows o Linux.',
    texto: '<p>Se abre al agitar el puntero, como Dropover. Es de código abierto.</p>',
    cuidado: 'En el Mac no tiene la verificación de Apple.',
    fatos: ['Gratis', 'Última versión: septiembre de 2026'],
    site: '<a href="https://github.com/ysuraj1999/tokri">Página de Tokri</a>'
  })}</div>
<div id="gladys">${fichaDoApp({
    nome: 'Gladys',
    para: 'Para llevar cosas del Mac al iPhone.',
    texto: '<p>Guarda archivos, textos y enlaces con etiquetas, y lo mantiene todo igual en el iPhone y el iPad con iCloud.</p>',
    cuidado: 'La última versión para Mac es de enero de 2024.',
    fatos: ['Gratis, acepta propinas', 'macOS 13 o posterior'],
    site: '<a href="https://apps.apple.com/es/app/gladys/id1382386877">Gladys en la App Store</a>'
  })}</div>

<h2>La nuestra</h2>
<div id="simpledrop">${fichaDoApp({
    nome: 'SimpleDrop',
    para: 'Para tener la bandeja y las carpetas del Mac en el mismo sitio.',
    texto: `<p>Arrastras hasta el borde y sueltas. También se abre con un atajo, en el centro de la pantalla, con búsqueda. Si activas la opción, guarda también lo que copias. Comprime, convierte, reduce imágenes y separa las cosas por proyecto. Tus archivos no salen del Mac.</p>${captura({ idioma, nome: 'acoes', alt: 'El menú de acciones de SimpleDrop, con comprimir en ZIP, convertir y reducir a la mitad', legenda: 'Las acciones de SimpleDrop, con un clic derecho.' })}`,
    cuidado: 'No tiene app de iPhone, enlaces para compartir ni automatización. Es nueva, de enero de 2027, y por ahora solo para Mac.',
    fatos: [`${precos.simpledrop}, una vez, hasta 3 Mac`, '7 días de prueba', 'macOS 12 o posterior'],
    site: `<a href="${produto.endereco}">Página de SimpleDrop</a>`
  })}</div>

<h2>Cómo elegir bien</h2>
${passos([
    'Piensa en lo que te molesta hoy: el precio, el gesto para abrir o algo que falta.',
    'Elige dos de la lista que lo resuelvan. No pruebes cinco.',
    'Usa cada una dos días en tu trabajo normal.',
    'Quédate con la que abriste sin acordarte de que era una prueba.'
  ])}
<p>Si solo necesitas reunir archivos de varias carpetas, quizá ni te haga falta una app. Mira <a href="${pastas}">cinco formas de hacerlo en el Mac</a>.</p>
`,
  conferencia: 'Precios y requisitos leídos en la página oficial de cada app el 1 de enero de 2027. Los precios cambian. Compruébalos antes de comprar.'
}

export const es = {
  codigo: idioma,
  html: 'es',
  regiao: 'es_ES',
  nome: 'Español',
  base: '/es/simpledrop/articulos/',
  paginaDoApp: produto.endereco,
  produto,
  dataEscrita: '1 de enero de 2027',
  interface: {
    pular: 'Saltar al contenido',
    artigos: 'Artículos',
    idiomas: 'Idiomas',
    trilha: 'Estás en',
    baixar: 'Probar 7 días gratis',
    baixarCurto: 'Probar gratis',
    conhecer: 'Ver cómo funciona',
    assinatura: 'Por <b>ADOMN SOFTWARE</b>, que hace SimpleDrop',
    conferido: 'Comprobado el',
    final: 'Tu Mac puede tener un bolsillo.',
    finalTexto: 'SimpleDrop sujeta tus archivos en el borde de la pantalla. Pagas una vez, ' + precos.simpledrop + '. macOS 12 o posterior.',
    outros: 'Lee también',
    suporte: 'Soporte',
    privacidade: 'Privacidad',
    apps: 'Todas las apps'
  },
  indice: {
    titulo: 'Artículos sobre archivos en el Mac · SimpleDrop',
    descricao: 'Guías cortas para reunir, mover y guardar archivos en el Mac, y comparaciones de apps de bandeja con precios y fechas.',
    h1: 'Artículos',
    chamada: 'Guías cortas para manejar archivos en el Mac. Escritas por quienes hacen SimpleDrop.'
  },
  artigos: [artigoPastas, artigoMover, artigoHistorico, artigoComparacao, artigoAlternativas]
}
