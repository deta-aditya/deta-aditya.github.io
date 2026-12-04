import { css } from '@emotion/react'

export const headerStyles = css`
  background: var(--mast);
  color: #fff;
  font-family: var(--font-caps);
  position: relative;
  z-index: 30;
`

export const rowStyles = css`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding-block: 0.7rem;
  @media (max-width: 899px), (max-height: 539px) {
    flex-wrap: wrap;
    row-gap: 0.4rem;
  }
`

export const nameStyles = css`
  margin: 0;
  font-size: clamp(1.05rem, 2.4vw, 1.6rem);
  line-height: 1.5;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
  b {
    font-weight: 900;
  }
  span {
    font-weight: 400;
    margin-left: 0.4em;
  }
`

export const navStyles = css`
  display: flex;
  gap: clamp(1rem, 2.4vw, 2.2rem);
  margin-inline: auto;
  overflow-x: auto;
  scrollbar-width: none;
  a {
    font-size: clamp(0.62rem, 1.1vw, 0.85rem);
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    text-decoration: none;
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.7);
    padding-block: 0.4rem;
    border-bottom: 2px solid transparent;
    white-space: nowrap;
  }
  a:hover {
    color: #fff;
  }
  a[aria-current='page'] {
    color: #fff;
    border-bottom-color: var(--a, #fff);
  }
  a[aria-disabled='true'] {
    opacity: 0.45;
    cursor: default;
  }
  @media (max-width: 899px), (max-height: 539px) {
    order: 3;
    flex-basis: 100%;
    margin: 0;
  }
`

export const hireSlotStyles = css`
  @media (max-width: 899px), (max-height: 539px) {
    margin-left: auto;
  }
`
