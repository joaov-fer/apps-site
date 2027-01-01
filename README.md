# Site dos apps

Página principal com todos os apps e uma página de produto para cada um.

- `index.html`: página principal, com um bloco por app.
- `assets/`: estilos e scripts comuns (`site.css`, `reveal.js`), ícones dos apps.
- `simpledrop/`: página do SimpleDrop, com uma bandeja que funciona na própria página (`bolso.js` e `atalho.js`), os textos em `textos.js` e as imagens e vídeos em `media/`.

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

As imagens e os vídeos vêm do repositório do SimpleDrop:

```bash
npx electron marketing/capture.js site
npx electron marketing/capture.js film
```

As imagens saem em `marketing/output/site/` como PNG e aqui ficam em WebP (`share` em JPG). Os vídeos saem em `marketing/output/video/demo-<idioma>.mp4`; as capas `demo-<idioma>.jpg` são quadros deles. Os desenhos de `media/objetos/` são os mesmos de `marketing/studio/assets/objetos/`.

## Publicação

O site fica na Cloudflare (conta do dono), num Worker chamado `adomn` que só serve os arquivos estáticos, com HTTPS automático. O DNS do `adomn.pro` também é da Cloudflare desde 21/12/2026 (nameservers `miguel.ns.cloudflare.com` e `stella.ns.cloudflare.com`); os registros de e-mail do ImprovMX (MX e SPF) ficam lá.

Para publicar, depois de commitar:

```bash
./publicar.sh
```

O script exporta o último commit para uma pasta temporária e publica só ela (sem `.git`, `README.md`, `CNAME`, `wrangler.jsonc` nem o próprio script). Precisa do Node 22 e do login da Cloudflare (`npx wrangler login`). Endereço provisório: https://adomn.booksia-servidor.workers.dev

O GitHub Pages (arquivo `CNAME`) foi o endereço antigo e deixa de receber o tráfego quando o DNS passa para a Cloudflare.

## Visitas

`assets/contador.js` conta aberturas de página e cliques nos botões com `data-baixar` e `data-comprar`, sem cookies. O Worker soma tudo na tabela `visitas` do D1 (dia, ação, página, origem e país), sem guardar IP. Página nova precisa só da linha `<script src="/assets/contador.js" type="module"></script>`.

Para ver os números:

```bash
node numeros.mjs
```

Para saber qual divulgação trouxe a pessoa, use um link marcado, como `https://adomn.pro/simpledrop/?utm_source=reddit`. Sem marca, a origem é o site anterior ou `direto`.

A tabela foi criada uma vez só:

```bash
npx wrangler d1 execute adomn-licencas --remote --file servidor/esquema-visitas.sql
```

## Artigos

Os artigos existem em cinco idiomas, cada um com o seu endereço: `/simpledrop/artigos/` (português), `/en/simpledrop/articles/`, `/es/simpledrop/articulos/`, `/fr/simpledrop/articles/` e `/de/simpledrop/artikel/`.

O HTML deles e o `sitemap.xml` são gerados. Para mudar um texto ou um preço, editar `gerador/textos/<idioma>.mjs` e rodar:

```bash
node gerador/gerar.mjs
```

Depois, commitar os textos e as páginas geradas juntos. A pasta `gerador/` não vai para o ar.

- Os preços ficam em `precos`, no começo de cada arquivo de texto. Ao conferir os preços de novo, trocar também a data nos textos e em `gerador/site.mjs`.
- Artigo novo: criar o objeto nos cinco arquivos, com a mesma `chave`, e pôr na lista `artigos`.
- Imagem de compartilhamento: `simpledrop/media/artigos/<idioma>-<chave>.jpg`, em 1200×630.
- O visual está em `simpledrop/artigo.css`, por cima do `product.css`.

## Idiomas

`assets/i18n.js` abre cada página no idioma do navegador (pt, es; o resto em inglês) e põe o seletor PT · EN · ES no menu (`<div class="idiomas" data-idiomas></div>`). O HTML fica em português; cada página tem um `textos.js` com o inglês e o espanhol, indexado pelo texto em português. Páginas de suporte, privacidade e termos têm uma `<section lang="...">` por idioma e mostram só a do visitante.

## Venda do SimpleDrop

O mesmo Worker `adomn` atende `/api/simpledrop/*` (código em `servidor/`). O pagamento é no Stripe Checkout: R$ 49,90 para quem está no Brasil e US$ 9,99 no resto do mundo. As licenças ficam no banco D1 `adomn-licencas`, cada chave vale em até 3 computadores (10 no total, contando trocas), e reembolso total ou contestação cancela a chave.

A venda está no ar desde 01/01/2027, só para Mac. A configuração abaixo já foi feita, uma vez só:

```bash
npx wrangler d1 execute adomn-licencas --remote --file servidor/esquema.sql
npx wrangler r2 bucket create adomn-instaladores
npx wrangler secret put STRIPE_CHAVE
npx wrangler secret put STRIPE_SEGREDO_AVISO
npx wrangler secret put LICENCA_CHAVE_PRIVADA
```

- `STRIPE_CHAVE`: chave restrita da conta Stripe da ADOMN, só com escrita em Checkout Sessions.
- `STRIPE_SEGREDO_AVISO`: segredo do webhook `https://adomn.pro/api/simpledrop/aviso-stripe`, com os eventos `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded` e `charge.dispute.created`.
- `LICENCA_CHAVE_PRIVADA`: item "SimpleDrop chave das licencas" do Keychain do Mac do João. Não gerar outra: o app só aceita licenças assinadas por ela.

Os instaladores vão para o R2 como `simpledrop/SimpleDrop.dmg` e `simpledrop/SimpleDrop-Setup.exe`.
