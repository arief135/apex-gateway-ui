# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development (TypeScript watch + Fastify hot-reload)
npm run dev

# Production
npm start

# Build TypeScript only
npm run build:ts

# Run tests with coverage
npm run test
```

There is no separate Vite dev server script in `package.json` — the UI (`ui/`) uses Vite but no `vite.config` exists yet; the frontend is currently served as static files through the Fastify backend.

## Architecture

This is a dual-stack TypeScript project: a **Fastify backend** and a **React/Vite frontend** living in the same repo.

### Backend (`src/`)

- Entry point: `src/app.ts` — creates a Fastify instance and uses `@fastify/autoload` to auto-discover and register everything under `src/plugins/` and `src/routes/`.
- Adding a new plugin: drop a file in `src/plugins/` and it's registered automatically.
- Adding a new route: drop a file in `src/routes/` and it's registered automatically.
- TypeScript compiles to `dist/` via `tsconfig.fastify.json` (extends `fastify-tsconfig`).

### Frontend (`ui/src/`)

- Entry: `ui/src/main.tsx` → `App.tsx` → `dashboard.tsx`
- `dashboard.tsx` is the root component; it owns **all shared state** (routes, logs, traffic, selected items, live-mode toggle) and passes it down via props.
- Feature code lives under `ui/src/dashboard/`:
  - `sections/` — page-level views (`OverviewSection`, `RoutesSection`, `LogsSection`, `StackSection`), each rendered based on the active `TabId`.
  - `components/` — reusable pieces: `layout/` (Sidebar, TopBar), `common/` (Badge, StatCard), `routes/` (RouteRow, NewRouteModal), `logs/` (LogRow).
  - `data/mockData.ts` — mock data generators (all data is currently client-side; no real API calls).
  - `data/colors.ts` — shared color constants.
  - `types.ts` — all shared TypeScript types (`RouteItem`, `LogEntry`, `TrafficPoint`, etc.).
- Styling is **inline styles only** — no CSS framework or CSS modules.
- Charts use **Recharts**; fonts (IBM Plex Sans/Mono) are injected dynamically at runtime.
- TypeScript for the UI is configured in `tsconfig.vite.json` (`noEmit: true`, `jsx: react-jsx`).

### Testing

Tests live under `test/` and use Node's built-in `node:test` runner with `ts-node` for TypeScript execution and `c8` for coverage. `test/helper.ts` provides `build()` — a helper that spins up the full Fastify app for each test and tears it down after.
