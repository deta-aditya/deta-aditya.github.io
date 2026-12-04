import { css, keyframes } from '@emotion/react'

const fadeOut = keyframes`
  from { opacity: 1; transform: none; }
  to { opacity: 0; transform: translateY(-0.4rem); }
`
const inkOut = keyframes`
  from { clip-path: inset(-0.1em -0.1em -0.2em 0); opacity: 1; }
  to { clip-path: inset(-0.1em -0.1em -0.2em 100%); opacity: 0.2; }
`
const fade = keyframes`
  from { opacity: 0; transform: translateY(0.4rem); }
  to { opacity: 1; transform: none; }
`
const inkIn = keyframes`
  from { clip-path: inset(-0.1em 100% -0.2em 0); opacity: 0.2; }
  to { clip-path: inset(-0.1em -0.1em -0.2em 0); opacity: 1; }
`

export const overlayStyles = css`
  position: absolute;
  inset: 0;
  z-index: 5;
  display: grid;
  place-content: center start;
  justify-items: start;
  padding: 0 var(--pad-r) 0 var(--pad-l);
  text-align: left;
  pointer-events: none;

  .title {
    margin: 0;
    font-family: var(--font-caps);
    font-weight: 500;
    text-transform: uppercase;
    color: var(--ink);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }
  .stage {
    display: grid;
    justify-items: start;
    font-size: min(7.4cqw, 15cqh);
    min-height: 1.7em;
  }
  .word {
    display: block;
    white-space: nowrap;
    line-height: 1;
    letter-spacing: 0.03em;
    text-shadow: 0.03em 0.04em 0 color-mix(in srgb, var(--accent) 36%, var(--shadow));
  }
  .word__in {
    display: inline-block;
    font-size: calc(1em * var(--fit, 1));
    animation: ${inkIn} 900ms var(--ease) both;
  }
  .tail {
    display: block;
    margin-top: 0.02em;
    font-size: 0.56em;
    font-weight: 400;
    line-height: 1.1;
    letter-spacing: 0.07em;
    text-shadow: 0.04em 0.05em 0 color-mix(in srgb, var(--accent) 36%, var(--shadow));
  }
  .tail__in {
    display: inline-block;
    animation: ${inkIn} 900ms var(--ease) 140ms both;
  }
  .caption {
    margin: 1.1rem 0 0;
    max-width: 42cqw;
    min-height: 3.4em;
    font-family: var(--font-text);
    font-size: 3.1cqmin;
    font-weight: 500;
    line-height: 1.75;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .caption span {
    display: block;
    text-wrap: balance;
    animation: ${fade} 700ms var(--ease) both;
  }

  .is-leaving & .word__in,
  .is-leaving & .tail__in {
    animation: ${inkOut} 350ms ease-in both;
  }
  .is-leaving & .caption span {
    animation: ${fadeOut} 300ms ease-in both;
  }

  @media (max-width: 700px) {
    place-content: start;
    padding-top: 7cqw;
    .stage {
      font-size: min(12.2cqw, 17cqh);
    }
    .caption {
      font-size: 3.9cqmin;
      max-width: 86cqw;
    }
  }
`
