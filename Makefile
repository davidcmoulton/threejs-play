node_modules:
	pnpm install

.PHONY: dev
dev: node_modules
	pnpm run dev

.PHONY: build
build: node_modules
	pnpm run build

.PHONY: preview
preview: node_modules
	pnpm run preview

.PHONY: lint
lint: node_modules
	pnpm run lint

.PHONY: lint-fix
lint-fix: node_modules
	pnpm run lint:fix

.PHONY: format
format: node_modules
	pnpm run format

.PHONY: format-check
format-check: node_modules
	pnpm run format:check

.PHONY: check
check:
	$(MAKE) format
	$(MAKE) lint

.PHONY: clean
clean:
	rm -rf dist/*

.PHONY: clobber
clobber: clean
	rm -rf node_modules

.PHONY: watch
watch:
	pnpm tsc --watch --noEmit
