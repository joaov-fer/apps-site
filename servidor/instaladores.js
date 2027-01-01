const ARQUIVOS = {
  mac: { caminho: 'simpledrop/SimpleDrop.dmg', nome: 'SimpleDrop.dmg' },
  windows: { caminho: 'simpledrop/SimpleDrop-Setup.exe', nome: 'SimpleDrop-Setup.exe' }
}

export async function baixarInstalador(requisicao, ambiente) {
  const sistema = new URL(requisicao.url).searchParams.get('sistema')
  const arquivo = ARQUIVOS[sistema]
  const instalador = arquivo ? await ambiente.INSTALADORES.get(arquivo.caminho) : null
  if (!instalador) return Response.json({ erro: 'instalador-indisponivel' }, { status: 404 })
  const cabecalhos = {
    'Content-Type': 'application/octet-stream',
    'Content-Length': String(instalador.size),
    'Content-Disposition': `attachment; filename="${arquivo.nome}"`
  }
  return new Response(instalador.body, { headers: cabecalhos })
}
