import type { Ref } from 'react'
import type { DetailDensity } from '../../units/detail-density'
import { detailStyles, wrapStyles } from './role-detail-styles'

type KeyFigure = { figure: string; label: string }

type RoleDetailProps = {
  kindLabel: string
  title: string
  orgLine: string
  spanLabel: string
  durationLabel: string
  highlights: readonly string[]
  toolsLabel: string
  stats: readonly KeyFigure[]
  density: DetailDensity
  isSwapping: boolean
  /** The box whose height decides the density. */
  detailRef: Ref<HTMLDivElement>
}

const densityClassName = (density: DetailDensity): string => (density === 'normal' ? '' : ` ${densityClasses[density]}`)

const densityClasses: Readonly<Record<Exclude<DetailDensity, 'normal'>, string>> = {
  compact: 'compact',
  tight: 'compact tight',
}

/** The selected role: kind, title, employer, dates, highlights, tools and key figures. */
export const RoleDetail = ({
  kindLabel,
  title,
  orgLine,
  spanLabel,
  durationLabel,
  highlights,
  toolsLabel,
  stats,
  density,
  isSwapping,
  detailRef,
}: RoleDetailProps) => (
  <article css={wrapStyles} className={isSwapping ? 'swap' : undefined} aria-live="polite">
    <div css={detailStyles} className={`detail${densityClassName(density)}`} ref={detailRef}>
      <p className="detail__kind">{kindLabel}</p>
      <h2>{title}</h2>
      <p className="detail__org">{orgLine}</p>
      <p className="detail__when">
        <time>{spanLabel}</time>
        <span className="dot" />
        {durationLabel}
      </p>
      <ul className="detail__pts">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <p className="detail__tools">
        <b>Tools</b>
        {toolsLabel}
      </p>
      <ul className="stats">
        {stats.map((stat) => (
          <li key={stat.label}>
            <b>{stat.figure}</b>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>
    </div>
  </article>
)
