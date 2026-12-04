import { css } from '@emotion/react'

// A thin band in the plate colour. Once assembled it shows all six colours, and after the intro
// it becomes six clickable segments.
export const bandStyles = css`
  position: relative;
  height: 0.5rem;
  background: var(--accent);
  z-index: 5;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      var(--c-ui) 0 16.667%,
      var(--c-srv) 16.667% 33.333%,
      var(--c-ai) 33.333% 50%,
      var(--c-fn) 50% 66.667%,
      var(--c-ar) 66.667% 83.333%,
      var(--c-leaf) 83.333% 100%
    );
    opacity: 0;
    transition: opacity 600ms ease;
  }
  [data-stage='fullstack'] &::after {
    opacity: 1;
  }

  &.is-nav {
    display: flex;
    background: var(--paper);
  }
  &.is-nav::after {
    display: none;
  }
  &:not(.is-nav) .band__seg {
    display: none;
  }

  .band__seg {
    position: relative;
    flex: 1 1 0;
    height: 100%;
    padding: 0;
    margin: 0;
    border: 0;
    border-radius: 0;
    background: var(--c);
    cursor: pointer;
    opacity: 0.4;
    transition: opacity 250ms ease;
  }
  .band__seg::before {
    content: '';
    position: absolute;
    inset: -8px 0;
  }
  .band__seg[aria-current='true'],
  .band__seg:hover,
  .band__seg:focus-visible,
  [data-stage='fullstack'] & .band__seg {
    opacity: 1;
  }
  .band__seg:focus-visible {
    outline: 2px solid #fff;
    outline-offset: -3px;
  }
  .band__seg::after {
    content: attr(data-label);
    position: absolute;
    left: 50%;
    top: calc(100% + 10px);
    transform: translateX(-50%);
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transition: opacity 150ms ease;
    font: 600 0.7rem / 1 var(--font-caps);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #fff;
    background: #11161d;
    padding: 0.45rem 0.6rem;
  }
  .band__seg:hover::after,
  .band__seg:focus-visible::after {
    opacity: 1;
  }
  @media (hover: none) {
    .band__seg::after {
      display: none;
    }
  }
`
