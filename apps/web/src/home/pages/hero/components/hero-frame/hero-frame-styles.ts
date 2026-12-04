import { css } from '@emotion/react'

// Registered so the plate colour can interpolate between stages.
export const accentProperty = css`
  @property --accent {
    syntax: '<color>';
    inherits: true;
    initial-value: #2fae6a;
  }
`

export const frameStyles = css`
  /* The hero is a light plate in both colour schemes: the specimens are lit for white paper. */
  --paper: #ffffff;
  --ink: #10151c;
  --ink-2: #4b5560;
  --shadow: #dce0e4;
  --mast: #10151c;
  --mute: #5b6470;
  --pop: #ffffff;
  --pop-line: #11161d;
  color-scheme: light;

  --fs-body: clamp(1.02rem, 1.4vw, 1.18rem);
  --fs-small: 0.8rem;
  --space-2: 1rem;
  --space-3: clamp(1.25rem, 3vw, 2.25rem);
  --pad-l: max(var(--gutter), env(safe-area-inset-left, 0px));
  --pad-r: max(var(--gutter), env(safe-area-inset-right, 0px));
  --accent: var(--c-leaf);
  /* The navbar underlines the current page in the plate colour. */
  --a: var(--accent);

  position: relative;
  min-height: 100%;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-text);
  transition: --accent 600ms var(--ease);

  &[data-stage='frontend'] {
    --accent: var(--c-ui);
  }
  &[data-stage='backend'] {
    --accent: var(--c-srv);
  }
  &[data-stage='aiNative'] {
    --accent: var(--c-ai);
  }
  &[data-stage='functional'] {
    --accent: var(--c-fn);
  }
  &[data-stage='architecture'] {
    --accent: var(--c-ar);
  }
  &[data-stage='fullstack'] {
    --accent: var(--c-leaf);
  }

  ::selection {
    background: var(--ink);
    color: var(--paper);
  }
  a:focus-visible,
  button:focus-visible {
    outline: 3px solid var(--c-ui);
    outline-offset: 3px;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`

// The plate can end a little above the bottom of the window. The page behind it stays white, so
// the dark colour scheme does not show a dark strip under the light plate.
export const pageStyles = css`
  display: block;
  min-height: 100%;
  background: #ffffff;
`
