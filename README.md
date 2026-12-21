# Site dos apps

Página principal com todos os apps e uma página de produto para cada um.

- `index.html`: página principal, com um bloco por app.
- `assets/`: estilos e scripts comuns (`site.css`, `reveal.js`), ícones dos apps.
- `simpledrop/`: página do SimpleDrop, com a demonstração interativa (`demo.js`) e as imagens em `media/`.

## Novo app

1. Criar a pasta `nome-do-app/` com `index.html`, um CSS próprio e `media/`.
2. Usar `../assets/site.css` e `../assets/reveal.js`.
3. Adicionar o bloco do app em `index.html` da raiz.

## Ver localmente

```bash
python3 -m http.server 8765 --directory .
```

Abrir http://localhost:8765.

## Imagens do SimpleDrop

As capturas da bandeja vêm do repositório do SimpleDrop:

```bash
npx electron marketing/capture.js site
```

Saem em `marketing/output/site/` como PNG; aqui ficam convertidas para WebP.

## Publicação

O site fica na Cloudflare (conta do dono), num Worker chamado `adomn` que só serve os arquivos estáticos, com HTTPS automático. O DNS do `adomn.pro` também é da Cloudflare desde 21/12/2026 (nameservers `miguel.ns.cloudflare.com` e `stella.ns.cloudflare.com`); os registros de e-mail do ImprovMX (MX e SPF) ficam lá.

Para publicar, depois de commitar:

```bash
./publicar.sh
```

O script exporta o último commit para uma pasta temporária e publica só ela (sem `.git`, `README.md`, `CNAME`, `wrangler.jsonc` nem o próprio script). Precisa do Node 22 e do login da Cloudflare (`npx wrangler login`). Endereço provisório: https://adomn.booksia-servidor.workers.dev

O GitHub Pages (arquivo `CNAME`) foi o endereço antigo e deixa de receber o tráfego quando o DNS passa para a Cloudflare.

## Idiomas

`assets/i18n.js` abre cada página no idioma do navegador (pt, es; o resto em inglês) e põe o seletor PT · EN · ES no menu (`<div class="idiomas" data-idiomas></div>`). O HTML fica em português; cada página tem um `textos.js` com o inglês e o espanhol, indexado pelo texto em português. Páginas de suporte, privacidade e termos têm uma `<section lang="...">` por idioma e mostram só a do visitante.
