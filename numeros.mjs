import { execFileSync } from 'node:child_process'

const PERIODOS = [
  { nome: 'hoje', dias: 1 },
  { nome: '7 dias', dias: 7 },
  { nome: '30 dias', dias: 30 }
]
const LINHAS_DO_RESUMO = [
  { nome: 'Visitas', acoes: ['entrar'] },
  { nome: 'Páginas abertas', acoes: ['entrar', 'ver'] },
  { nome: 'Cliques em testar', acoes: ['baixar'] },
  { nome: 'Cliques em comprar', acoes: ['comprar'] },
  { nome: 'Vendas', acoes: ['venda'] }
]
const SITES_CONHECIDOS = [
  { nome: 'Google', formato: /^google($|\.)/ },
  { nome: 'Reddit', formato: /(^|\.)reddit/ },
  { nome: 'Threads', formato: /(^|\.)threads/ },
  { nome: 'X', formato: /^(x$|t\.co|x\.com|twitter)/ },
  { nome: 'Instagram', formato: /(^|\.)instagram/ },
  { nome: 'YouTube', formato: /(^|\.)youtube|^youtu\.be/ }
]
const VISITAS = { nome: 'visitas', acoes: ['entrar'] }
const ABERTURAS = { nome: 'aberturas', acoes: ['entrar', 'ver'] }
const LARGURA_DO_NOME = 34
const LARGURA_DO_NUMERO = 10
const MAXIMO_POR_LISTA = 12
const UM_DIA = 24 * 60 * 60 * 1000
const DIA_NO_BRASIL = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' })

const BUSCAR_NUMEROS = `
  SELECT dia, acao, pagina, origem, pais, quantidade
  FROM visitas
  WHERE dia >= date('now', '-3 hours', '-29 days')
  UNION ALL
  SELECT date(criada_em, '-3 hours'), 'venda', '', '', '', COUNT(*)
  FROM licencas
  WHERE revogada_em IS NULL AND date(criada_em, '-3 hours') >= date('now', '-3 hours', '-29 days')
  GROUP BY 1`

function buscarRegistros() {
  const opcoes = process.argv.slice(2)
  const lugar = opcoes.length > 0 ? opcoes : ['--remote']
  const argumentos = ['wrangler', 'd1', 'execute', 'adomn-licencas', ...lugar, '--json', '--command', BUSCAR_NUMEROS]
  const saida = execFileSync('npx', argumentos, { encoding: 'utf8', cwd: import.meta.dirname })
  const [resposta] = JSON.parse(saida)
  return resposta.results
}

function primeiroDia(dias) {
  const recuo = (dias - 1) * UM_DIA
  const inicio = new Date(Date.now() - recuo)
  return DIA_NO_BRASIL.format(inicio)
}

function somar(registros) {
  return registros.reduce((total, registro) => total + registro.quantidade, 0)
}

function escreverLinha(nome, numeros) {
  const colunas = numeros.map((numero) => String(numero).padStart(LARGURA_DO_NUMERO))
  const titulo = nome.slice(0, LARGURA_DO_NOME - 1).padEnd(LARGURA_DO_NOME)
  console.log(titulo + colunas.join(''))
}

function escreverResumo(registros) {
  const nomes = PERIODOS.map((periodo) => periodo.nome)
  escreverLinha('SIMPLEDROP NO SITE', nomes)
  for (const linha of LINHAS_DO_RESUMO) {
    const daLinha = registros.filter((registro) => linha.acoes.includes(registro.acao))
    const totais = PERIODOS.map((periodo) => {
      const inicio = primeiroDia(periodo.dias)
      const doPeriodo = daLinha.filter((registro) => registro.dia >= inicio)
      return somar(doPeriodo)
    })
    escreverLinha(linha.nome, totais)
  }
}

function nomeDaOrigem(origem) {
  if (origem.startsWith('/')) return `já no site: ${origem}`
  const conhecido = SITES_CONHECIDOS.find((site) => site.formato.test(origem))
  return conhecido?.nome ?? origem
}

function escreverLista({ titulo, registros, nomear, primeiraColuna }) {
  const grupos = Map.groupBy(registros, nomear)
  const linhas = [...grupos].map(([nome, doGrupo]) => {
    const visitas = doGrupo.filter((registro) => primeiraColuna.acoes.includes(registro.acao))
    const testes = doGrupo.filter((registro) => registro.acao === 'baixar')
    const compras = doGrupo.filter((registro) => registro.acao === 'comprar')
    return { nome, numeros: [somar(visitas), somar(testes), somar(compras)] }
  })
  const ordenadas = linhas.sort((a, b) => b.numeros[0] - a.numeros[0])
  console.log('')
  escreverLinha(titulo, [primeiraColuna.nome, 'testar', 'comprar'])
  for (const linha of ordenadas.slice(0, MAXIMO_POR_LISTA)) escreverLinha(linha.nome, linha.numeros)
}

const registros = buscarRegistros()
const visitas = registros.filter((registro) => registro.acao !== 'venda')
escreverResumo(registros)
escreverLista({
  titulo: 'DE ONDE VIERAM (30 dias)',
  registros: visitas,
  nomear: (registro) => nomeDaOrigem(registro.origem),
  primeiraColuna: VISITAS
})
escreverLista({
  titulo: 'PÁGINAS (30 dias)',
  registros: visitas,
  nomear: (registro) => registro.pagina,
  primeiraColuna: ABERTURAS
})
escreverLista({
  titulo: 'PAÍSES (30 dias)',
  registros: visitas,
  nomear: (registro) => registro.pais,
  primeiraColuna: VISITAS
})
