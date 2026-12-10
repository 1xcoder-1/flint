# Flint documentation site

The Flint docs are a Next.js application in the root pnpm workspace. They include the landing page, getting-started guides, accessibility and migration documentation, the effect catalogue, and interactive playgrounds.

## Run locally

From the repository root:

```bash
pnpm install
pnpm --filter react-flint build
pnpm --filter docs dev
```

The dev server prints its local URL (normally `http://localhost:3000`). The docs app uses the local `react-flint` workspace package, so build the package before starting Next.js.

## Checks and production build

```bash
pnpm --filter docs typecheck
pnpm --filter docs build
```

The docs build script builds `react-flint` before running `next build`. The root GitHub Actions workflow also typechecks, tests and builds the package, then typechecks and builds the docs app.

## Main routes

- `/` — Flint introduction and install options
- `/docs/quickstart` — first effect setup
- `/docs/accessibility` — reduced-motion and accessible interaction guidance
- `/docs/migration` — migration notes for the current Flint API
- `/docs/examples` — effect gallery
- `/docs/effects/[name]` — effect details, options, examples and live playground

The docs app is private and is not published as an npm package. The npm package and its API reference are maintained in [`packages/flint`](../../packages/flint).
