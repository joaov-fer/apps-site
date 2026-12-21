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

O site está no GitHub Pages, no domínio https://adomn.pro (arquivo `CNAME`). O DNS fica na Hostinger: quatro registros A para os IPs do GitHub Pages e `www` como CNAME para `joaov-fer.github.io`. Cada push na `main` publica.
