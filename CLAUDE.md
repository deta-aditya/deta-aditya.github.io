# Deta Aditya personal website

Static portfolio for recruiters and hiring managers. Hosted on GitHub Pages at https://deta-aditya.github.io. Owner: Deta Aditya, senior fullstack engineer (TypeScript, React, FP, Clean Architecture).

## State of the project
The two prototypes in `prototypes/` were ported to a Vite + React + TypeScript npm workspaces monorepo, deployed to GitHub Pages by `.github/workflows/deploy.yml`. The ported pages match the prototypes pixel for pixel (checked at 390x844, 900x540 and 1440x900, light and dark). Do not redesign. The prototypes stay as the visual reference. The port plan and its notes are in `docs/port-plan.md`.

- `packages/core` (`@deta-aditya/core`): functional core. Content lives here as private constants behind `create...Catalog()` constructors: roles in `career/units/role/role-catalog.ts`, stages in `showcase/units/stage/`, hero specimens (the old `ITEMS`) in `showcase/units/specimen/specimen-catalog.ts`, contact channels in `profile/`. No React, DOM or timers. 100% test coverage.
- `apps/web` (`@deta-aditya/web`): imperative shell. Emotion for styling (`{component}-styles.ts` next to each component), react-router-dom with `createHashRouter`, stores whose reducers return `[state, commands]`, containers that pick state, presentational components. Pages: `src/home/pages/hero` and `src/experience/pages/experience`. The shared navbar and contact popover are in `src/common`.
- Conventions come from the sibling repo `../conventions` (version 0.4.0, `src/*.md`). For questions about structure or style, the convention decides. Discriminated unions use `Union` from `@detaditya/yamin`. Optional and failing values use `Option` and `Result` from `@detaditya/gado`.
- Commands, from the root: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run dev`.
- Python is not installed on the owner's machine. Use Node for scripts.

## Emotion traps
1. Any `label: value;` text in a style string is read as a class label and deleted. Never name a CSS custom property `...label`.
2. A nested selector that starts with `:` (such as `:where(button)`) is glued to the parent. Write `& :where(button)`.
3. Descendant resets like `button { font: inherit }` beat plain classes. Wrap them in `:where(...)`.

## Owner preferences
- Explain the concept before implementation details. Friendly but professional. No flowery language.
- Never write em dashes in any public-facing text (site copy, README, docs).
- FP and immutable style: pure functions, readonly types, discriminated unions, no classes unless immutable. Functional Core, Imperative Shell.
- Reply in English.

## Site structure
Separate pages, not one long scroll. Shared navbar: Home, Experience, Projects, Writing, plus a "Hire me" button that opens a contact popover (email with copy button, LinkedIn, GitHub, Download CV).
- Use hash routes (`#/`, `#/experience`, `#/projects`, `#/writing`) so GitHub Pages needs no server rewrite. Experience deep link: `#/experience/<n>`.
- Desktop (min-width 900px and min-height 540px): every page fits one screen, NO vertical page scroll. Inner scroll is allowed only as a last resort in very short windows.
- Phones and short windows: pages may scroll normally.
- Navbar geometry must be identical on every page (same height, name, nav and button positions, same side padding `clamp(1rem, 4vw, 3.5rem)`). Verified at 390px and 1440px.
- Projects and Writing are not built yet (nav shows them disabled, "Coming soon").

## Prototypes (visual spec)
- `prototypes/hero-b.html`: Home. Six stages (Frontend, Backend, AI, Functional, Architecture, Fullstack) and 67 photorealistic specimens. JS only sets `data-stage`; CSS owns all visuals and timing (`--out: 350ms`, `--gate: 500ms`, entrance delay `calc(var(--gate) + var(--k) * 12ms)`). Mobile uses a separate layout. The hero stays a light plate in dark mode.
- `prototypes/experience.html`: Experience. A `fit()` function adds `compact` or `tight` so desktop never scrolls. The port keeps this as `use-detail-density`.
- The Python generators were removed after the port. The prototype HTML shows no specimens when opened from `prototypes/`, because there is no `img/` folder next to it. Serve it with a copy of `apps/web/public/img`.

## Assets
- `apps/web/public/img/*.webp`: 67 specimen photos (keep file names, referenced by the hero).
- `apps/web/public/cv/Deta_Aditya_CV.pdf`: the CV download. It contains the owner's phone number and the owner accepted that. Do not put the phone number anywhere in the site markup.
- Fonts: Cinzel (caps) and EB Garamond (text) from Google Fonts.

## Design tokens
Stage accents: ui #2F8CFF, srv #E4513A, ai #FFC93C (page text variant #e0a800), fn #8B5CF6, ar #D8409D, leaf #2FAE6A. Dark navbar #11161d. Respect `prefers-color-scheme` and `prefers-reduced-motion`.

## Links
GitHub: https://github.com/deta-aditya (this handle is correct, do not use `detaditya`). LinkedIn: https://www.linkedin.com/in/deta-aditya. YouTube: https://www.youtube.com/@codebedrock. Email: muhammaddetaaditya@gmail.com. Emails are shown as selectable text with a copy button.

## Next
1. Projects page: gado, yamin, liwet, the Elm-style state library, the convention repo.
2. Writing page: CodeBedrock (YouTube channel teaching TypeScript).
3. Lighthouse and accessibility pass, Open Graph tags.
