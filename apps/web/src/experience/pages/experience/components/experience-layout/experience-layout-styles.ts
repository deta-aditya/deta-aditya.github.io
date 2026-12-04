import { css } from '@emotion/react'

export const layoutStyles = css`
  min-height: 0;
  display: grid;
  grid-template-columns: clamp(13rem, 20vw, 19rem) minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  padding-block: clamp(1rem, 3vh, 2.2rem);

  @media (max-width: 899px), (max-height: 539px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.2rem;
  }
`
