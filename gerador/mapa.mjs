import { ENDERECO_DO_SITE } from './site.mjs'

function linhaDoMapa({ endereco, data, traducoes }) {
  const alternativas = traducoes.map(({ html, endereco: traducao }) => `    <xhtml:link rel="alternate" hreflang="${html}" href="${ENDERECO_DO_SITE}${traducao}"/>`)
  const linhas = ['  <url>', `    <loc>${ENDERECO_DO_SITE}${endereco}</loc>`, `    <lastmod>${data}</lastmod>`, ...alternativas, '  </url>']
  return linhas.join('\n')
}

export function montarMapa(paginas) {
  const linhas = paginas.map(linhaDoMapa)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${linhas.join('\n')}
</urlset>
`
}
