# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Code Explorer (`artifacts/code-explorer`)
- **Type**: React + Vite web app (frontend-only)
- **Preview path**: `/`
- **Description**: Educational programming language reference site
- **Pages**:
  - `/` — Homepage with language cards and feature highlights
  - `/languages/:lang` — Language-specific pages (python, javascript, java, cpp) with syntax-highlighted code examples
  - `/compare` — Cross-language comparison tool with search, category filters, and language toggles
  - `/search` — Full-text search across all operations
- **Key features**:
  - Custom syntax highlighter (CodeBlock.tsx)
  - Side-by-side language comparison
  - Framer Motion animations
  - Dark/light mode toggle
  - Copy-to-clipboard on code blocks
- **Data**: All hardcoded in `src/data/languages.ts`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/code-explorer run dev` — run the Code Explorer frontend

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
