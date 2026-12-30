# React Project Foundation Design

## Intent

Create a clean, reusable React + TypeScript starter for new frontend projects. It should provide a maintainable application shell, data/state/form integrations, accessible unstyled HTML primitives, and a clear atomic design structure without adding UI or styling dependencies.

## Goals

- Start from a current Vite React TypeScript application.
- Provide TanStack Query and Axios integration for server state and HTTP requests.
- Provide Zustand for small client/UI state.
- Provide TanStack Table primitives for headless tables.
- Provide React Hook Form + Zod integration for typed form validation.
- Provide client-side routing with React Router.
- Provide accessible, unstyled atomic form and table components based on native HTML semantics and MDN guidance.
- Keep layouts responsive-ready for narrow and wide screens, including horizontally usable tables on mobile.
- Provide maintainable unit/component and browser E2E testing configurations.
- Provide maintainable ESLint configuration for TypeScript and React code.
- Keep code readable, typed, and organized by responsibility.
- Include a small example composition that proves the pieces work together.

## Non-goals

- No visual design system, CSS framework, component library, or icons.
- No API-specific domain feature or authentication flow.
- No external styling dependency; CSS files may contain only structural responsive rules and empty/minimal visual extension points.

## Constraints

- Dependencies are limited to React, Vite/TypeScript tooling, TanStack Query, Axios, Zustand, TanStack Table, React Hook Form, and Zod, plus their required React/type packages.
- Routing uses React Router; testing uses Vitest + Testing Library for unit/component tests and Playwright for E2E tests.
- Linting uses ESLint flat config with TypeScript, React Hooks, and React Refresh rules.
- Components use native HTML elements and standard attributes such as `label`, `input`, `select`, `textarea`, `button`, `table`, `inputMode`, `min`, `max`, and `step`.
- Currency and percentage inputs remain string-based at the DOM boundary and expose explicit semantic props; parsing/validation belongs to form schemas or callers.
- Components must work without styles and must not rely on CSS for meaning or accessibility.
- Responsive behavior must be structural only: fluid layout containers, semantic route layouts, and horizontally scrollable tables when content exceeds the viewport.

## Approaches

### Vite + React + TypeScript (selected)

Use Vite for development/build tooling and a `src`-based TypeScript app. This is the smallest current setup, supports fast iteration, and keeps framework conventions visible.

### Create React App (not selected)

It would produce a familiar React app, but it adds older build conventions and more generated surface area without improving this foundation.

### Redux Toolkit (not selected)

Redux Toolkit is a strong choice for complex workflows, but this starter needs only small client state and already delegates server state to TanStack Query. Zustand keeps the initial API small and avoids introducing slices/actions boilerplate.

## Architecture

```text
src/
  app/                 providers and application composition
    router/             route definitions and route layout
  components/
    atoms/             native single-purpose controls
    molecules/         labeled/validated field compositions
    organisms/         larger reusable patterns such as data tables
  features/            example feature composition
  hooks/               shared hooks
  lib/
    api/               Axios client and query-client setup
    validation/        shared Zod helpers when needed
  stores/              Zustand stores
  types/               shared public types
  test/                test setup and shared test utilities
```

The provider layer creates one `QueryClient` and supplies it at the app root. The Axios client is a configured instance with a base URL from `VITE_API_BASE_URL`. Components are controlled/uncontrolled-friendly where native APIs support it, forward refs when form libraries need them, and expose explicit accessible labeling/error-message relationships.

## Initial component surface

- Atoms: `Button`, `Input`, `NumberInput`, `CurrencyInput`, `PercentageInput`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `FormError`, and `Table` primitives.
- Molecules: `FormField` and a form-aware field adapter using React Hook Form `Controller`/register-compatible props.
- Organisms: a typed `DataTable` built on TanStack Table and an example form/table composition.
- Shared utilities: class-name passthrough only if useful; no styling abstraction is required.

## Verification

- TypeScript compilation and Vite production build must pass.
- Unit/component tests run with Vitest and Testing Library.
- E2E smoke tests run with Playwright against the Vite preview server.
- Linting runs with ESLint across application and configuration TypeScript files.
- The example composition must demonstrate QueryClientProvider, Zustand state, a Zod-backed React Hook Form, and a typed TanStack Table without a backend requirement.

## Open builder decisions

- Use the latest compatible package versions available at setup time.
- Keep visual CSS files as intentionally empty/minimal reset-free extension points, except for responsive structural rules required for layout and table overflow.
- Use a local in-memory example dataset so the scaffold is demonstrable without a network API.
