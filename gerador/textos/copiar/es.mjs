import { aviso, captura, dica, escolhas, passos, perguntas, resposta, tabela } from '../../blocos.mjs'
import { ENDERECOS, PRECOS } from '../comuns.mjs'

const idioma = 'es'
const precos = PRECOS.es
const { pastas, comparacao, mover, historico } = ENDERECOS.es

export const artigoMover = {
  chave: 'mover',
  endereco: mover,
  titulo: 'Cortar y pegar archivos en Mac: el atajo correcto',
  descricao: 'En el Finder, ⌘X no corta archivos. Copia con ⌘C y pega con ⌥⌘V: el archivo cambia de carpeta en vez de duplicarse. También desde el menú y arrastrando.',
  h1: 'Cómo cortar y pegar archivos en Mac',
  chamada: 'En el Finder, el cortar va al final, no al principio. Primero copias. Al pegar, dices que quieres mover.',
  resumo: 'El atajo que mueve el archivo en vez de crear una copia.',
  cartaz: 'Cortar archivos en Mac: el atajo correcto.',
  corpo: `
${resposta({
    titulo: 'Respuesta corta',
    texto: '<p>Haz clic en el archivo y pulsa <kbd>⌘</kbd> <kbd>C</kbd>. Abre la carpeta de destino y pulsa <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. El archivo sale de la carpeta anterior y pasa a la nueva.</p>'
  })}

<h2>Paso a paso</h2>
${passos([
    'En el Finder, haz clic en el archivo. Para elegir varios, mantén <kbd>⌘</kbd> y haz clic en cada uno.',
    'Pulsa <kbd>⌘</kbd> <kbd>C</kbd>. Todavía no cambia nada en la pantalla.',
    'Abre la carpeta adonde va.',
    'Pulsa <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Listo, el archivo cambió de sitio.'
  ])}
${dica('¿Lo moviste al sitio equivocado? Pulsa <kbd>⌘</kbd> <kbd>Z</kbd> enseguida para deshacer.')}

<h2>¿Por qué no funciona ⌘X?</h2>
<p>En el Mac, <kbd>⌘</kbd> <kbd>X</kbd> corta texto, no archivos. En el Finder, eliges entre copiar y mover al final.</p>
<p>Tiene su lado bueno. Si cambias de idea a mitad de camino, el archivo sigue en su carpeta original.</p>

<h2>Desde el menú, sin memorizar nada</h2>
${passos([
    'Copia el archivo y abre la carpeta de destino.',
    'Haz clic en el menú <b>Edición</b>, arriba en la pantalla.',
    'Mantén <kbd>⌥</kbd> Opción. La opción de pegar se convierte en <b>Trasladar ítem aquí</b>. Haz clic en ella.'
  ])}

<h2>Arrastrando</h2>
<p>Al arrastrar, el Mac decide según el destino. Una tecla cambia esa decisión.</p>
${escolhas([
    ['Arrastrar a otra carpeta del mismo disco', 'Mueve'],
    ['Lo mismo, con <kbd>⌥</kbd> Opción', 'Copia'],
    ['Arrastrar a otro disco, como una memoria USB', 'Copia'],
    ['Lo mismo, con <kbd>⌘</kbd> Comando', 'Mueve']
  ])}

<h2>¿Y si los archivos están en carpetas diferentes?</h2>
<p><kbd>⌘</kbd> <kbd>C</kbd> solo recuerda la última copia. Si copias en una carpeta y luego en otra, la primera se pierde. Mueve una carpeta cada vez, o reúne todo antes. Mira <a href="${pastas}">cinco formas de reunir archivos de varias carpetas</a>.</p>

<h2>Cuando lo haces todo el día</h2>
${aviso('Aquí hablamos de SimpleDrop, que es nuestra app. Para mover un archivo de vez en cuando, el atajo de arriba basta y es gratis.')}
<p>SimpleDrop abre las carpetas del Mac en un panel en el borde de la pantalla. Arrastras un archivo a una carpeta y se mueve. Con <kbd>⌥</kbd> Opción, se copia. Puedes buscar, renombrar y crear carpetas ahí mismo, sin abrir muchas ventanas del Finder.</p>
${captura({ idioma, nome: 'pastas', alt: 'SimpleDrop con la carpeta Descargas abierta y tres archivos marcados', legenda: 'Las carpetas del Mac abiertas en SimpleDrop, con tres archivos marcados.' })}
<p>Cuesta ${precos.simpledrop}, una sola vez, con 7 días de prueba. Funciona en macOS 12 o posterior.</p>

<h2>Preguntas</h2>
${perguntas([
    ['¿Funciona con carpetas enteras?', 'Sí. Copia la carpeta con <kbd>⌘</kbd> <kbd>C</kbd> y pega con <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Todo lo de dentro va con ella.'],
    ['El atajo no hizo nada. ¿Por qué?', 'Comprueba que copiaste el archivo y no su nombre. Mira también que la ventana de destino esté delante. En apps de texto, el mismo atajo hace otra cosa: pega el estilo.'],
    ['¿Cómo borro con el teclado?', 'Haz clic en el archivo y pulsa <kbd>⌘</kbd> <kbd>⌫</kbd>. Va a la Papelera.']
  ])}
`,
  conferencia: 'Atajos comprobados en la página de Apple: <a href="https://support.apple.com/es-es/102650">atajos de teclado del Mac</a>. Nombre del menú comprobado en macOS 26.5.'
}

export const artigoHistorico = {
  chave: 'historico',
  endereco: historico,
  titulo: 'Historial del portapapeles en Mac: cómo verlo',
  descricao: 'En macOS 26 o posterior, pulsa ⌘ Espacio y luego ⌘4 para ver lo que copiaste. En un Mac más antiguo, solo una app guarda el historial. Mira las opciones.',
  h1: 'Cómo ver el historial del portapapeles en Mac',
  chamada: 'macOS 26 trae su propio historial, dentro de Spotlight. Antes de eso, el Mac solo recuerda la última copia.',
  resumo: 'Dónde está el historial de macOS y qué hacer en un Mac más antiguo.',
  cartaz: 'Mira todo lo que copiaste en tu Mac.',
  corpo: `
${resposta({
    titulo: 'Respuesta corta',
    texto: '<p><b>macOS 26 o posterior:</b> pulsa <kbd>⌘</kbd> <kbd>Espacio</kbd> y luego <kbd>⌘</kbd> <kbd>4</kbd>.</p><p><b>macOS 15 o anterior:</b> no hay historial incluido. Necesitas una app, y solo guarda lo que copies a partir de ese momento.</p>'
  })}
${dica('¿No sabes cuál tienes? Haz clic en la manzana, en la esquina de la pantalla, y en <b>Acerca de este Mac</b>.')}

<h2>En macOS 26 o posterior</h2>
${passos([
    'Pulsa <kbd>⌘</kbd> <kbd>Espacio</kbd> para abrir Spotlight.',
    'Pulsa <kbd>⌘</kbd> <kbd>4</kbd>, o haz clic en el botón Portapapeles, junto a la búsqueda.',
    'La primera vez, el Mac te pide permiso. Acepta para activar el historial.',
    'Busca el elemento, selecciónalo y pulsa <kbd>⌘</kbd> <kbd>C</kbd>.',
    'Haz clic donde lo quieres usar y pulsa <kbd>⌘</kbd> <kbd>V</kbd>.'
  ])}

<h2>¿Cuánto tiempo lo guarda?</h2>
<p>Desde macOS 26.1, tú eliges: 30 minutos, 8 horas o 7 días. Está en <b>Ajustes del Sistema</b> › <b>Spotlight</b>, en <b>Resultados del portapapeles</b>. Ahí también está el botón para borrar el historial.</p>

<h2>En un Mac más antiguo</h2>
<p>En el Finder, <b>Edición</b> › <b>Mostrar portapapeles</b> enseña solo la última copia. Para ver las anteriores, necesitas una app que ya estuviera activa cuando copiaste.</p>
${aviso('SimpleDrop, en esta lista, es nuestra app. Los datos salen de las páginas oficiales, leídas el 1 de enero de 2027. No hemos probado las otras en el uso diario.')}
${tabela({
    legenda: 'Apps que guardan lo que copias, el 1 de enero de 2027',
    cabecalho: ['App', 'Mejor para', 'Precio', 'macOS'],
    linhas: [
      ['<a href="https://maccy.app/">Maccy</a>', 'Solo el historial, nada más', 'Gratis en su web', '14+'],
      ['<a href="https://eternalstorms.at/yoink/mac/">Yoink</a>', 'Historial y bandeja de archivos', '9,99 € · MX$99', '12+'],
      ['<a href="/es/simpledrop/">SimpleDrop</a> (nuestra)', 'Historial, bandeja y carpetas juntos', precos.simpledrop, '12+']
    ]
  })}

<h2>¿Cuál usar?</h2>
${escolhas([
    ['Tengo macOS 26 y solo quiero encontrar un texto', 'Spotlight, que ya viene en el Mac'],
    ['Mi Mac es más antiguo y no quiero pagar', 'Maccy'],
    ['Copio textos y también reúno archivos', 'Yoink o SimpleDrop'],
    ['Quiero guardar más de 7 días', 'Una app']
  ])}
<p>¿Dudas entre Yoink y SimpleDrop? Mira la <a href="${comparacao}">comparación con Dropover</a>, que habla de las tres.</p>

<h2>Cómo activarlo en SimpleDrop</h2>
<p>El historial viene desactivado. Tú decides si lo quieres.</p>
${passos([
    'Haz clic en el icono de SimpleDrop, en la barra de menús.',
    'En <b>Guardar lo que copio</b>, elige <b>Solo texto</b> o <b>Todo</b>.',
    'Para encontrar una copia, pulsa <kbd>⌥</kbd> derecho y <kbd>?</kbd>. La bandeja se abre en el centro de la pantalla. Escribe una parte del texto.',
    'Pulsa <kbd>↵</kbd> para copiarlo otra vez. Después, pega.'
  ])}
${captura({ idioma, nome: 'busca', alt: 'La bandeja de SimpleDrop en el centro de la pantalla, con una búsqueda y los resultados', legenda: 'La búsqueda de SimpleDrop mira los nombres de los archivos y también dentro de los textos.' })}

<h2>¿Y las contraseñas?</h2>
<p>Un historial puede guardar cosas que no querías guardar. En Spotlight, la propia Apple avisa de que puede aparecer información sensible. En SimpleDrop, lo que tu gestor de contraseñas marca como contraseña queda fuera. Una contraseña copiada de una nota no lleva esa marca, así que entra como cualquier texto.</p>

<h2>Preguntas</h2>
${perguntas([
    ['¿Puedo recuperar algo que copié antes de activarlo?', 'No. Sin historial, el Mac guarda solo la última copia. Cada copia nueva borra la anterior.'],
    ['¿El historial de Spotlight dura para siempre?', 'No. El máximo son 7 días. Para un texto que usas siempre, es mejor la app Notas.'],
    ['⌘4 no abrió nada. ¿Y ahora?', 'Primero abre Spotlight con <kbd>⌘</kbd> <kbd>Espacio</kbd>. <kbd>⌘</kbd> <kbd>4</kbd> solo funciona con él abierto, en macOS 26 o posterior.']
  ])}
`,
  conferencia: 'Fuentes, leídas el 1 de enero de 2027: <a href="https://support.apple.com/es-es/guide/mac-help/mchl40d5b86b/mac">ayuda de Apple sobre el historial en Spotlight</a>, <a href="https://www.macrumors.com/2025/11/04/more-spotlight-clipboard-settings-macos-26-1/">MacRumors, sobre el tiempo de guardado</a>, <a href="https://maccy.app/">Maccy</a> y <a href="https://eternalstorms.at/yoink/mac/">Yoink</a>. Nombres de los menús comprobados en macOS 26.5.'
}
