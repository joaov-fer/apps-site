#!/bin/sh
set -e
raiz=$(cd "$(dirname "$0")" && pwd)
copia=$(mktemp -d)
trap 'rm -rf "$copia"' EXIT
git -C "$raiz" archive HEAD | tar -x -C "$copia"
rm -rf "$copia/servidor" "$copia/gerador"
rm -f "$copia/wrangler.jsonc" "$copia/.assetsignore" "$copia/publicar.sh" "$copia/numeros.mjs" "$copia/README.md" "$copia/CNAME" "$copia/.gitignore"
cd "$raiz"
npx wrangler deploy --assets "$copia" "$@"
