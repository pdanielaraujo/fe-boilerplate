# React Project Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Build an unstyled, responsive-ready Vite React TypeScript starter with routing, the requested data/state/table/form integrations, atomic component foundations, linting, and maintainable unit/component plus E2E test configuration.

**Architecture:** Use a small app composition layer for providers, lib for infrastructure, stores for client state, and atomic components under components. A local example feature composes the primitives without requiring a backend.

**Tech Stack:** Vite, React, TypeScript, React Router, TanStack Query, Axios, Zustand, TanStack Table, React Hook Form, Zod, Vitest, Testing Library, Playwright, and ESLint.

**Spec:** docs/superpowers/specs/2026-12-30-react-project-foundation-design.md

## Global Constraints

- Dependencies are limited to React, Vite/TypeScript tooling, TanStack Query, Axios, Zustand, TanStack Table, React Hook Form, and Zod, plus required React, Node, and tooling type packages.
- Routing uses React Router; testing uses Vitest + jsdom + Testing Library for unit/component tests and Playwright for E2E tests.
- Linting uses ESLint flat config with TypeScript, React Hooks, and React Refresh rules.
- Components use native HTML elements and standard attributes such as label, input, select, textarea, button, table, inputMode, min, max, and step.
- Currency and percentage inputs remain string-based at the DOM boundary and expose explicit semantic props; parsing/validation belongs to form schemas or callers.
- Components must work without styles and must not rely on CSS for meaning or accessibility.
- Responsive behavior is structural only: fluid layout containers, semantic route layouts, and horizontally scrollable tables when content exceeds the viewport.
- Do not add a CSS framework, icon library, or component library.

## Review Focus

- Numeric controls preserve valid DOM semantics for currency and percentage values; verify inputMode, type, min, max, and step on rendered controls in the example composition.
- Invalid form values produce an associated accessible error message; verify the field aria-describedby points to the rendered error.
- Labels remain programmatically associated when fields are composed; verify generated or supplied id/htmlFor behavior.
- Table headers and cells remain semantic and typed with empty data; verify the example table renders a valid header/body structure.
- Provider composition creates one query client and does not require a network request; verify the production build and local example startup.

---

### Task 1: Scaffold the Vite TypeScript application

**Files:**
- Create: package.json
- Create: tsconfig.json
- Create: tsconfig.app.json
- Create: tsconfig.node.json
- Create: vite.config.ts
- Create: index.html
- Create: src/main.tsx
- Create: src/vite-env.d.ts
- Create: .gitignore
- Create: .env.example
- Create: eslint.config.js
- Create: vitest.config.ts
- Create: playwright.config.ts
- Create: src/test/setup.ts
- Create: src/test/testUtils.tsx
- Create: tests/e2e/smoke.spec.ts

**Interfaces:**
- Produces npm scripts dev, build, preview, lint, test, test:watch, test:e2e, and test:e2e:ui, a src entrypoint, and a VITE_API_BASE_URL environment convention.

- [ ] Step 1: Create the package manifest and install only the approved dependencies

Use the latest compatible versions of React, React DOM, React Router, TanStack Query, Axios, Zustand, TanStack Table, React Hook Form, Zod, Vitest, jsdom, Testing Library, Playwright, ESLint, typescript-eslint, eslint-plugin-react-hooks, and eslint-plugin-react-refresh; add Vite, TypeScript, @types/node, and the required React/Vite type packages as development tooling.

- [ ] Step 2: Configure TypeScript for a Vite React app

Set rootDir to src, use bundler module resolution, enable strict checking, and keep JSX configured for the Vite React transform.

- [ ] Step 3: Add the minimal Vite entrypoint and environment declaration

Mount the React app from src/main.tsx into the #root element and document VITE_API_BASE_URL in .env.example without committing a real endpoint.

- [ ] Step 4: Run the initial build

Run: npm run build

Expected: TypeScript and Vite complete successfully.

- [ ] Step 5: Configure Vitest and Playwright

Configure Vitest for jsdom with a shared setup file, Testing Library matchers, and path aliases matching the app. Configure Playwright to start Vite preview through webServer and collect useful failure artifacts.

- [ ] Step 6: Add the minimal E2E smoke test

Create tests/e2e/smoke.spec.ts that opens the root route and asserts the app shell is visible. Keep it independent of a backend.

### Task 2: Add application infrastructure and client state

**Files:**
- Create: src/app/App.tsx
- Create: src/app/providers/AppProviders.tsx
- Create: src/app/router/AppRouter.tsx
- Create: src/app/router/routes.tsx
- Create: src/app/layouts/RootLayout.tsx
- Create: src/lib/api/httpClient.ts
- Create: src/lib/query/queryClient.ts
- Create: src/stores/useAppStore.ts
- Create: src/types/environment.d.ts
- Modify: src/main.tsx

**Interfaces:**
- httpClient: AxiosInstance configured with import.meta.env.VITE_API_BASE_URL and JSON headers.
- queryClient: QueryClient with explicit default query options.
- useAppStore: Zustand hook exposing isSidebarOpen: boolean, toggleSidebar(): void, and setSidebarOpen(isOpen: boolean): void.
- AppProviders({ children }: PropsWithChildren): JSX.Element supplies one QueryClientProvider.
- AppRouter(): JSX.Element supplies the browser router and routes for the root/example and not-found pages.

- [ ] Step 1: Add typed environment declarations and write the infrastructure contract check

Create the ImportMetaEnv declaration and a compile-time usage in the provider/client modules that requires the declared VITE_API_BASE_URL shape.

- [ ] Step 2: Implement the Axios client and QueryClient factory

Create one reusable Axios instance and one exported QueryClient with retry behavior suitable for a starter app and no default network dependency in the example feature.

- [ ] Step 3: Implement the Zustand app store

Expose only the sidebar state and actions in the interface above; keep it independent from server state.

- [ ] Step 4: Implement AppProviders and wire App through main.tsx

Render the app through AppProviders and leave the initial App content as a semantic placeholder for the example feature task.

- [ ] Step 5: Add the routing shell

Use React Router with a root layout, an index/example route, and a not-found route. Keep route layout markup semantic and free of visual styling.

- [ ] Step 5: Run the production build

Run: npm run build

Expected: Provider, Axios, Zustand, and QueryClient code type-checks and bundles without errors.

### Task 3: Build accessible atomic HTML primitives

**Files:**
- Create: src/components/atoms/Button/Button.tsx
- Create: src/components/atoms/Button/Button.css
- Create: src/components/atoms/Input/Input.tsx
- Create: src/components/atoms/Input/Input.css
- Create: src/components/atoms/Textarea/Textarea.tsx
- Create: src/components/atoms/Select/Select.tsx
- Create: src/components/atoms/Checkbox/Checkbox.tsx
- Create: src/components/atoms/RadioGroup/RadioGroup.tsx
- Create: src/components/atoms/FormError/FormError.tsx
- Create: src/components/atoms/NumberInput/NumberInput.tsx
- Create: src/components/atoms/NumberInput/CurrencyInput.tsx
- Create: src/components/atoms/NumberInput/PercentageInput.tsx
- Create: src/components/atoms/index.ts
- Create: src/components/atoms/ResponsiveContainer/ResponsiveContainer.tsx
- Create: src/components/atoms/ResponsiveContainer/ResponsiveContainer.css

**Interfaces:**
- Components extend the corresponding React HTML attribute type and forward refs where the native element supports it.
- Input accepts native input props plus label?: string, error?: string, and description?: string while preserving caller id.
- Button accepts native button props and defaults type to button.
- RadioGroup accepts name, options: Array<{ value: string; label: string; disabled?: boolean }>, value, and onChange.
- FormError({ id, children }): JSX.Element renders an accessible error message with role=alert.

- [ ] Step 1: Define the desired native markup contract in a compile-only component usage

Add a small TypeScript usage file under src/components/atoms/__contracts__/atoms.contract.tsx that instantiates every atom with labels, refs, disabled states, and native attributes. The contract must assert no any-typed public props are required.

- [ ] Step 2: Implement the base atoms with semantic native elements

Use button, input, textarea, select, input type=checkbox, and input type=radio; associate labels and descriptions using stable IDs and aria-describedby only when content exists.

- [ ] Step 3: Implement the numeric input variants

Each variant must preserve string values and set explicit defaults: number inputMode=decimal, currency inputMode=decimal with step=0.01 and min=0, percentage inputMode=decimal with min=0, max=100, and step=0.01.

- [ ] Step 4: Keep CSS files intentionally unstyled

Create visual CSS files as empty extension points or comments only. The ResponsiveContainer may contain structural rules only: width: 100% and max-width: 100%. Do not add colors, typography, spacing, borders, or other visual design.

- [ ] Step 5: Run TypeScript and build verification

Run: npm run build

Expected: All atom contract usages compile and the bundle succeeds.

### Task 4: Add form molecules and Zod/React Hook Form integration

**Files:**
- Create: src/components/molecules/FormField/FormField.tsx
- Create: src/components/molecules/FormField/FormField.css
- Create: src/components/molecules/RhfField/RhfField.tsx
- Create: src/components/molecules/index.ts
- Create: src/lib/forms/createFormFieldIds.ts

**Interfaces:**
- FormField({ id, label, description, error, required, children }): JSX.Element provides label/description/error relationships through an explicit render-prop control composition; children receives inputId, describedBy, required, and invalid props for the actual native control.
- RhfField<TFieldValues>({ control, name, label, description, render }): JSX.Element uses React Hook Form Controller and passes { field, fieldState } to render.
- createFormFieldIds(id: string): { inputId: string; descriptionId: string; errorId: string } returns deterministic IDs.

- [ ] Step 1: Write a failing compile contract for form field relationships

Create a contract usage that composes FormField with Input and a Zod-backed useForm instance, expecting typed field names and an error message path.

- [ ] Step 2: Implement deterministic field ID helpers

Return IDs derived only from the caller-provided base ID so server rendering, rerenders, and form registration remain stable.

- [ ] Step 3: Implement FormField

Render a native label associated with inputId, optional description, and optional FormError; use explicit composition rather than cloning children.

- [ ] Step 4: Implement RhfField

Use Controller to connect typed form state, pass field and fieldState to the render callback, and keep schema parsing in the caller’s Zod resolver boundary.

- [ ] Step 5: Run the build verification

Run: npm run build

Expected: Form molecule contracts compile with typed field names and no runtime-only dependency beyond React Hook Form and Zod.

### Task 5: Add typed TanStack Table primitives and example feature

**Files:**
- Create: src/components/organisms/DataTable/DataTable.tsx
- Create: src/components/organisms/DataTable/DataTable.css
- Create: src/components/organisms/index.ts
- Create: src/features/example/exampleSchema.ts
- Create: src/features/example/ExampleFeature.tsx
- Create: src/features/example/exampleFeature.css
- Modify: src/app/App.tsx

**Interfaces:**
- DataTable<TData>({ data, columns, caption }): JSX.Element creates a TanStack table and renders semantic table, caption, thead, tbody, tr, th, and td markup.
- ExampleFormValues contains name: string, amount: string, and percentage: string.
- exampleSchema validates a non-empty name, non-negative currency-like amount, and percentage from 0 to 100.

- [ ] Step 1: Define the typed table contract and example schema

Create a compile contract for empty and populated tables, then define the Zod schema and inferred ExampleFormValues type.

- [ ] Step 2: Implement the generic DataTable

Use createColumnHelper/useReactTable and flexRender; render headers and cells with stable table-provided keys and a caption for accessible context. Wrap the table in a structural overflow container so wide tables remain usable on mobile without visual styling.

- [ ] Step 3: Implement the example form and local dataset

Use useForm<ExampleFormValues> with the Zod schema, native atoms, FormField, and a local submit handler. Keep the table dataset in component state or a small feature-local model and avoid fetching.

- [ ] Step 4: Demonstrate Zustand state in the example

Use useAppStore for a small UI interaction such as toggling a sidebar/status panel; keep the example intentionally minimal and unstyled.

- [ ] Step 5: Wire the example feature into App and verify the full build

Run: npm run build

Expected: The application bundles, the example composition uses all requested integrations, and no backend is required.

### Task 6: Add unit/component test coverage

**Files:**
- Create: src/components/atoms/__tests__/Input.test.tsx
- Create: src/components/atoms/__tests__/NumberInput.test.tsx
- Create: src/components/molecules/__tests__/FormField.test.tsx
- Create: src/components/organisms/__tests__/DataTable.test.tsx
- Create: src/features/example/__tests__/exampleSchema.test.ts

**Interfaces:**
- Tests run under Vitest with jsdom and Testing Library and use the shared test setup.

- [ ] Step 1: Add failing tests for accessible atom behavior

Test that Input exposes its label association, PercentageInput exposes its numeric constraints, and FormError is associated through aria-describedby.

- [ ] Step 2: Add failing tests for table and schema behavior

Test that DataTable renders caption/header semantics with empty data and that exampleSchema rejects out-of-range percentages and accepts valid string values.

- [ ] Step 3: Run the focused Vitest tests to verify the expected failures

Run: npm test -- --run

Expected: The tests fail only while the covered behavior is not yet implemented.

- [ ] Step 4: Implement or adjust the minimal behavior needed for the tests

Keep tests focused on public DOM behavior and schema behavior, not implementation details.

- [ ] Step 5: Run all unit/component tests

Run: npm test -- --run

Expected: All Vitest tests pass.

### Task 7: Document usage and final verification

**Files:**
- Create: README.md
- Modify: package.json if needed for final scripts

**Interfaces:**
- README documents setup, scripts, approved dependency roles, folder structure, atom usage conventions, and environment configuration.

- [ ] Step 1: Document the project conventions

Describe how to add atoms/molecules/organisms, how numeric values remain strings at the DOM boundary, and where server/client/form state belongs.

- [ ] Step 2: Run the final checks

Run: npm test -- --run; npm run build; npm run test:e2e

Expected: Unit/component tests pass, the production build exits successfully, and the Playwright smoke test passes against the preview server.

- [ ] Step 3: Run linting

Run: npm run lint

Expected: ESLint reports no errors across src, configuration files, and test files.

- [ ] Step 3: Inspect the final dependency list

Run: npm ls --depth=0

Expected: Direct dependencies contain only the approved runtime packages, routing/testing/linting packages, and required Vite/TypeScript tooling/types; no styling framework or UI library has been added.

## Self-review

- Spec coverage: scaffolding and test tooling are covered by Task 1; provider and routing integrations by Task 2; atomic components and responsive semantics by Task 3; form and Zod integration by Task 4; TanStack Table and the example composition by Task 5; unit/component behavior by Task 6; maintainability documentation and final dependency verification by Task 7.
- Step scan: each task step has a concrete file or interface and a checkable build/contract outcome.
- Type consistency: AppProviders, useAppStore, FormField, RhfField, DataTable, and ExampleFormValues are explicitly named where first produced and reused later.
- Review focus: edge cases for numeric semantics, ARIA error association, label association, empty tables, and no-network provider startup are assigned to Tasks 3–5 and the final build.
- Proportion: the plan fixes structure and public interfaces while leaving implementation bodies to the builder.
