import { css } from '@emotion/react'

export const roleStyles = css`
  width: 100%;
  display: grid;
  gap: 0.1rem;
  text-align: left;
  padding: 0.7rem 0.8rem 0.8rem 0.9rem;
  background: none;
  border: 0;
  border-left: 4px solid transparent;
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s;

  &:hover {
    background: var(--sel);
  }
  &[aria-pressed='true'] {
    background: var(--sel);
    border-left-color: var(--a);
  }
  &[aria-pressed='true'] .role__org {
    color: var(--a);
  }
  &:hover .role__bar,
  &[aria-pressed='true'] .role__bar {
    opacity: 1;
  }

  .role__org {
    font: 700 0.9rem / 1.2 var(--font-caps);
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .role__when {
    font-size: 0.9em;
    color: var(--mute);
    line-height: 1.25;
  }
  .role__track {
    position: relative;
    display: block;
    height: 0.45rem;
    margin-top: 0.5rem;
    background: var(--rule);
  }
  .role__bar {
    position: absolute;
    top: 0;
    bottom: 0;
    background: var(--a);
    opacity: 0.55;
    min-width: 4px;
    transition: opacity 0.15s;
  }

  @media (max-width: 899px), (max-height: 539px) {
    align-content: start;
    padding: 0.6rem 0.6rem 0.7rem 0.7rem;
    .role__org {
      font-size: 0.78rem;
      letter-spacing: 0.1em;
    }
  }
`
