# Frontend Boilerplate

An unstyled, responsive-ready React + TypeScript starter built with Vite.

## Setup

Use a supported Node.js LTS release compatible with the installed Vite version, then install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env.local` when an API base URL is needed. The starter can run and test without a backend; `VITE_API_BASE_URL` is only used by the shared Axios client.

## npm scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check and create the production bundle. |
| `npm run preview` | Serve the production bundle locally. |
| `npm run lint` | Run ESLint across the repository. |
| `npm test` | Run Vitest in watch mode. |
| `npm run test:watch` | Explicitly run Vitest in watch mode. |
| `npm run test:e2e` | Run Playwright end-to-end tests. |
| `npm run test:e2e:ui` | Open Playwright's interactive test UI. |

For a CI-style unit run, use `npm test -- --run`.

## Approved dependencies and roles

- **React and React DOM** provide the UI runtime.
- **React Router** owns browser routing and route layouts.
- **TanStack Query** owns server-state caching and synchronization.
- **Axios** is the shared HTTP client and reads `VITE_API_BASE_URL`.
- **Zustand** owns small client/UI state such as sidebar visibility.
- **TanStack Table** provides typed table models and row/header rendering.
- **React Hook Form** manages form interaction; **Zod** defines validation schemas.
- **Vite, TypeScript, ESLint, Vitest, Testing Library, jsdom, and Playwright** provide build, lint, unit/component-test, and E2E tooling.

Do not add a CSS framework, icon library, or component library to the starter without revisiting the project plan.

## Folder structure and atomic design

```text
src/
  app/                 Application composition, providers, layouts, and routes
  components/
    atoms/             Small native HTML primitives and their structural helpers
    molecules/         Composed field/form primitives
    organisms/         Larger reusable structures such as DataTable
  features/            Feature-owned schemas, UI, and local behavior
  lib/                 Shared infrastructure such as API, query, and form helpers
  stores/              Client/UI state stores
  test/                Shared Vitest and Testing Library setup
  types/               Environment and shared type declarations
tests/e2e/             Playwright browser tests
```

Add an **atom** for one small native control or structural primitive, a **molecule** for a focused composition of atoms (for example `FormField`), and an **organism** for a larger reusable interaction or data structure (for example `DataTable`). Feature-specific composition belongs under `src/features/<feature>`; keep generic behavior in the appropriate component or `src/lib` layer.

## HTML and accessibility conventions

Use native HTML elements and their standard semantics: `button`, `label`, `input`, `select`, `textarea`, `table`, `caption`, `thead`, `tbody`, `th`, and `td`. Extend native React attribute types and preserve caller-supplied IDs and attributes. A control's label must be programmatically associated through `id`/`htmlFor`; descriptions and validation errors use `aria-describedby` only when they exist. Invalid form values must expose an associated error with an alert role. Do not rely on CSS, color, or icons to convey meaning.

Buttons default to `type="button"` so a caller must opt into submit behavior. Use native attributes such as `disabled`, `required`, `min`, `max`, `step`, and `inputMode` to express constraints.

## Numeric values and semantics

Currency and percentage controls keep values as **strings at the DOM boundary**. Do not coerce input values inside atoms. Parsing, numeric comparison, and validation belong in the caller or form schema so empty, partially entered, and locale-specific values can be handled deliberately.

Use the semantic variants for their HTML defaults:

- `NumberInput`: `type="number"`, `inputMode="decimal"`.
- `CurrencyInput`: decimal input with `inputMode="decimal"`, `min={0}`, and `step={0.01}`.
- `PercentageInput`: decimal input with `inputMode="decimal"`, `min={0}`, `max={100}`, and `step={0.01}`.

The example schema validates the string values as non-negative currency-like amounts and percentages from 0 through 100.

## State ownership

- **Server state:** API data, caching, retries, and synchronization belong to TanStack Query. Use the shared Axios client for requests.
- **Client state:** UI state that is not tied to a request or form submission belongs in a small Zustand store or feature-local React state. Keep it separate from query data.
- **Form state:** Field values, touched/dirty state, submission state, and field errors belong to React Hook Form. Zod schemas define parsing/validation at the form boundary; do not put form state in the global store.

## Routing

Routes are declared in `src/app/router/routes.tsx` with React Router. Put shared page structure in `src/app/layouts`, add route pages under the router or the owning feature, and add a child route under the root layout for a new URL. Keep route elements independent from data-fetching details and provide a not-found route for unmatched paths.

## Responsive-ready layout

The starter is intentionally unstyled. Responsive behavior is structural: containers are fluid, layouts use semantic nesting, and wide data tables are wrapped in a horizontally scrollable overflow container so mobile users can reach every column. Add visual design separately; never make layout styling the source of accessibility or meaning.

## Testing responsibilities

- **Vitest + jsdom + Testing Library** cover component DOM behavior, accessibility relationships, native constraints, table semantics, and schema behavior. Prefer user-visible queries and public behavior.
- **Playwright** covers browser-level smoke and navigation behavior against the built app. Keep E2E tests independent of a backend unless a test explicitly owns a controlled integration environment.

Run the unit suite with `npm test -- --run` and browser tests with `npm run test:e2e`.

## Toolchain notes

The project pins `jsdom` to `^26.1.0` for compatibility with the current Vitest/Testing Library setup. Keep Node.js and Vite on compatible supported versions; Vite may require a newer Node.js LTS than an older local installation provides. If a Node/Vite version warning appears, upgrade Node rather than adding unrelated compatibility packages.

## Dialogs and notifications

Import `Dialog` and `Toast` from `src/components/molecules`. See `ExampleFeature` for a working form with both components.

- Pass `open`, `title`, and `onClose` to `Dialog`. Set `open` to false in `onClose` to handle Escape and the close button. Put content and actions in the children. The native modal manages focus.
- Render a `Toast` with `variant`, `message`, and `onDismiss`. Errors use `role="alert"`. Warnings and successes use `role="status"`. The example displays one message at a time until dismissed or replaced.
- Use `closeLabel` and `dismissLabel` to customize the buttons. The CSS limits overlay size and allows scrolling on small screens.

## Navigation and feedback

Open **Help** in the example to try the drawer, tabs, inline alert and accordion. Add two rows to reach page two. Filter by a missing name to try the empty state.

| Component | Import from | Usage |
| --- | --- | --- |
| LoadingIndicator | atoms | Mount while work is pending. Set `label` to describe the operation. |
| Alert | molecules | Pass `variant` (info, success, warning or error) and inline content as children. |
| Drawer | molecules | Use the same open, title and close props as Dialog. Set `side` to start or end (default). |
| Accordion | molecules | Provide `items` with unique ids, titles and content. Set `multiple` to allow multiple open sections. |
| EmptyState | molecules | Supply a `title` and optional children such as a recovery action. |
| Pagination | molecules | Supply a one-based `page`, `pageCount` and `onPageChange`. The caller slices the data. Controls hide below two pages. |
| Tabs | organisms | Provide a group `label` and `items` with unique whitespace-free ids, labels and content. Optionally select a `defaultId`. Left, Right, Home and End move focus and activate tabs. |
