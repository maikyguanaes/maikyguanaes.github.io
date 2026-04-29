.DEFAULT_GOAL := help

.PHONY: help install dev build preview typecheck lint test-unit test-e2e docker-up docker-down docker-prod docker-shell docker-fresh-deps clean

help: ## Show available targets
	@printf '\nUsage: make <target>\n\n'
	@grep -hE '^[a-zA-Z0-9_.-]+:.*?##' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?##"}; {printf "  %-22s %s\n", $$1, $$2}'
	@printf '\n'

install: ## Install dependencies (npm install)
	npm install

dev: ## Start Vite dev server (local Node)
	npm run dev

build: ## Production build (type-check + vite build)
	npm run build

preview: ## Serve production build locally (run after build)
	npm run preview

typecheck: ## Run vue-tsc type check
	npm run type-check

lint: ## Run ESLint
	npm run lint

test-unit: ## Run Vitest unit tests
	npm run test:unit -- --run

test-e2e: ## Run Cypress e2e (expects preview on :4173; use npm script for full flow)
	npm run test:e2e

docker-up: ## Dev server in Docker (Vite on http://localhost:5173)
	docker compose up --build

docker-down: ## Stop Docker Compose services
	docker compose down

docker-prod: ## Nginx serving built site (http://localhost:8080)
	docker compose --profile prod up --build

docker-shell: ## Shell in dev container (deps installed in volume)
	docker compose run --rm dev sh

docker-fresh-deps: ## Reinstall node_modules inside Compose volume (after lockfile change)
	docker compose run --rm dev sh -c "find node_modules -mindepth 1 -maxdepth 1 -exec rm -rf {} + 2>/dev/null; npm ci"

clean: ## Remove Vite output directory
	rm -rf dist
