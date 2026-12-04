import { css } from '@emotion/react'

// Colour and type tokens. `--c-*` are the fixed brand fills (the hero band). The plain names
// (`--ui`, `--ai`, ...) are the page accents, which get lighter in dark mode so text stays readable.
export const tokens = css`
  :root {
    --paper: #ffffff;
    --ink: #11161d;
    --mute: #5b6470;
    --rule: #dfe3e8;
    --mast: #11161d;
    --sel: #f4f6f8;
    --pop: #ffffff;
    --pop-line: #11161d;

    --c-ui: #2f8cff;
    --c-srv: #e4513a;
    --c-ai: #ffc93c;
    --c-fn: #8b5cf6;
    --c-ar: #d8409d;
    --c-leaf: #2fae6a;

    --ui: #2f8cff;
    --srv: #e4513a;
    --ai: #e0a800;
    --fn: #8b5cf6;
    --ar: #d8409d;
    --leaf: #2fae6a;

    --font-caps: 'Cinzel', 'Trajan Pro', Georgia, serif;
    --font-text: 'EB Garamond', Georgia, 'Times New Roman', serif;
    --gutter: clamp(1rem, 4vw, 3.5rem);
    --ease: cubic-bezier(0.16, 0.84, 0.24, 1);
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --paper: #0f1319;
      --ink: #eceae4;
      --mute: #98a1ad;
      --rule: #263039;
      --mast: #070a0e;
      --sel: #18202a;
      --pop: #161c24;
      --pop-line: #eceae4;

      --ui: #5aa5ff;
      --srv: #f0705b;
      --ai: #f3c13a;
      --fn: #a88bfa;
      --ar: #e873b8;
      --leaf: #4cc98a;
      color-scheme: dark;
    }
  }
`
