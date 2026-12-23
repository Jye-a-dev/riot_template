# AGENTS.md — Riot.js v10 Repository Guidelines

## Stack & Syntax Rules (Riot.js v10)

- Use modern `.riot` Single-File Components (SFC) with ES modules (`export default { ... }` or functional factory API).
- Use ONLY the 3 Riot v10 template directives: `if`, `each`, and `is`.
- Keep styles scoped inside `<style>` in each `.riot` component or use Tailwind CSS v4 utilities (`@import "tailwindcss";` in `src/styles/global.css`).
- **STRICTLY FORBIDDEN** (Riot v3 legacy): `opts`, `this.on('mount')`, `yield`, `mixins`, `riot.tag()`, and CommonJS (`require` / `module.exports`).

## TypeScript, Validation & Styling

- Keep TypeScript `strict: true` clean (`npm run type-check` must pass with 0 errors). Use `@/*` path aliases (`./src/*`).
- Put business logic, Zod v4 schemas, and typed API calls in `.ts` modules; import them into `.riot` `<script>` blocks.
- Validate all environment variables fail-fast via Zod in `src/config/env.ts` and validate external inputs with Zod schemas.
- Merge conditional Tailwind classes with `cn()` from `src/utils/cn.ts` and render icons via `lucide-static` (`ui-icon`).

## Architecture (Thin App + Feature-Based Hybrid)

- `src/app.riot` & `src/main.ts`: thin root shell and mount entrypoint only.
- `src/components/ui/`: reusable, domain-agnostic UI primitives (`ui-button`, `ui-badge`, `ui-icon`).
- `src/features/<feature>/`: self-contained modules split into `api/`, `components/`, `schemas/`, `services/`, `types/`.
- `src/lib/`, `src/config/`, `src/types/`, `src/utils/`: shared HTTP client, env validation, global API types, utilities.

## Quality Gates & Git Workflow

- Before committing or opening a PR, ensure all checks pass:
  - `npm run type-check`
  - `npm run lint`
  - `npm run format` (or `npx prettier --check .`)
  - `npm run build`
- Follow **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `ci:`), enforced by Commitlint + Husky.
- Never hardcode `--port` flags in `package.json`; `vite.config.ts` reads `PORT` from `.env` (default `5000`).
