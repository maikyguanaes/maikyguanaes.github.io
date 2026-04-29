# vue-maiky-profile

Personal site (Vue 3 + Vite + TypeScript). Deploys to GitHub Pages via [`.github/workflows/deploy-gh-pages.yml`](.github/workflows/deploy-gh-pages.yml).

## Quick start

| Goal | Command |
|------|---------|
| See all Make targets | `make` or `make help` |
| Dev without local Node | `make docker-up` → [http://localhost:5173](http://localhost:5173) |
| Dev with local Node | `make install` then `make dev` |
| Production-like static site in Docker | `make docker-prod` → [http://localhost:8080](http://localhost:8080) |

After changing `package.json` or `package-lock.json` while using Docker, refresh dependencies in the named volume:

```sh
make docker-fresh-deps
```

## Makefile

Run `make help` for the full list. Common targets:

- **install** — `npm install`
- **dev** — Vite dev server
- **build** — type-check + production bundle
- **preview** — serve `dist/` (run `make build` first)
- **typecheck**, **lint**, **test-unit**, **test-e2e**
- **docker-up** / **docker-down** / **docker-prod** / **docker-shell** / **docker-fresh-deps**
- **clean** — remove `dist/`

## Docker

Uses [`Dockerfile`](Dockerfile) and [`docker-compose.yml`](docker-compose.yml): dev image runs Vite with a `node_modules` volume so your host stays free of installs; optional `web` service (profile `prod`) serves the built app with nginx.

## npm scripts (without Make)

```sh
npm install
npm run dev
npm run build
npm run preview
npm run type-check
npm run test:unit
npm run test:e2e
npm run lint
```

For Cypress in UI mode against dev server: `npm run test:e2e:dev`.

## IDE

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (disable Vetur). For `.vue` types, use the [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Config

[Vite configuration reference](https://vitejs.dev/config/) — project file: [`vite.config.ts`](vite.config.ts).
