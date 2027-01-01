const ESPERA_ENTRE_CONSULTAS_MS = 4000

const campoDaChave = document.getElementById('chave')
const avisoDeCopia = document.getElementById('copiada')

function mostrarEstado(estado) {
  for (const bloco of document.querySelectorAll('[data-estado]')) bloco.hidden = bloco.dataset.estado !== estado
}

async function consultarCompra() {
  const resposta = await fetch(`/api/simpledrop/compra${location.search}`).catch(() => null)
  const compra = resposta?.ok ? await resposta.json() : { estado: 'falha' }
  campoDaChave.textContent = compra.chave ?? ''
  mostrarEstado(compra.estado)
  if (compra.estado === 'pendente') setTimeout(consultarCompra, ESPERA_ENTRE_CONSULTAS_MS)
}

async function copiarChave() {
  await navigator.clipboard.writeText(campoDaChave.textContent)
  avisoDeCopia.hidden = false
}

document.getElementById('copiar').addEventListener('click', copiarChave)
consultarCompra()
