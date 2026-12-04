import { css } from '@emotion/react'

// Side padding shared by the navbar and every page body, so they line up. Respects phone notches.
export const gutterStyles = css`
  padding-left: max(var(--gutter), env(safe-area-inset-left, 0px));
  padding-right: max(var(--gutter), env(safe-area-inset-right, 0px));
`
