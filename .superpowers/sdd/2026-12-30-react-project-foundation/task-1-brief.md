# Task 1 Brief — Scaffold the Vite TypeScript application

Read this brief first — it is the task requirements, with the exact values to use verbatim.

## Context

This is the foundation task for an empty React project. Create the Vite + React + TypeScript scaffold and all base tooling configuration required by later tasks.

## Required files

- package.json
- tsconfig.json
- tsconfig.app.json
- tsconfig.node.json
- vite.config.ts
- index.html
- src/main.tsx
- src/vite-env.d.ts
- .gitignore
- .env.example
- eslint.config.js
- vitest.config.ts
- playwright.config.ts
- src/test/setup.ts
- src/test/testUtils.tsx
- tests/e2e/smoke.spec.ts

## Required dependencies and scripts

Runtime dependencies: react, react-dom, react-router-dom, @tanstack/react-query, axios, zustand, @tanstack/react-table, react-hook-form, zod.

Development dependencies: vite, typescript, @vitejs/plugin-react, @types/node, @types/react, @types/react-dom, vitest, jsdom, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event, @playwright/test, eslint, typescript-eslint, eslint-plugin-react-hooks, eslint-plugin-react-refresh.

`@types/node` is required by the configured toolchain files, which import Node built-ins (`node:url`, `node:path`) and read `process.env`.

Scripts: dev, build, preview, lint, test, test:watch, test:e2e, test:e2e:ui.

Do not add styling frameworks, UI libraries, icon libraries, or routers/testing packages beyond the list above.

## Configuration requirements

- TypeScript must use strict checking, JSX for the Vite React transform, rootDir src for the app config, outDir dist where applicable, and bundler module resolution.
- Vite must use the React plugin and expose a standard build.
- ESLint must use flat config and cover TypeScript/TSX, with TypeScript, React Hooks, and React Refresh rules.
- Vitest must use jsdom, a shared setup file, and Testing Library matchers.
- Playwright must start Vite preview through webServer and use a maintainable default browser project.
- The E2E smoke test must open the root route and assert the app shell is visible without a backend dependency. It may initially fail until later tasks create the app shell; keep the test source in place.
- The app entrypoint may render a semantic placeholder for now.

## Constraints

- No application styling.
- Keep configuration readable and minimal.
- Use standard npm package configuration and avoid adding unrelated scripts.

## Verification

Run npm install, then npm run build and npm run lint. If the E2E test cannot pass before later application tasks, report that expected dependency explicitly; still ensure Playwright configuration is valid.

## Deliverable

Implement the task directly in the current workspace. Commit the task changes on branch react-project-foundation. Write a report to .superpowers/sdd/2026-12-30-react-project-foundation/task-1-report.md containing status DONE or a blocking status, commit hash, files changed, commands run, results, and concerns. Do not dispatch other subagents.
