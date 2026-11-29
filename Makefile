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

.PHONY: clean
clean:
	rm -rf dist/*

.PHONY: clobber
clobber: clean
	rm -rf node_modules

.PHONY: watch
watch:
	pnpm tsc --watch --noEmit