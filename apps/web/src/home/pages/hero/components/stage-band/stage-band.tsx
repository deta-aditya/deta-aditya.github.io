import type { CSSProperties } from 'react'
import type { StageId } from '@deta-aditya/core'
import { bandStyles } from './stage-band-styles'

type BandSegment = {
  id: StageId
  label: string
  /** A CSS colour, such as `var(--c-ui)`. */
  fill: string
}

type StageBandProps = {
  segments: readonly BandSegment[]
  currentId: StageId
  isNavigable: boolean
  onChoose: (id: StageId) => void
}

const fillVariable = (fill: string): CSSProperties => {
  const variables: Record<string, string> = { '--c': fill }
  return variables as CSSProperties
}

/** The colour band under the navbar. After the intro each segment jumps to its stage. */
export const StageBand = ({ segments, currentId, isNavigable, onChoose }: StageBandProps) => (
  <nav css={bandStyles} className={isNavigable ? 'is-nav' : undefined} aria-label="Jump to stage">
    {segments.map((segment) => (
      <button
        key={segment.id}
        type="button"
        className="band__seg"
        data-label={segment.label}
        aria-label={segment.label}
        aria-current={segment.id === currentId ? 'true' : undefined}
        tabIndex={isNavigable ? 0 : -1}
        style={fillVariable(segment.fill)}
        onClick={() => onChoose(segment.id)}
      />
    ))}
  </nav>
)
