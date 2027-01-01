import { aviso, captura, dica, escolhas, passos, perguntas, resposta, tabela } from '../../blocos.mjs'
import { ENDERECOS, PRECOS } from '../comuns.mjs'

const idioma = 'pt'
const precos = PRECOS.pt
const { pastas, comparacao, mover, historico } = ENDERECOS.pt

export const artigoMover = {
  chave: 'mover',
  endereco: mover,
  titulo: 'Recortar e colar arquivos no Mac: o atalho certo',
  descricao: 'No Finder, ⌘X não recorta arquivos. Copie com ⌘C e cole com ⌥⌘V: o arquivo muda de pasta em vez de ganhar uma cópia. Veja também pelo menu e arrastando.',
  h1: 'Como recortar e colar arquivos no Mac',
  chamada: 'No Finder, o recortar fica no fim, não no começo. Primeiro você copia. Na hora de colar, diz que quer mover.',
  resumo: 'O atalho que move o arquivo em vez de criar uma cópia.',
  cartaz: 'Recortar arquivos no Mac: o atalho certo.',
  corpo: `
${resposta({
    titulo: 'Resposta curta',
    texto: '<p>Clique no arquivo e aperte <kbd>⌘</kbd> <kbd>C</kbd>. Abra a pasta de destino e aperte <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. O arquivo sai da pasta antiga e vai para a nova.</p>'
  })}

<h2>Passo a passo</h2>
${passos([
    'No Finder, clique no arquivo. Para pegar vários, segure <kbd>⌘</kbd> e clique em cada um.',
    'Aperte <kbd>⌘</kbd> <kbd>C</kbd>. Nada muda na tela ainda.',
    'Abra a pasta para onde ele vai.',
    'Aperte <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Pronto, o arquivo mudou de lugar.'
  ])}
${dica('Moveu para o lugar errado? Aperte <kbd>⌘</kbd> <kbd>Z</kbd> logo em seguida para desfazer.')}

<h2>Por que ⌘X não funciona?</h2>
<p>No Mac, <kbd>⌘</kbd> <kbd>X</kbd> recorta texto, não arquivo. No Finder, a escolha entre copiar e mover fica para o final.</p>
<p>Isso tem um lado bom. Se você mudar de ideia no meio do caminho, o arquivo continua na pasta original.</p>

<h2>Pelo menu, sem decorar nada</h2>
${passos([
    'Copie o arquivo e abra a pasta de destino.',
    'Clique no menu <b>Editar</b>, no alto da tela.',
    'Segure <kbd>⌥</kbd> Option. A opção de colar vira <b>Mover Item para Cá</b>. Clique nela.'
  ])}

<h2>Arrastando</h2>
<p>Ao arrastar, o Mac decide pelo lugar de destino. Uma tecla muda essa decisão.</p>
${escolhas([
    ['Arrastar para outra pasta do mesmo disco', 'Move'],
    ['O mesmo, segurando <kbd>⌥</kbd> Option', 'Copia'],
    ['Arrastar para outro disco, como um pendrive', 'Copia'],
    ['O mesmo, segurando <kbd>⌘</kbd> Command', 'Move']
  ])}

<h2>E se os arquivos estão em pastas diferentes?</h2>
<p>O <kbd>⌘</kbd> <kbd>C</kbd> só lembra da última cópia. Se você copiar numa pasta e depois em outra, a primeira se perde. Mova uma pasta por vez, ou junte tudo antes. Veja <a href="${pastas}">cinco jeitos de juntar arquivos de várias pastas</a>.</p>

<h2>Quando você faz isso o dia todo</h2>
${aviso('Aqui falamos do SimpleDrop, que é o nosso app. Para mover um arquivo de vez em quando, o atalho acima resolve de graça.')}
<p>O SimpleDrop abre as pastas do Mac num painel na borda da tela. Você arrasta um arquivo para uma pasta e ele é movido. Com <kbd>⌥</kbd> Option, é copiado. Dá para buscar, renomear e criar pastas ali mesmo, sem abrir várias janelas do Finder.</p>
${captura({ idioma, nome: 'pastas', alt: 'O SimpleDrop com a pasta Downloads aberta e três arquivos marcados', legenda: 'As pastas do Mac abertas no SimpleDrop, com três arquivos marcados.' })}
<p>Custa ${precos.simpledrop}, uma vez, com 7 dias de teste. Roda no macOS 12 ou mais novo.</p>

<h2>Dúvidas</h2>
${perguntas([
    ['Funciona com pastas inteiras?', 'Sim. Copie a pasta com <kbd>⌘</kbd> <kbd>C</kbd> e cole com <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>. Tudo que está dentro vai junto.'],
    ['O atalho não fez nada. Por quê?', 'Confira se você copiou o arquivo, e não o nome dele. Veja também se a janela da pasta de destino está na frente. Em apps de texto, o mesmo atalho faz outra coisa: cola o estilo.'],
    ['Como apagar pelo teclado?', 'Clique no arquivo e aperte <kbd>⌘</kbd> <kbd>⌫</kbd>. Ele vai para o Lixo.']
  ])}
`,
  conferencia: 'Atalhos conferidos na página da Apple: <a href="https://support.apple.com/pt-br/102650">atalhos de teclado do Mac</a>. Nome do menu conferido no macOS 26.5.'
}

export const artigoHistorico = {
  chave: 'historico',
  endereco: historico,
  titulo: 'Histórico da área de transferência no Mac: como ver',
  descricao: 'No macOS 26 ou mais novo, aperte ⌘ Espaço e ⌘4 para ver o que você copiou. Em Macs mais antigos, só um app guarda o histórico. Veja as opções.',
  h1: 'Como ver o histórico do que você copiou no Mac',
  chamada: 'O macOS 26 ganhou um histórico próprio, dentro do Spotlight. Nos mais antigos, o Mac só lembra da última cópia.',
  resumo: 'Onde fica o histórico do macOS e o que fazer num Mac mais antigo.',
  cartaz: 'Veja tudo o que você copiou no Mac.',
  corpo: `
${resposta({
    titulo: 'Resposta curta',
    texto: '<p><b>macOS 26 ou mais novo:</b> aperte <kbd>⌘</kbd> <kbd>Espaço</kbd> e depois <kbd>⌘</kbd> <kbd>4</kbd>.</p><p><b>macOS 15 ou mais antigo:</b> não existe histórico pronto. Você precisa de um app, e ele só guarda o que for copiado dali em diante.</p>'
  })}
${dica('Não sabe qual é o seu? Clique na maçã, no canto da tela, e em <b>Sobre Este Mac</b>.')}

<h2>No macOS 26 ou mais novo</h2>
${passos([
    'Aperte <kbd>⌘</kbd> <kbd>Espaço</kbd> para abrir o Spotlight.',
    'Aperte <kbd>⌘</kbd> <kbd>4</kbd>, ou clique no botão Área de Transferência, ao lado da busca.',
    'Na primeira vez, o Mac pede sua autorização. Aceite para ligar o histórico.',
    'Ache o item, selecione e aperte <kbd>⌘</kbd> <kbd>C</kbd>.',
    'Clique onde você quer usar e aperte <kbd>⌘</kbd> <kbd>V</kbd>.'
  ])}

<h2>Por quanto tempo ele guarda?</h2>
<p>Desde o macOS 26.1, você escolhe: 30 minutos, 8 horas ou 7 dias. Fica em <b>Ajustes do Sistema</b> › <b>Spotlight</b>, na parte <b>Resultados da Área de Transferência</b>. Ali também está o botão para limpar o histórico.</p>

<h2>Num Mac mais antigo</h2>
<p>No Finder, o menu <b>Editar</b> › <b>Mostrar Área de Transferência</b> mostra só a última cópia. Para ver as anteriores, você precisa de um app que já estivesse ligado quando copiou.</p>
${aviso('O SimpleDrop, nesta lista, é o nosso app. Os dados vêm das páginas oficiais, lidas em 1º de janeiro de 2027. Não testamos os outros no uso.')}
${tabela({
    legenda: 'Apps que guardam o que você copia, em 1º de janeiro de 2027',
    cabecalho: ['App', 'Melhor para', 'Preço', 'macOS'],
    linhas: [
      ['<a href="https://maccy.app/">Maccy</a>', 'Só o histórico, sem mais nada', 'Grátis no site', '14+'],
      ['<a href="https://eternalstorms.at/yoink/mac/">Yoink</a>', 'Histórico e bandeja de arquivos', precos.yoink, '12+'],
      ['<a href="/simpledrop/">SimpleDrop</a> (nosso)', 'Histórico, bandeja e pastas juntos', precos.simpledrop, '12+']
    ]
  })}

<h2>Qual usar?</h2>
${escolhas([
    ['Tenho o macOS 26 e só quero achar um texto', 'O Spotlight, que já vem no Mac'],
    ['Meu Mac é mais antigo e não quero pagar', 'Maccy'],
    ['Copio textos e também junto arquivos', 'Yoink ou SimpleDrop'],
    ['Quero guardar por mais de 7 dias', 'Um app']
  ])}
<p>Está entre o Yoink e o SimpleDrop? Veja a <a href="${comparacao}">comparação com o Dropover</a>, que fala dos três.</p>

<h2>Como ligar no SimpleDrop</h2>
<p>O histórico vem desligado. Você decide se quer.</p>
${passos([
    'Clique no ícone do SimpleDrop, na barra de menus.',
    'Em <b>Guardar o que eu copiar</b>, escolha <b>Só texto</b> ou <b>Tudo</b>.',
    'Para achar uma cópia, aperte <kbd>⌥</kbd> direito e <kbd>?</kbd>. A bandeja abre no meio da tela. Digite uma parte do texto.',
    'Aperte <kbd>↵</kbd> para copiar de novo. Depois é só colar.'
  ])}
${captura({ idioma, nome: 'busca', alt: 'A bandeja do SimpleDrop no meio da tela, com uma busca e os resultados', legenda: 'A busca do SimpleDrop olha nomes de arquivos e também dentro dos textos.' })}

<h2>E as senhas?</h2>
<p>Um histórico pode guardar coisas que você não queria guardar. No Spotlight, a própria Apple avisa que dados sensíveis podem aparecer. No SimpleDrop, o que o gerenciador de senhas marca como senha fica de fora. Uma senha copiada de um bloco de notas não tem essa marca, então entra como qualquer texto.</p>

<h2>Dúvidas</h2>
${perguntas([
    ['Dá para recuperar algo que copiei antes de ligar?', 'Não. Sem histórico ligado, o Mac guarda só a última cópia. Cada cópia nova apaga a anterior.'],
    ['O histórico do Spotlight guarda para sempre?', 'Não. O máximo é 7 dias. Para um texto que você usa sempre, prefira o app Notas.'],
    ['O ⌘4 não abriu nada. E agora?', 'Primeiro abra o Spotlight com <kbd>⌘</kbd> <kbd>Espaço</kbd>. O <kbd>⌘</kbd> <kbd>4</kbd> só funciona com ele aberto, no macOS 26 ou mais novo.']
  ])}
`,
  conferencia: 'Fontes, lidas em 1º de janeiro de 2027: <a href="https://support.apple.com/pt-br/guide/mac-help/mchl40d5b86b/mac">ajuda da Apple sobre o histórico no Spotlight</a>, <a href="https://www.macrumors.com/2025/11/04/more-spotlight-clipboard-settings-macos-26-1/">MacRumors, sobre o tempo de guarda</a>, <a href="https://maccy.app/">Maccy</a> e <a href="https://eternalstorms.at/yoink/mac/">Yoink</a>. Nomes dos menus conferidos no macOS 26.5.'
}
