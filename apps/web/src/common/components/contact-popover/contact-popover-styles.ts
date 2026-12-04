import { css } from '@emotion/react'

export const wrapStyles = css`
  position: relative;
  display: flex;
`

export const hireStyles = css`
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.85);
  padding: 0.55em 1.1em;
  font: 600 clamp(0.62rem, 1.3vw, 0.9rem) / 1 var(--font-caps);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #fff;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
  white-space: nowrap;
  &:hover,
  &[aria-expanded='true'] {
    background: #fff;
    color: #11161d;
  }
`

export const popStyles = css`
  position: absolute;
  right: 0;
  top: calc(100% + 0.7rem);
  width: min(22rem, calc(100vw - 32px));
  background: var(--pop);
  color: var(--ink);
  border: 1px solid var(--pop-line);
  padding: 1.1rem 1.2rem 1.2rem;
  font-family: var(--font-text);
  font-size: 1.05rem;
  line-height: 1.5;
  text-transform: none;
  letter-spacing: normal;
  box-shadow: 0 0.8rem 2rem rgba(0, 0, 0, 0.25);
  &[hidden] {
    display: none;
  }
  h2 {
    margin: 0 0 0.6rem;
    font: 600 0.75rem / 1.2 var(--font-caps);
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--mute);
  }
  p {
    margin: 0 0 0.4rem;
    overflow-wrap: anywhere;
  }
  a {
    color: var(--ink);
  }
`

export const emailStyles = css`
  font-size: 1.2rem;
  user-select: all;
`

export const rowStyles = css`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.8rem;
  flex-wrap: wrap;
`

export const copyStyles = css`
  font: 600 0.72rem / 1 var(--font-caps);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 0.7em 1.1em;
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--ink);
  cursor: pointer;
  &:hover {
    background: var(--ink);
    color: var(--paper);
  }
`

export const cvStyles = css`
  margin-top: 0.8rem;
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
  padding: 0.75em 1em;
  border: 1px solid var(--ink);
  color: var(--ink) !important;
  text-decoration: none;
  font: 700 0.8rem / 1 var(--font-caps);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition:
    background-color 0.15s,
    color 0.15s;
  &:hover,
  &:focus-visible {
    background: var(--ink);
    color: var(--paper) !important;
  }
`
