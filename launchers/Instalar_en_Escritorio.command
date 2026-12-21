#!/bin/bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"

for APP in "Agrotech Products.app" "5E Quinto Elemento.app" "xGemeloDigital.app"; do
  rm -rf "$HOME/Desktop/$APP"
  cp -R "$DIR/$APP" "$HOME/Desktop/$APP"
  xattr -cr "$HOME/Desktop/$APP" 2>/dev/null || true
  chmod +x "$HOME/Desktop/$APP/Contents/MacOS/launch" 2>/dev/null || true
  touch "$HOME/Desktop/$APP"
done

echo "✅ 'Agrotech Products.app', '5E Quinto Elemento.app' y 'xGemeloDigital.app' actualizados en el Escritorio."
