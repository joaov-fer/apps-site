const LIMITE_DE_COMPUTADORES = 3
const LIMITE_DE_TROCAS = 10
const ALFABETO = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const TAMANHO_DA_CHAVE = 20

const CRIAR_LICENCA = `
  INSERT OR IGNORE INTO licencas (chave, produto, pedido, sessao, pagamento, email, criada_em)
  VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`

const OCUPAR_COMPUTADOR = `
  INSERT INTO ativacoes (chave, dispositivo, criada_em)
  SELECT ?1, ?2, ?3
  WHERE (SELECT COUNT(*) FROM ativacoes WHERE chave = ?1 AND dispositivo <> ?2 AND removida_em IS NULL) < ?4
    AND (SELECT COUNT(*) FROM ativacoes WHERE chave = ?1 AND dispositivo <> ?2) < ?5
  ON CONFLICT (chave, dispositivo) DO UPDATE SET removida_em = NULL`

function agora() {
  return new Date().toISOString()
}

function sortearChave() {
  const sorteio = crypto.getRandomValues(new Uint8Array(TAMANHO_DA_CHAVE))
  const letras = [...sorteio].map((byte) => ALFABETO[byte % ALFABETO.length])
  const texto = letras.join('')
  const blocos = texto.match(/.{5}/g)
  return `SD-${blocos.join('-')}`
}

export function buscarPorSessao(banco, sessao) {
  return banco.prepare('SELECT * FROM licencas WHERE sessao = ?1').bind(sessao).first()
}

export function buscarPorPedido(banco, pedido) {
  return banco.prepare('SELECT * FROM licencas WHERE pedido = ?1').bind(pedido).first()
}

export function buscarPorChave(banco, chave) {
  return banco.prepare('SELECT * FROM licencas WHERE chave = ?1').bind(chave).first()
}

export async function emitirLicenca(banco, compra) {
  const chave = sortearChave()
  const valores = [chave, compra.produto, compra.pedido, compra.sessao, compra.pagamento, compra.email, agora()]
  await banco.prepare(CRIAR_LICENCA).bind(...valores).run()
  return buscarPorSessao(banco, compra.sessao)
}

export function revogarPorPagamento(banco, pagamento) {
  const comando = 'UPDATE licencas SET revogada_em = ?2 WHERE pagamento = ?1 AND revogada_em IS NULL'
  return banco.prepare(comando).bind(pagamento, agora()).run()
}

export async function ocuparComputador(banco, ativacao) {
  const valores = [ativacao.chave, ativacao.dispositivo, agora(), LIMITE_DE_COMPUTADORES, LIMITE_DE_TROCAS]
  const resultado = await banco.prepare(OCUPAR_COMPUTADOR).bind(...valores).run()
  return resultado.meta.changes > 0
}

export function liberarComputador(banco, ativacao) {
  const comando = 'UPDATE ativacoes SET removida_em = ?3 WHERE chave = ?1 AND dispositivo = ?2 AND removida_em IS NULL'
  return banco.prepare(comando).bind(ativacao.chave, ativacao.dispositivo, agora()).run()
}
