import { css } from '@emotion/react'

export const replayStyles = css`
  padding: 0;
  border: 0;
  background: none;
  color: var(--ink-2);
  font: 600 var(--fs-small) / 1.2 var(--font-text);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: underline;
  text-underline-offset: 0.3em;
  cursor: pointer;
  &:hover {
    color: var(--ink);
  }
`
