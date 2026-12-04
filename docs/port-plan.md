# Port plan: prototypes to Vite + React + TypeScript, following the conventions

Status: **Phases 0 to 10 done (2026-12-05).** Waiting on the owner: commit, push, set Pages source to GitHub Actions, then the code complaints review.. Tick the boxes as phases are finished. Do not start a phase until the
open decisions it depends on are answered.

Conventions source: the sibling repo `../conventions` (not inside this repo), version **0.4.0**.
Read `src/architecture-unit.md`, `src/architecture-shell-ui.md`, `src/naming.md`,
`src/typescript.md`, `src/react.md` and `src/testing.md` there before writing code.

---

## Concept

The conventions split code into two layers:

- **Core**: data types and pure functions. Never touches the DOM, timers, clipboard or network.
- **Shell**: the React app. Shows things on screen and talks to the browser.

Logic from the prototypes that belongs in the core:

- the hero stage sequence and its timing
- which positions each specimen uses at each stage and layout
- the experience timeline maths (`lane`, `seg`, `yrs` in the Python)
- parsing `#/experience/<n>`

DOM, timers, clipboard, and scroll/key listeners stay in the shell.

The conventions require `apps/` + `packages/` even for one app. The site becomes one app
(`apps/web`, category `client`) and one core package (`packages/core`, category `core`).
GitHub Pages serves the built `apps/web/dist`.

`Option`/`Result` come from `@detaditya/gado`, union helpers from `@detaditya/yamin` (both on
npm at 0.1.0). The conventions say a library replaces the `polyfill` package, so there is no
`packages/lang`.

## Target layout

```
/package.json                 # npm workspaces, "conventions": { "version": "0.4.0" }
/tsconfig.base.json
/.github/workflows/deploy.yml
/apps/web                     # category: client
  index.html
  vite.config.ts
  /public/img/*.webp          # moved from /public (names unchanged)
  /public/cv/Deta_Aditya_CV.pdf
  /src
    main.tsx                  # builds contracts, use cases, scheduler, router; renders
    /common
      /components             # site-header, contact-popover, page-error-boundary, page-layout
      /containers
      /contexts               # profile-use-case-provider, scheduler-provider
      /contracts/copy-text    # copy-text.clipboard.ts
      /store/create-store.tsx # generic createStore
      /units                  # scheduler.ts (wraps setTimeout), contact-popover-state etc.
      /styles/tokens.ts       # colours, fonts, light/dark, reduced motion
      common-contracts.ts
      common-use-cases.ts
    /home
      /pages/hero  (index.tsx, hero.tsx, hero-store.ts, /units, /hooks, /components, /containers)
      home-routes.ts
    /experience
      /pages/experience  (same shape)
      experience-routes.ts
/packages/core                # category: core, exports { ".": "./src/index.ts" }
  /src
    index.ts                  # export * from each module
    /common
      index.ts
      /units/accent           # index.ts, accent.ts
    /profile
      index.ts
      /units/email            # index.ts, email.ts, email-error.ts
      /units/contact-channel  # index.ts, contact-channel.ts
      /contracts/copy-text    # index.ts, copy-text.ts, copy-text-request.ts, copy-text-error.ts
      /use-cases/copy-email-address  # index.ts, copy-email-address.ts, -deps, -request, -error
    /career
      index.ts
      /units/role             # index.ts, role.ts, role-catalog.ts, role-end.ts, year-month.ts,
                              # employment-kind.ts, role-index.ts, role-index-error.ts
      /units/career-span      # index.ts, career-span.ts
    /showcase
      index.ts
      /units/stage            # index.ts, stage.ts, stage-id.ts, stage-catalog.ts
      /units/specimen         # index.ts, specimen.ts, layout.ts, placement.ts,
                              # layout-placement.ts, specimen-catalog.ts
      /units/intro-timeline   # index.ts, intro-timeline.ts
```

Units live in one folder per concept, each with an `index.ts`, as the unit and testing
documents show (`/units/user/index.ts, user.ts, user-error.ts`). One exported type per file.

---

## Open decisions (ask the owner before the phase that needs them)

1. **Style files** (needed in Phase 4). Conventions say `{component}-styles.ts`; CLAUDE.md says
   CSS Modules or one stylesheet per page. Recommendation: CSS Modules named
   `{component}-styles.module.css` next to each component, so the hero CSS is copied verbatim.
2. **Where content lives** (needed in Phase 2). Recommendation: roles, stages and specimens as
   pure constants behind constructors in `packages/core` (e.g. `createRoleCatalog()`), no loading
   flash. Alternative: a `ListRoles` contract with a `.static.ts` implementation (adds a loading
   state).
3. **Prototypes after the port** (needed in Phase 10): delete, or keep until Projects and
   Writing ship.
4. **Google Fonts display mode** (needed in Phase 4): `block` everywhere (hero needs it), or
   `swap` on Experience as in its prototype.

Answers:

- 1: **Emotion (decided 2026-12-03).** Styles live in `{component}-styles.ts` next to each
      component, as the conventions say. Install `@emotion/react` in `apps/web`, set
      `jsxImportSource: "@emotion/react"` in `tsconfig.json` and the Vite React plugin. Keep the
      prototype CSS rules as they are (same selectors, custom properties, container queries and
      keyframes) inside `css` template literals, `Global` for tokens and `keyframes` for animation,
      so the look does not change. Only the hero plate and the role detail need the
      prototype's data attributes and class flags, keep them.
- 2: **In `packages/core`, as constants private to a catalog unit (decided 2026-12-03,
  from the conventions).** No contract. Reasons: a contract is "what the business needs from
  the outside world" (architecture-core.md), and data compiled into the app is not outside it.
  The core "never reads or writes anything outside the program", and bundled constants are
  inside it. Parse at the edge applies to data entering at run time (files, storage, network,
  env), which this is not. A unit file exports only its type and operators, so the data is a
  `MACRO_CASE` constant in the `Private` block, reached through a constructor such as
  `createRoleCatalog()`. The shell calls that constructor directly, which architecture-shell-ui.md
  allows ("the shell may call core unit operators directly, including constructors"). Revisit
  only if content is ever fetched at run time. Then add a contract and parse at the edge.
- 3:
- 4: **`swap` everywhere (decided 2026-12-03).** The hero intro already waits for Cinzel, so `block` bought nothing.

---

## Phase 0: Prepare

- [x] Work on branch `2026-scholastic`. Deploy only after merging to `master` (Phase 9).

## Phase 1: Workspace skeleton and tooling

- [x] Root `package.json`: `"private": true`, `"workspaces": ["apps/*", "packages/*"]`,
      `"conventions": { "version": "0.4.0" }`, scripts `dev`, `build`, `test`, `lint`,
      `typecheck`.
- [x] `packages/core/package.json`: name `@deta-aditya/core`,
      `"conventions": { "category": "core" }`, `"exports": { ".": "./src/index.ts" }`.
      No React dependency.
- [x] `apps/web/package.json`: name `@deta-aditya/web`, `"conventions": { "category": "client" }`.
      Deps: `react`, `react-dom`, `react-router-dom`, `react-error-boundary`,
      `@detaditya/gado`, `@detaditya/yamin`, `@deta-aditya/core`.
- [x] `tsconfig.base.json`: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
      `verbatimModuleSyntax`. Each workspace extends it.
- [x] Vite in `apps/web/vite.config.ts` with `base: '/'` (user site, served from the root).
- [x] Vitest with coverage thresholds: 100% `packages/core`, 70% `apps/web`. jsdom and Testing
      Library for components.
- [x] ESLint: `consistent-type-definitions: type`, no `enum`, `func-style: expression`, no `any`,
      `max-params: 3`, readonly preferences, restricted imports so `packages/core` cannot import
      `react` or browser globals.
- [x] `.gitignore`: add `coverage`.

Check: `npm install`, `npm run typecheck`, `npm test` pass on the empty skeleton. **Done
2026-12-03**, and `npm run lint` passes. A throwaway bad file in `packages/core` triggered all
the expected rules (react import, impure globals, `interface`, `enum`, `function`, `any`,
more than 3 params, snake_case), then was deleted.

Deviations and notes from doing this phase:

- `public/` was moved to `apps/web/public/` with `git mv` (Vite serves it from the app root).
- `typescript` is pinned to `^5.9.0` (5.9.3 installed), not 7.x, because `typescript-eslint`
  8.74 may not support 7. Revisit later.
- `eslint-plugin-react-hooks` is NOT installed yet. Its latest release pulls `@babel/core`
  7.29.17, which needs `@babel/code-frame@^7.29.17`, not published on 2026-12-02. It is added
  to Phase 4 so it is retried when there is React code to lint.
- Root `package.json` has `overrides` pinning `@babel/parser` and `@babel/types` to 7.29.15.
  They are needed by `@vitest/coverage-v8` (via `magicast`) for the same reason: the 7.29.17
  release train is only half published. Remove the overrides once `npm install` works
  without them.
- `vitest` has `passWithNoTests: true` so the empty skeleton passes. The coverage thresholds
  still apply once tests exist.
- ESLint also enforces `naming-convention` and `array-type: array-simple`. `prefer-readonly`
  is off (it only covers class members), so readonly types are checked in review.
- The web `build` script is `tsc -p tsconfig.json && vite build`, but there is no
  `index.html` or `main.tsx` yet, so `npm run build` fails until Phase 4.

## Phase 2: Extract data from the prototypes (one time)

Hero positions are NOT in `ITEMS`. They come from the packing solver in `build.py` (`solve()`).
The generated `prototypes/hero-b.html` is the visual spec, so the data was extracted from it.

- [x] Throwaway scripts in the scratchpad (not the repo) parsed `hero-b.html` and
      `experience.html` with jsdom, and generated the catalog files.
- [x] `showcase/units/specimen/specimen-catalog.ts` (typed, readonly), with `specimen.ts`,
      `placement.ts` and `layout-placement.ts`.
- [x] `career/units/role/role-catalog.ts`, with `role.ts`, `role-end.ts`, `year-month.ts`
      and `employment-kind.ts`. `span` and `dur` were split: dates are real fields, the
      span text is derived, `durationLabel` stays hand written.
- [x] `showcase/units/stage/stage-catalog.ts`, with `stage.ts` and `stage-id.ts`.
- [x] `common/units/accent/accent.ts`.

Check: **done 2026-12-03.** `npm test` passes (36 tests, 100% coverage of the core).
Beyond the unit tests, a temporary test (deleted) rebuilt the prototype's raw values from the
catalogs and compared them with a fresh extraction. It matched for all 71 specimens (every
placement, entrance step, image size and all four CSS flags) and all 5 roles (every text
field, span text, years label and timeline bar).

Facts found while doing this phase (they correct earlier assumptions):

- The hero places **71 specimens** using **67 distinct images**, which is exactly what
  `apps/web/public/img` holds. The sprite also defines 9 symbols that are never placed (7
  vector shapes plus `typeblock4` and `typeblock5`), so they are dead and were not ported.
  Nothing is missing from `public/img`.
- `--k` is not DOM order and not unique. It is the entrance delay step
  (`calc(var(--gate) + var(--k) * 12ms)`), stored as `entranceStep`, with `--kf` as
  `fullstackEntranceStep`. DOM order is the array order.
- A specimen of class `s--all` has no home stage, it only appears in the fullstack stage, and
  its fullstack spot equals its home spot. It is modelled as `stage: 'fullstack'` with a
  `home` placement. The CSS flags `fs`, `p-only`, `no-p` and `nfs-p` are all derivable from
  the placements, so they are not stored.
- The prototype never reads the stage `terminal` flag. The terminal stage is the last one, so
  the flag is not stored, and `getTerminalStage` returns the last stage.
- Defaults are resolved in the data: `tail` is `'Engineer'` unless set, `wordFit` is 1
  unless set. The Phase 3 selectors still return them.
- Stage ids are camelCase (`aiNative`) per naming.md. The prototype CSS uses
  `data-stage="ai-native"`, so the ported CSS in Phase 5 must use the new value. The specimen
  classes `s--fe`, `s--be`, `s--ai`, `s--fn`, `s--ar` are derived from `stage` in Phase 5
  (either rename them in the CSS or map them with a `Record` selector).
- `Placement` uses `x, y, width, rotation, layer` instead of `x, y, w, r, z` (naming.md asks
  for clear names). `x` and `y` are percentages of the plate.
- Role fields: `org` is `organization`, `pts` is `highlights`, `short` is `shortName`, `tools`
  is a list. The old plates fields `n`, `img` and `ratio` are unused by the Experience page and
  were dropped. The Python also computed year ticks that the page never renders.
- The role axis runs from July 2019 to November 2026 and an ongoing role ends at the axis end.
  Both are fixed in the prototype. In Phase 3 keep the axis end a named constant, because the
  core cannot read the clock.
- Seven unit files are bare types for now (`stage-id`, `placement`, `layout-placement`,
  `year-month`, `role-end`, `employment-kind`, `accent`). Phase 3 gives each its operators,
  see below.

## Phase 3: Core package (pure, 100% tested)

One unit per file, blocks *Unit / Private / Constructors / Selectors / Transformers*, `index.ts`
per folder, tests next to files (`describe(Unit) > describe(operator) > it(behaviour)`).

- [x] `common/units/accent`: `ACCENT_FILL_TOKEN` and `ACCENT_TEXT_TOKEN` (see the notes below, this
      replaces the single accent token record).
- [x] The bare types from Phase 2 have their operators: `stage-id` (`isFullstackStage`),
      `placement` (`toCssValues`), `layout-placement` (`isPlaced`, `getHomePlacement`,
      `getFullstackPlacement`), `layout` (`LAYOUT_PREFIX`, new), `year-month` (`getYear`,
      `toMonthIndex`, `getYearMonthLabel`, `getNextMonth`), `role-end` (`isOngoing`,
      `getEndLabel`, `getEndYearLabel`, `getEndMonthExclusive`), `employment-kind`
      (`EMPLOYMENT_KIND_LABEL`).
- [x] `specimen`: `getImageName`, `getSpecimenStage`, `getViewBox`, `getAspectRatio`,
      `getSpecimenHome`, `getSpecimenFullstack`, `hasFullstackPlacement` (`fs`),
      `isPortraitOnly` (`p-only`), `lacksPortrait` (`no-p`), `lacksPortraitFullstack`
      (`nfs-p`), `toStyleVariables` (the `--k`, `--kf`, `--lx`, `--lfx`, `--px`, `--pfx` record).
- [x] `stage`: a getter for every field. `stage-catalog`: `getTerminalStage`, `findStageById`.
- [x] `intro-timeline`: `createIntroTimeline(stages)`, `getIntroSteps`, `getIntroFinishAt`.
- [x] `role`: getters for every field the shell shows, plus `getOrgLine`, `getKindLabel`,
      `getSpanLabel`, `getYearsLabel`, `getDurationLabel`, `getToolsLabel`.
- [x] `role-catalog`: `countRoles`, `getRoleAt`.
- [x] `role-index`: branded, `createFirstRoleIndex`, `parseRoleIndex(value, count)`,
      `getNextRoleIndex`, `getPreviousRoleIndex` (both clamped).
- [x] `career-span`: `createCareerSpan(role)`, `getLeftCss`, `getWidthCss` (ports `lane`,
      `seg`, `yrs`).
- [x] `profile`: `email` (branded, `createEmail` returns `Result`), `contact-channel` (email,
      LinkedIn, GitHub, YouTube, CV; no phone number), the `CopyText` contract and the
      `copyEmailAddress` use case.

Check: **done 2026-12-03.** `npm test -w @deta-aditya/core` passes (214 tests) at 100%
statements, branches, functions and lines, with no mocks. `npm run typecheck` and `npm run lint`
pass. A temporary test (deleted) compared the operators with the raw prototype output: the
style variables, aspect ratio, view box and four CSS flags of all 71 specimens, every stage
field, label and token, the intro timeline loop, and every role text, years label and
timeline bar. All matched.

Notes and changes from the plan:

- **Two accent token records.** The prototypes use two token families for the same accents.
  The hero band uses fixed brand fills (`--c-ui`, `--c-ai` is #FFC93C). The Experience page
  uses page accents that change in dark mode (`--ui`, `--ai` is #e0a800). So `Accent` has
  `ACCENT_FILL_TOKEN` and `ACCENT_TEXT_TOKEN`. Phase 4's `tokens.ts` must define both families.
  The stage band uses the fill tokens and the role accent uses the text tokens.
- **Catalogs are non-empty tuples** (`readonly [Stage, ...Stage[]]`, same for roles). That is
  why `getTerminalStage` needs no fallback. `getRoleAt` gives the newest role for an index past
  the end, so it always has an answer.
- **`parseRoleIndex` returns a `Result`, not an `Option`**, because the conventions prefer
  `Result` for a failed parse (it says why). Errors: `notAnIndex`, `outOfRange`. It takes
  `unknown`, so a route parameter can be passed straight in. The shell uses
  `.getOr(createFirstRoleIndex())` for the default.
- **The shell never reads fields.** Each unit has getters for what the shell needs, as
  architecture-unit.md requires. The Phase 2 catalog tests were rewritten to use them.
- **Public API is curated.** The specimen barrel does not export `Placement` or
  `LayoutPlacement`, they are internal. Operator names are unique across the package because
  `export *` would clash otherwise.
- **The Python `yrs` rule** ("now" when the end year is 2026 or later) became "now when the
  role is ongoing". Same output for these roles.
- **Where the prototypes' copy lives.** "Jakarta, Indonesia" in the popover and the labels
  "Contact" and "Copy email" are UI copy and stay in the Phase 4 components, not in the core.
- **Timeline axis.** The core cannot read the clock, so `career-span.ts` keeps the axis (July
  2019 to November 2026) as private constants. An ongoing role ends at the right edge. Update
  `AXIS_END` when the owner wants the axis to move.
- `createContactChannels` unwraps its own fixed email with `getOrThrow`. That can only fail if
  the constant in the file is edited into an invalid address, and a test covers it.

## Phase 4: App shell (shared by every page)

- [x] Install `eslint-plugin-react-hooks` and add its recommended rules to `eslint.config.js`
      (see the Phase 1 notes).
- [x] `index.html`: Google Fonts link once (see decision 4), favicon, colour-scheme meta.
- [x] `common/styles/tokens.ts` (Emotion `Global`): define BOTH accent families (`--c-*` fixed fills and `--*` page
      accents, see the Phase 3 notes). Stage accents, navbar `#11161d`, AI text `#e0a800`,
      light/dark via `prefers-color-scheme`, `prefers-reduced-motion`. Copy from the
      prototypes' `:root` blocks.
- [x] `create-store.tsx`: generic store on `useSyncExternalStore`, reducer returns
      `[state, commands]`, exposes `StoreProvider`, `useStoreState(selector)`,
      `useStoreDispatcher`, `useCommandListener`.
- [x] `scheduler.ts`: shell unit wrapping `setTimeout`/`clearTimeout`, built in `main.tsx`,
      provided by `SchedulerProvider`/`useScheduler` (fake clock in tests).
- [x] `copy-text.clipboard.ts`: `navigator.clipboard.writeText`; on failure
      `Result.err({ kind: 'unavailable' })` and the component selects the email text instead.
- [x] `page-error-boundary.tsx`: `react-error-boundary`, reports to `console.error`, fallback UI.
- [x] `main.tsx`: top-level `error`/`unhandledrejection` handler; build contracts, use cases,
      scheduler; collect `homeRoutes` + `experienceRoutes` into one `routes` list;
      `createHashRouter(routes)`; render inside providers.
- [x] `SiteHeader` (presentational): name, nav (Home, Experience; Projects and Writing disabled,
      "Coming soon"), "Hire me". Replace the prototypes' `claude.ai/artifact/...` links with
      `#/` and `#/experience`.
- [x] `ContactPopover` (presentational): selectable email + "Copy email", LinkedIn, GitHub,
      Download CV. `contact-popover-state` reducer: open/close, Escape, outside click, "Copied"
      for 1600ms; command `copyEmail` handled in `useContactPopoverEffect`.
- [x] `PageLayout`: identical navbar geometry, side padding `clamp(1rem, 4vw, 3.5rem)`.

Check: **done 2026-12-03.** `npm run typecheck`, `npm run lint`, `npm test` and `npm run build` pass (web: 51 tests,
about 95% coverage; core unchanged at 100%). Headless Chrome screenshots of the built app match
`prototypes/experience.html` for the navbar at 1440x800 (same height, name, nav and button
positions) and at the short and phone layouts. Empty Home and Experience pages switch by hash route.

Notes and changes from the plan:

- **Emotion** (decision 1): `jsxImportSource: "@emotion/react"` is set in `apps/web/tsconfig.json` and in the
  Vite React plugin. `tokens.ts` and `base-styles.ts` are applied with `Global` in `main.tsx`.
  `gutter-styles.ts` holds the shared side padding. `--gutter` is a token.
- **Fonts** (decision 4): `display=swap` in the single `<link>` in `index.html`. The hero prototype used
  `block`. Phase 5 still waits for `document.fonts.load`, and Phase 6 must re-run `fit()` on `fonts.ready`.
- **Stylesheet scope.** `tokens.ts` has the Experience page tokens plus the `--c-*` fills. The hero prototype
  is light only and has its own slightly different `--paper` and `--ink`. Phase 5 should check whether it
  needs to override them. Dark mode now applies to the hero too (the prototype had none).
  `data-theme` overrides from the Experience prototype were not ported (nothing in the site sets it).
- **One header for both pages.** The prototypes differ slightly (hero grid, 700px breakpoint, Experience flex,
  900px breakpoint). `SiteHeader` uses the Experience layout so the geometry is identical everywhere.
  Check against the hero in Phase 8. The active-link underline uses `var(--a, #fff)`: Phase 6 must set
  `--a` (role accent) on a wrapper that holds the header and the body, Phase 5 may set it for the hero.
- **Hero header.** Phase 5 renders `SiteHeaderContainer current="home"` inside the hero plate and does not
  use `PageLayout` (the hero has its own frame). `PageLayout` is for Experience and later pages.
- **Popover store is app level** (`common/store/contact-popover-store.ts`), allowed by the conventions
  because every page shares it. `SiteHeaderContainer` is the one place that calls
  `useContactPopoverEffect` and `useContactPopoverDismiss` (the "page view calls the effect" rule has no
  page for an app store). `copyPressed` carries the `Email`, so the reducer stays pure.
- **When the clipboard is unavailable** the popover selects the address (`copyStatus: "failed"`), as the prototype did.
- **Coming soon links** have no `href` (the prototype pointed at `#projects`, which the hash router would
  treat as an unknown route). They keep `aria-disabled` and the "Coming soon" title.
- **Routes** use React Router `lazy` (a `Component` loaded on demand), so the routes files stay `.ts`.
  `#/experience/:n` is registered and is read in Phase 6 with `parseRoleIndex`.
- **Scheduler** is a type with `after(delayMs, task)` that returns a cancel function, plus `createScheduler`.
- `eslint-plugin-react-hooks` installed without trouble (the Babel release problem is over). Try removing the
  `@babel/*` overrides from the root `package.json` in Phase 10.
- Headless Chrome cannot make a window narrower than about 500px, so the 390px check needs real device
  emulation in Phase 8.

Check (original): empty Home and Experience pages switch via hash routes; header matches the prototypes
at 390px and 1440px.

## Phase 4.5: Use yamin for discriminated unions

Added after Phase 4, when it turned out `@detaditya/yamin` was in the plan but unused.

- [x] `RoleEnd`, `LayoutPlacement`, `ContactChannel` (core) and `NavLink`, `ContactPopoverAction`,
      `ContactPopoverCommand` (web) are built with `Union`. Operators use `match` and `isX` instead of
      `switch` and `kind ===`.
- [x] Constructors replace object literals: `createOngoingEnd`, `createEndedAt`, `createAbsentPlacement`,
      `createHomePlacement`, `createHomeAndFullstackPlacement`. The specimen catalog (142 placements) was
      rewritten with them by a script and compared with the old data (all 71 specimens equal).
- [x] Tests updated. Core stays at 100%, web at about 95%.

Check: **done 2026-12-03.** typecheck, lint, tests and build pass.

Rules for later phases:

- **Values are `{ kind, payload }`.** Never build a union value by hand. Use the constructors.
- **Core units keep the `Union` object private** (`MACRO_CASE`) and expose constructors and selectors, so the
  abstraction barrier holds. `.kind` stays readable, so a `Record<Kind, ...>` selector still works.
- **Shell messages (actions, commands) export the object under the same name as the type**
  (`ContactPopoverAction.toggled()`), like `Option` and `Result`. They have no operators of their own.
  Every new page action and command union (hero, experience) should follow this.
- **Single-case error types stay plain objects** (`EmailError`, `RoleIndexError`, `CopyTextError`,
  `CopyEmailAddressError`): there is nothing to `match` on, and a `Result` already wraps them.
- **`NavLink` selectors** (`getNavLinkLabel`, `getNavLinkPage`, `getNavLinkHref` returning `Option`) replace
  field reads in the header.
- The Phase 5 hero state, action and command, and the Phase 6 experience ones, must use `Union` from the start.

## Phase 5: Home page (hero)

- [x] `hero-state.ts` (+ `heroReducer`): current stage, displayed title stage (lags by the
      500ms gate), `isLeaving`, `isSettled`, phase `intro | idle`.
- [x] `hero-action.ts`: `introStarted`, `stageEntered`, `titleSwapped`, `introFinished`,
      `skipRequested`, `stageChosen`, `replayPressed`.
- [x] `hero-command.ts`: `scheduleIntro`, `scheduleTitleSwap`, `cancelSchedule`.
- [x] `skip-intent.ts`: `parseSkipIntent` (forward keys `ArrowDown PageDown End Space Enter
      Escape`, wheel `deltaY > 0`, swipe up more than 24px) returning `Option`.
- [x] `use-hero-effect.ts`: commands to scheduler calls that dispatch actions. Start after
      `document.fonts.load('700 1em Cinzel')` or 1500ms timeout. Reduced motion: go straight to
      the terminal stage with nav enabled.
- [x] `use-skip-listeners.ts`: window `wheel`, `keydown`, `touchstart`, `touchmove`.
- [x] Components: `HeroPlate` (`data-stage`, specimen `<svg>`s with `toStyleVariables` and class
      flags), `HeroTitle` (`key={stage}` restarts the entrance animation), `StageBand` (six
      buttons coloured with `ACCENT_FILL_TOKEN`, `aria-current`, only focusable after the intro), `ReplayButton`, the `<defs>`
      sprite generated from catalog image sizes.
- [x] Styles: hero CSS ported verbatim into Emotion `css` blocks in `hero-styles.ts` (see answer 1). CSS owns all visuals and timing (`--out: 350ms`,
      `--gate: 500ms`, `calc(var(--gate) + var(--k) * 12ms)`, container-query mobile layout,
      `.s.fs.nfs-p` pinned rule).

Check: **done 2026-12-03.** typecheck, lint, tests and build pass (web: 139 tests, about 97% coverage). Driven in headless
Chrome with puppeteer-core (a throwaway script outside the repo): the hero at 1440x900 and 390x844 plays
Frontend, Backend and so on, ends on Fullstack, shows the replay button and the stage buttons; the navbar
measures exactly like the prototype at 1440px (header 60.8px, hire button 129.8x32.2). The skip, replay,
stage button and reduced motion paths are covered by `index.test.tsx` with a fake clock.

Notes and changes from the plan:

- **Files** (all under `home/pages/hero`): `units` (`hero-state`, `hero-action`, `hero-command`, `skip-input`, `skip-intent`),
  `hooks` (`use-hero-effect`, `use-skip-listeners`), `containers` (frame, title, band, replay), `components`
  (`hero-frame`, `hero-plate`, `hero-title`, `stage-band`, `hero-footer`, `replay-button`, each with its own `-styles.ts`).
  `hero.tsx` is only layout. Actions and commands are yamin unions (Phase 4.5 rules).
- **Phases of the hero** are `starting | playing | idle | still` (`still` is reduced motion: no intro, stage buttons on,
  no replay button). `is-settled` from the prototype was dropped: no CSS rule used it. The reducer holds the
  final stage id, so it needs no catalog. Stale actions are ignored by phase, and `cancelSchedule` is a command
  so the effect can cancel its pending timers.
- **`parseSkipIntent`** takes a `SkipInput` union (key, wheel, swipe) and returns `Option<SkipIntent>` with the
  `source`. The touch start position lives in the listener hook.
- **New shell unit `Display`** (`common/units/display.ts`, provided by `DisplayProvider`): reads reduced motion once
  and waits for the title font (`700 1em Cinzel`, 1500ms limit). Built in `main.tsx` like the scheduler.
- **No sprite.** Each specimen is an `<svg>` with one `<image>` (100% of the view box), instead of a shared `<defs>` sprite
  and `<use>`. Same pixels, and the catalog needs no sprite step. The vector symbols in the prototype sprite
  (magnifier, world, lens, database, spool, blocksigma, blockarrow) are not used by any specimen and were not ported.
- **`data-stage` is camelCase** (`aiNative`) in the CSS, as decided in Phase 2.
- **The hero stays a light plate** in dark mode (its frame sets `--paper`, `--ink`, `--mast`, `--pop` and
  `color-scheme: light`), because the specimens are lit for white paper. The prototype had no dark mode.
- **`base-styles` is now minimal.** The Experience type rules (body font, focus ring, link and button inherit) moved
  into `PageLayout`, so each page keeps its own prototype look. Phase 6 builds on `PageLayout`.
- **Two traps found, remember them in Phase 6:**
  1. Emotion reads any `label: value;` in a style string as a class label and deletes it. A custom property called
     `--fs-label` silently broke every rule after it. It is now `--fs-small`. Never name a property `...label`.
  2. A descendant rule like `button { font: inherit }` inside a component style beats a plain class such as
     `.hire`. The prototype rule had lower specificity. Wrap such resets in `:where(...)` (as `PageLayout` does) or drop them.
- **Left for Phase 8:** at 390px the hero header is 83.8px against 83.6px in the prototype and the hire button sits
  1.3px lower (the prototype uses a grid on that screen, `SiteHeader` uses flex wrap). The prototype file cannot
  show specimens when opened from `prototypes/` (no `img/` folder next to it), so compare specimens by serving it
  with the images, or compare the computed positions.

Check (original): side by side with `prototypes/hero-b.html`: sequence, timing, skip, replay, band,
reduced motion all match at 390px and 1440px.

## Phase 6: Experience page

- [x] Routes `#/experience` and `#/experience/:index`. Selected role read from the URL via
      `parseRoleIndex` (default 0), not copied into state. Selecting uses
      `navigate(..., { replace: true })`.
- [x] `experience-state.ts`: displayed role index, `isSwapping` (180ms fade), density
      `normal | compact | tight`. Matching actions and commands.
- [x] `use-experience-effect.ts`: swap delay through the scheduler (instant on first load and
      with reduced motion).
- [x] `use-detail-density.ts`: port `fit()`; measure `scrollHeight` vs `clientHeight` in a
      layout effect, on resize and `fonts.ready`; desktop only (`min-width: 900px` and
      `min-height: 540px`).
- [x] `use-arrow-navigation.ts`: ArrowUp/Left previous, ArrowDown/Right next.
- [x] Components: `RoleSelector` + `RoleButton` (company, years, mini timeline bar from
      `career-span`), `RoleDetail` (kind, title, org, dates, bullets, tools, key figures).
      `--a` accent from `ACCENT_TEXT_TOKEN`. Reset detail scroll to top on change.

Done 2026-12-04. Notes:
- `Stat` became its own core unit (`getStatFigure`, `getStatLabel`). `Display` gained `isSmallScreen` and `whenFontsReady`.
- `PageLayout` has an optional `accent` prop that sets `--a` (navbar underline follows the shown role).
- The role list highlight follows the shown role, so it flips with the 180ms fade, like the prototype.
- **Third trap:** in Emotion a nested selector that starts with `:` (such as `:where(button)`) is glued to the parent
  (`.css-x:where(button)`) and matches nothing. Write `& :where(button)`. This had silently disabled the `PageLayout` resets; fixed.
- Verified with puppeteer against the prototype at 1440x900, 1280x640, 1000x540 and 900x600: header, title, bullets, stats
  and role list boxes are identical, and the page never scrolls. At 500px the page scrolls normally.
- Port 4173 may be used by another app on this machine; `vite preview` then picks the next free port.

Check: no vertical page scroll at 1440×900 and 900×540; `#/experience/2` opens the third role;
arrow keys work; matches `prototypes/experience.html`.

## Phase 7: Tests to reach targets

- [x] Reducers (hero, experience, contact popover) and `skip-intent` as pure units.
- [x] Presentational components: props in, rendered output and `on*` calls out.
- [x] One render test per page view and container, with providers.
- [x] Effect hooks with a fake scheduler and plain-function use cases; assert dispatched actions.
- [x] `copy-text.clipboard.ts` with `navigator.clipboard` stubbed (boundary only).

Done 2026-12-04. Most items were covered while building each phase. Phase 7 added tests for the Experience
components (role button, selector, detail, layout), `use-detail-density` (jsdom has no layout, so `scrollHeight` and
`clientHeight` are stubbed per density class), `use-arrow-navigation` (edges, other keys, cleanup) and both route files.
Web app: 188 tests, 98.9% statements, 93.9% branches. Left uncovered on purpose: static Emotion style files
(`tokens.ts`, `base-styles.ts`, no logic) and a few null-ref guards.

Check: `npm test` passes, core 100%, web app at least 70%.

## Phase 8: Visual parity

- [x] `npm run build && npm run preview`. Compare with both prototypes at 390×844, 900×540,
      1440×900, light and dark, reduced motion on.
- [x] No em dashes in site text. No phone number in the built `dist` (grep). GitHub links use
      `deta-aditya`.

Done 2026-12-04. Notes:
- Compared with puppeteer and pixelmatch, prototypes served with their images, reduced motion on: hero and experience,
  light and dark, 390x844, 900x540 and 1440x900. All 12 shots differ by 0.00% from the prototypes.
- Two fixes came out of it: the hire button wrapper is now `display: flex` (the phone header was 3.2px too tall), and the
  hero page paints a white backdrop so dark mode shows no dark strip under the light plate. This also closed the 390px
  header gap logged in Phase 5.
- `dist` has no em dashes (only test guards in core mention one), no phone number, and the links are
  github.com/deta-aditya, linkedin.com/in/deta-aditya and youtube.com/@codebedrock.
- The animated hero (without reduced motion) was checked by eye in Phase 5, not by pixels.

## Phase 9: GitHub Pages hosting

- [x] `.github/workflows/deploy.yml`: on `push` to `master` and `workflow_dispatch`;
      permissions `contents: read`, `pages: write`, `id-token: write`; `concurrency: pages`.
      Build job: `actions/checkout`, `actions/setup-node` (Node 22, npm cache), `npm ci`,
      `npm run lint`, `npm test`, `npm run build`, `actions/upload-pages-artifact` with
      `path: apps/web/dist`. Deploy job: `actions/deploy-pages`, environment `github-pages`.
- [x] Optional `ci.yml`: lint, test, build on pull requests, no deploy.
- [ ] Commit `package-lock.json` (`npm ci` needs it).
- [ ] Owner action: GitHub Settings > Pages > Source = **GitHub Actions**.
- [x] Hash routes mean no `404.html` or rewrite needed. Relative `img/…` and `cv/…` paths work
      because the document URL is always `/`.

Written 2026-12-04. Notes:
- Node 24 in both workflows (the version used locally), and the build job also runs `typecheck`. `ci.yml` runs the same steps on pull requests.
- `package-lock.json` is in the working tree and holds the Linux bindings, and `npm ci --dry-run` passes. It still has to be committed.
- Asset paths are absolute (`/img/...`, `/cv/...`) because `base` is `/`, which is right for a user site.
- **Owner actions left:** commit and push, then Settings > Pages > Source = GitHub Actions.

Check: after merging to `master`, the workflow is green, https://deta-aditya.github.io serves
the new site, `#/experience/1` and the CV download work.

## Phase 10: Clean up

- [x] Delete `tools/prototype-build/` (including duplicate `img-src`).
- [x] Delete or keep `prototypes/` per decision 3.
- [x] Update `README.md` (run, test, deploy; no em dashes) and `CLAUDE.md` (new structure,
      conventions version, hero data now in `specimen-catalog.ts`).
- [x] Delete this file, or mark it done.

Done 2026-12-05. Notes:
- Deleted `tools/prototype-build/` (Python generators and `img-src`). It is still in git history.
- Decision 3: `prototypes/` is kept as the visual reference until the live site is verified. Delete it later if wanted.
- README and CLAUDE.md rewritten for the new structure, with the three Emotion traps. No em dashes.
- ESLint no longer ignores `tools/`. The root `@babel/*` overrides stay: removing them was not tested.
- This file is kept as the record of the port.
