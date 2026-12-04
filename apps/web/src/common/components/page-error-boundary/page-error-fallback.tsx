import { css } from '@emotion/react'
import { gutterStyles } from '../../styles/gutter-styles'

const fallbackStyles = css`
  padding-block: 3rem;
  h1 {
    margin: 0 0 0.6rem;
    font: 500 1.6rem / 1.1 var(--font-caps);
  }
  p {
    margin: 0;
    color: var(--mute);
  }
`

/** Shown in place of a page that failed unexpectedly. The rest of the app keeps working. */
export const PageErrorFallback = () => (
  <main css={[fallbackStyles, gutterStyles]} role="alert">
    <h1>Something went wrong</h1>
    <p>Please reload the page. If it keeps happening, email me from the Hire me menu.</p>
  </main>
)
