# deta-aditya.github.io

Personal website of Deta Aditya, a senior fullstack engineer. It is a static portfolio for recruiters and hiring managers, hosted on GitHub Pages at https://deta-aditya.github.io.

## What is here

- Home: a museum-style hero with six stages and 67 specimens that move between them.
- Experience: a role selector on the left and the selected role on the right. `#/experience/2` links straight to the third role.
- Projects and Writing are not built yet. The navbar shows them as "Coming soon".

Pages use hash routes (`#/`, `#/experience`), so GitHub Pages needs no server rewrite.

## How the code is organised

An npm workspaces monorepo that follows the conventions in the `conventions` repo (Functional Core, Imperative Shell).

- `packages/core`: the functional core. Pure TypeScript, no React or DOM. It holds the content (roles, stages, specimens, contact channels) and the rules around it, with 100% test coverage.
- `apps/web`: the imperative shell. Vite, React, TypeScript and Emotion. Stores, hooks, containers and presentational components.
- `prototypes/`: the two single-file HTML prototypes the site was ported from. They are the visual reference, not part of the build.
- `docs/port-plan.md`: the plan and the notes from the port.

## Commands

Run these from the repository root. Node 24 is expected.

```sh
npm ci              # install
npm run dev         # local dev server
npm test            # unit tests with coverage (core and web)
npm run typecheck   # TypeScript in every workspace
npm run lint        # ESLint
npm run build       # production build in apps/web/dist
npm run preview     # serve the production build
```

## Deploy

`.github/workflows/deploy.yml` builds and publishes the site on every push to `master`. It runs typecheck, lint, tests and build first. `.github/workflows/ci.yml` runs the same checks on pull requests without deploying.

One-time setup: in the repository, open Settings, then Pages, and set Source to "GitHub Actions".
