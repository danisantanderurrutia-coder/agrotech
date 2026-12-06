#!/bin/bash
DIR="$(cd "$(dirname "$0")" && pwd)"
cp -R "$DIR/Agrotech Products.app" "$HOME/Desktop/"
cp -R "$DIR/5E Quinto Elemento.app" "$HOME/Desktop/"
cp -R "$DIR/xGemeloDigital.app" "$HOME/Desktop/"
touch "$HOME/Desktop/Agrotech Products.app" "$HOME/Desktop/5E Quinto Elemento.app" "$HOME/Desktop/xGemeloDigital.app"
echo "✅ 'Agrotech Products.app', '5E Quinto Elemento.app' y 'xGemeloDigital.app' instalados en el Escritorio (sin tocar tu ícono anterior)."
