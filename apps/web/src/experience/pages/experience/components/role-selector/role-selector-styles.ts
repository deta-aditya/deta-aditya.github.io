import { css } from '@emotion/react'

export const sideStyles = css`
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  h1 {
    margin: 0;
    font: 500 clamp(1.5rem, 3.6vh + 0.5rem, 2.4rem) / 1 var(--font-caps);
  }
  .eyebrow {
    margin: 0.5rem 0 0;
    font: 600 0.74rem / 1.2 var(--font-caps);
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--mute);
  }
  .cvlink {
    margin-top: 0.9rem;
    display: flex;
    width: 100%;
    justify-content: center;
    align-items: center;
    gap: 0.5em;
    padding: 0.75em 1em;
    border: 2px solid var(--ink);
    color: var(--ink);
    text-decoration: none;
    font: 700 0.8rem / 1 var(--font-caps);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    transition:
      background-color 0.15s,
      color 0.15s;
  }
  .cvlink:hover,
  .cvlink:focus-visible {
    background: var(--ink);
    color: var(--paper);
  }
  .roles {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.2rem;
    min-height: 0;
    overflow-y: auto;
  }

  @media (max-width: 899px), (max-height: 539px) {
    flex: none;
    height: auto;
    min-height: auto;
    .roles {
      display: flex;
      flex-wrap: wrap;
      overflow: visible;
      gap: 0.4rem;
      flex: none;
      height: auto;
      min-height: auto;
    }
    .roles li {
      flex: 1 1 6.4rem;
      min-width: 0;
      display: flex;
    }
  }
`
