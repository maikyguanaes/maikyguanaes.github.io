#!/bin/sh
set -e
cd /app
if [ ! -x node_modules/.bin/vite ]; then
  echo "docker-entrypoint: installing dependencies (npm ci)..."
  npm ci
fi
exec "$@"
