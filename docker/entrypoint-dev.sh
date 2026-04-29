#!/bin/sh
set -e
cd /app

# Reinstall when lockfile changes (named volume keeps old node_modules otherwise).
LOCK_HASH=$(sha256sum package-lock.json | awk '{print $1}')
STAMP=node_modules/.docker-install-lock.sha256

need_ci=0
if [ ! -x node_modules/.bin/vite ]; then
  need_ci=1
elif [ ! -f "$STAMP" ] || [ "$(cat "$STAMP" 2>/dev/null)" != "$LOCK_HASH" ]; then
  need_ci=1
fi

if [ "$need_ci" -eq 1 ]; then
  echo "docker-entrypoint: npm ci (first run or package-lock.json changed)..."
  # node_modules is a volume mount: cannot rm the dir itself (Resource busy); clear children only.
  if [ -d node_modules ]; then
    find node_modules -mindepth 1 -maxdepth 1 -exec rm -rf {} + 2>/dev/null || true
  fi
  npm ci
  mkdir -p node_modules
  printf '%s\n' "$LOCK_HASH" >"$STAMP"
fi

exec "$@"
