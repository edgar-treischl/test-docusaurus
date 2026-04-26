.PHONY: help install dev start build serve clean clear lint audit test

# Default target
help:
	@echo "Aurora Platform - Makefile Commands"
	@echo ""
	@echo "Setup:"
	@echo "  make install    - Install dependencies with yarn"
	@echo "  make clean      - Remove node_modules and build artifacts"
	@echo ""
	@echo "Development:"
	@echo "  make dev        - Start development server (alias for start)"
	@echo "  make start      - Start development server with hot reload"
	@echo ""
	@echo "Production:"
	@echo "  make build      - Build static site for production"
	@echo "  make serve      - Serve production build locally"
	@echo ""
	@echo "Maintenance:"
	@echo "  make clear      - Clear Docusaurus cache"
	@echo "  make audit      - Run yarn security audit"
	@echo "  make lint       - Run linter (if configured)"
	@echo "  make test       - Run tests (if configured)"
	@echo ""
	@echo "Quick commands:"
	@echo "  make            - Show this help message"

# Install dependencies
install:
	yarn install

# Start development server
dev start:
	yarn start

# Build for production
build:
	yarn build

# Serve production build locally
serve:
	yarn serve

# Clear Docusaurus cache
clear:
	yarn clear

# Clean all generated files and dependencies
clean:
	rm -rf node_modules yarn.lock build .docusaurus

# Run yarn audit
audit:
	yarn audit

# Lint (placeholder - add your linter here)
lint:
	@echo "No linter configured yet. Add ESLint or another linter to package.json"

# Test (placeholder - add your test runner here)
test:
	@echo "No tests configured yet. Add Jest or another test runner to package.json"

# Reinstall (clean + install)
reinstall: clean install
	@echo "Dependencies reinstalled successfully"
