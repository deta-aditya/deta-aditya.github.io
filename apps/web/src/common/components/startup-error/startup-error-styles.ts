import { css } from '@emotion/react'

export const startupErrorStyles = css`
  padding: 2rem clamp(1rem, 4vw, 3.5rem);
  font-family: var(--font-text);
  color: var(--ink);

  h1 {
    margin: 0 0 0.6rem;
    font: 500 1.6rem / 1.2 var(--font-caps);
  }
`
