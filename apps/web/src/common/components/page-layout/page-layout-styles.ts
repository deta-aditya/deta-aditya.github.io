import { css } from '@emotion/react'

export const appStyles = css`
  min-height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  font: 400 clamp(1.05rem, 1.55vh + 0.35rem, 1.3rem) / 1.5 var(--font-text);
  -webkit-font-smoothing: antialiased;

  & :where(a) {
    color: inherit;
  }
  & :where(button) {
    font: inherit;
    color: inherit;
  }
  & :where(:focus-visible) {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
  }

  /* Desktop: the page fits one screen and never scrolls. */
  @media (min-width: 900px) and (min-height: 540px) {
    height: 100%;
    overflow: hidden;
  }
`
