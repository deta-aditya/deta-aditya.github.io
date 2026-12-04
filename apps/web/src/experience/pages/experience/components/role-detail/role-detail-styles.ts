import { css } from '@emotion/react'

export const wrapStyles = css`
  min-height: 0;
  display: grid;
  grid-template-rows: minmax(0, 1fr);

  &.swap .detail {
    opacity: 0;
    transform: translateY(0.4rem);
  }
`

export const detailStyles = css`
  min-height: 0;
  min-width: 0;
  overflow-y: auto;
  padding-right: 0.5rem;
  display: flex;
  flex-direction: column;
  transition:
    opacity 0.22s,
    transform 0.22s;

  .detail__kind {
    margin: 0 0 0.6rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 1rem;
    align-items: baseline;
    font: 700 0.82rem / 1 var(--font-caps);
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--a);
  }
  h2 {
    margin: 0;
    font: 500 clamp(1.7rem, 4.2vh + 0.7rem, 3rem) / 1.08 var(--font-caps);
    text-wrap: balance;
    border-bottom: 3px solid var(--a);
    padding-bottom: 0.7rem;
  }
  .detail__org {
    margin: 0.8rem 0 0;
    font-size: 1.2em;
    font-weight: 500;
  }
  .detail__when {
    margin: 0.15rem 0 0;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    flex-wrap: wrap;
    color: var(--mute);
    font-size: 0.95em;
  }
  .dot {
    width: 0.28rem;
    height: 0.28rem;
    border-radius: 50%;
    background: var(--a);
  }
  .detail__pts {
    margin: 1.1rem 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 0.6rem;
    max-width: 56rem;
  }
  .detail__pts li {
    position: relative;
    padding-left: 1.4rem;
  }
  .detail__pts li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.72em;
    width: 0.65rem;
    border-top: 2px solid var(--a);
  }
  .detail__tools {
    margin: 1rem 0 0;
    font-size: 0.9em;
    color: var(--mute);
    max-width: 56rem;
  }
  .detail__tools b {
    margin-right: 0.6rem;
    font: 700 0.68rem / 1 var(--font-caps);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .stats {
    list-style: none;
    margin: auto 0 0;
    padding: 1.1rem 0 0.3rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
    gap: 1rem 2rem;
    max-width: 56rem;
  }
  .stats li {
    display: grid;
    gap: 0.15rem;
    border-top: 1px solid var(--rule);
    padding-top: 0.7rem;
  }
  .stats b {
    font: 500 clamp(1.7rem, 4vh + 0.5rem, 2.6rem) / 1 var(--font-caps);
    color: var(--a);
  }
  .stats span {
    font-size: 0.85em;
    line-height: 1.25;
    color: var(--mute);
  }

  &.compact .stats {
    display: none;
  }
  &.tight {
    font-size: 0.92em;
  }
  &.tight .detail__pts {
    gap: 0.35rem;
    margin-top: 0.7rem;
  }

  @media (max-width: 899px), (max-height: 539px) {
    overflow: visible;
    h2 {
      font-size: 1.9rem;
    }
    .stats {
      margin-top: 1.2rem;
    }
  }
`
