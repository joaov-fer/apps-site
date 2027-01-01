const CHAVE_DO_IDIOMA_ESCOLHIDO = 'adomn-idioma'

function enviarParaCompra() {
  const idiomaDaPagina = document.documentElement.lang.slice(0, 2)
  const formulario = document.createElement('form')
  const idioma = document.createElement('input')
  formulario.method = 'post'
  formulario.action = '/api/simpledrop/comprar'
  idioma.name = 'idioma'
  idioma.value = idiomaDaPagina
  formulario.append(idioma)
  document.body.append(formulario)
  localStorage.setItem(CHAVE_DO_IDIOMA_ESCOLHIDO, idiomaDaPagina)
  formulario.submit()
}

function baixarTeste() {
  location.href = '/api/simpledrop/baixar?sistema=mac'
}

for (const botao of document.querySelectorAll('[data-comprar]')) botao.addEventListener('click', enviarParaCompra)
for (const botao of document.querySelectorAll('[data-baixar]')) botao.addEventListener('click', baixarTeste)
