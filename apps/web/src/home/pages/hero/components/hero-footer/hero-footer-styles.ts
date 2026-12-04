import { css } from '@emotion/react'

export const baseStyles = css`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-2) 2rem;
  padding: var(--space-2) var(--pad-r) var(--space-3) var(--pad-l);

  .spec {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem 2.5rem;
    margin: 0;
  }
  .spec div {
    min-width: 0;
  }
  .spec dt {
    margin: 0 0 0.2rem;
    font-size: var(--fs-small);
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--ink-2);
  }
  .spec dd {
    margin: 0;
    font-size: var(--fs-body);
    font-weight: 500;
    line-height: 1.3;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.4rem 1.6rem;
  }
  .links a {
    color: var(--ink);
    font-size: var(--fs-body);
    font-weight: 600;
    font-style: italic;
    text-decoration: underline;
    text-decoration-color: var(--c-leaf);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.25em;
  }
  .links a:hover {
    text-decoration-color: var(--ink);
  }
`
