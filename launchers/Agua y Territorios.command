#!/bin/bash
export PATH="/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:$PATH"
BASE="/Users/danielsantander/Documents/Agrotech"

if ! lsof -i :7782 -sTCP:LISTEN >/dev/null 2>&1; then
  cd "$BASE/agua-y-territorios" && nohup node server.cjs >/tmp/agua_y_territorios_7782.log 2>&1 &
  for _ in $(seq 1 20); do
    if lsof -i :7782 -sTCP:LISTEN >/dev/null 2>&1; then
      break
    fi
    sleep 0.15
  done
fi

URL="http://127.0.0.1:7782/"
if [ -d "/Applications/Google Chrome.app" ]; then
  open -a "Google Chrome" "$URL"
elif [ -d "/Applications/Brave Browser.app" ]; then
  open -a "Brave Browser" "$URL"
elif [ -d "/Applications/Microsoft Edge.app" ]; then
  open -a "Microsoft Edge" "$URL"
else
  open "$URL"
fi
