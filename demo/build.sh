#!/usr/bin/env bash
# Gera public/demo a partir do código do site: bash demo/build.sh /caminho/mirian-silva-nail-design/frontend
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
app="$(cd "$1" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
tar -C "$app" --exclude=node_modules --exclude=dist --exclude='.env*' -cf - . | tar -C "$work" -xf -
ln -s "$app/node_modules" "$work/node_modules"
cd "$work"

# Troca um trecho e para se ele não existir mais no site.
patch() { grep -qF -- "$2" "$1" || { echo "Trecho não encontrado em $1: $2" >&2; exit 1; }; FROM="$2" TO="$3" perl -pi -e 's/\Q$ENV{FROM}\E/$ENV{TO}/g' "$1"; }
admin='(window as unknown as {__demoAdmin?: boolean}).__demoAdmin'
patch src/App.tsx 'normalizedPath === "/admin"' "$admin"
patch src/preloadScreen.ts 'window.location.pathname.replace(/\/+$/, "") === "/admin"' "$admin === true"
patch src/bootstrap.tsx "window.location.pathname.replace(/\\/+\$/, '') === '/admin'" "$admin"
patch src/shared/platform.ts '!window.location.pathname.toLowerCase().startsWith("/admin")' "!$admin"
perl -pi -e 's/(MIRIAN_ADMIN_EMAIL = )"[^"]*"/$1"adm\@exemplo.com"/' src/shared/domain.ts
grep -q 'MIRIAN_ADMIN_EMAIL = "adm@exemplo.com"' src/shared/domain.ts
grep -rlE '"/(logo-mirian)' src | xargs perl -pi -e 's#"/(logo-mirian)#"/demo/$1#g'

VITE_SUPABASE_URL=https://demo.invalid VITE_SUPABASE_PUBLISHABLE_KEY=demo \
VITE_WEB_PUSH_VAPID_PUBLIC_KEY="$(node -e 'const c=require("crypto").createECDH("prime256v1");c.generateKeys();console.log(c.getPublicKey().toString("base64url"))')" \
  npx vite build --base=/demo/ --outDir "$work/out" >/dev/null

rm -f out/push-sw.js out/sitemap.xml out/manifest.webmanifest
cp "$here/demo.js" "$here/demo.css" out/
perl -0pi -e 's#<link[^>]*rel="(manifest|canonical)"[^>]*>##gs; s#<head>#<head>\n<meta name="robots" content="noindex">\n<link rel="stylesheet" href="/demo/demo.css">\n<script src="/demo/demo.js"></script>#' out/index.html
rm -rf "$here/../public/demo"
cp -r out "$here/../public/demo"
echo "Demonstração gerada em public/demo"
