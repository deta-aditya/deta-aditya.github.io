import type { CSSProperties } from 'react'
import { overlayStyles } from './hero-title-styles'

type HeroTitleProps = {
  /** What a screen reader says. The animated words are hidden from it. */
  accessibleTitle: string
  /** Changes with every stage, so the entrance animation plays again. */
  stageKey: string
  word: string
  wordFit: number
  tail: string
  caption: string
}

const fitVariable = (fit: number): CSSProperties => {
  const variables: Record<string, string> = { '--fit': String(fit) }
  return variables as CSSProperties
}

/** The big stage word, its tail and the caption, over the collage. */
export const HeroTitle = ({ accessibleTitle, stageKey, word, wordFit, tail, caption }: HeroTitleProps) => (
  <div css={overlayStyles}>
    <h1 className="title">
      <span className="sr-only">{accessibleTitle}</span>
      <span className="stage" aria-hidden="true">
        <span className="word">
          <span key={stageKey} className="word__in" style={fitVariable(wordFit)}>
            {word}
          </span>
        </span>
        <span className="tail">
          <span key={stageKey} className="tail__in">
            {tail}
          </span>
        </span>
      </span>
    </h1>
    <p className="caption" aria-hidden="true">
      <span key={stageKey}>{caption}</span>
    </p>
  </div>
)
