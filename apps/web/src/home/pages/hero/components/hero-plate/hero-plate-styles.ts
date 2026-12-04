import { css } from '@emotion/react'

// The plate holds the collage. Every specimen sits at a spot given by custom properties, and the
// stylesheet decides which specimens show and where, from the `data-stage` of the page. Handoff:
// leavers fade out in --out (350ms), arrivals wait --gate (500ms) plus their own step.
export const plateStyles = css`
  position: relative;
  aspect-ratio: 2 / 1;
  width: min(100%, 1600px, calc((100svh - 6rem) * 2));
  min-width: min(100%, 44rem);
  margin-inline: auto;
  container-type: size;
  overflow: hidden;
  background: var(--paper);

  .s {
    position: absolute;
    left: var(--x);
    top: var(--y);
    width: calc(var(--w) * 1cqmin);
    height: auto;
    --x: var(--lx);
    --y: var(--ly);
    --w: var(--lw);
    --r: var(--lr);
    --fx: var(--lfx);
    --fy: var(--lfy);
    --fw: var(--lfw);
    --fr: var(--lfr);
    --z: var(--lz);
    --fz: var(--lfz);
    z-index: var(--z);
    overflow: visible;
    opacity: 0;
    pointer-events: none;
    filter: drop-shadow(0.2rem 0.45rem 0.4rem rgba(16, 21, 28, 0.2));
    transform: translate(-50%, -50%) rotate(var(--r)) scale(0.86);
    --out: 350ms;
    --gate: 500ms;
    transition:
      left 900ms var(--ease),
      top 900ms var(--ease),
      width 900ms var(--ease),
      transform 900ms var(--ease),
      opacity var(--out) ease;
    transition-delay: 0ms;
  }
  .s.p-only {
    display: none;
  }

  [data-stage='frontend'] & .s--fe,
  [data-stage='backend'] & .s--be,
  [data-stage='aiNative'] & .s--ai,
  [data-stage='functional'] & .s--fn,
  [data-stage='architecture'] & .s--ar {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(var(--r)) scale(1);
    transition-duration: 900ms, 900ms, 900ms, 900ms, 500ms;
    transition-delay: calc(var(--gate) + var(--k) * 12ms);
  }
  [data-stage='fullstack'] & .s.fs {
    transition-duration: 900ms, 900ms, 900ms, 900ms, 500ms;
    transition-delay: calc(var(--gate) + var(--kf) * 12ms);
    left: var(--fx);
    top: var(--fy);
    width: calc(var(--fw) * 1cqmin);
    opacity: 1;
    transform: translate(-50%, -50%) rotate(var(--fr)) scale(1);
    z-index: var(--fz);
  }

  @media (max-width: 700px) {
    aspect-ratio: 100 / 128;
    width: min(100%, 32rem);
    min-width: 0;

    .s {
      --x: var(--px);
      --y: var(--py);
      --w: var(--pw);
      --r: var(--pr);
      --fx: var(--pfx);
      --fy: var(--pfy);
      --fw: var(--pfw);
      --fr: var(--pfr);
      --z: var(--pz);
      --fz: var(--pfz);
    }
    .s.no-p,
    .s.l-only {
      display: none;
    }
    .s.p-only {
      display: block;
    }
    /* No fullstack spot on phones: fade out in place. Without the pinned geometry the undefined
       --fx/--fy/--fw/--fr make left/top/width/transform fall back to defaults and the specimen
       jumps to the top-left corner while it fades. */
    [data-stage='fullstack'] & .s.fs.nfs-p {
      left: var(--x);
      top: var(--y);
      width: calc(var(--w) * 1cqmin);
      transform: translate(-50%, -50%) rotate(var(--r)) scale(1);
      z-index: var(--z);
      opacity: 0;
      transition-delay: 0ms;
      transition-duration: 900ms, 900ms, 900ms, 900ms, var(--out);
    }
  }
`
