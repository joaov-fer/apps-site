const codificador = new TextEncoder()

function emBase64Url(bytes) {
  const binario = String.fromCharCode(...bytes)
  const base64 = btoa(binario)
  return base64.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

export async function assinarComprovante(chavePrivada, dados) {
  const binario = atob(chavePrivada)
  const bytesDaChave = Uint8Array.from(binario, (letra) => letra.charCodeAt(0))
  const chave = await crypto.subtle.importKey('pkcs8', bytesDaChave, { name: 'Ed25519' }, false, ['sign'])
  const texto = JSON.stringify(dados)
  const conteudo = codificador.encode(texto)
  const assinatura = await crypto.subtle.sign('Ed25519', chave, conteudo)
  const bytesDaAssinatura = new Uint8Array(assinatura)
  return `${emBase64Url(conteudo)}.${emBase64Url(bytesDaAssinatura)}`
}
