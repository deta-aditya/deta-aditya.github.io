import type { RoleIndex } from '@deta-aditya/core'
import type { CSSProperties } from 'react'
import { roleStyles } from './role-button-styles'

/** What one entry of the role list shows. */
export type RoleItem = {
  index: RoleIndex
  shortName: string
  yearsLabel: string
  /** For example "69.32%". */
  barLeft: string
  barWidth: string
  /** A CSS colour, such as `var(--fn)`. */
  accent: string
  isSelected: boolean
}

type RoleButtonProps = {
  role: RoleItem
  onSelect: (index: RoleIndex) => void
}

const cssVariable = (name: string, value: string): CSSProperties => {
  const variables: Record<string, string> = { [name]: value }
  return variables as CSSProperties
}

const barStyle = (left: string, width: string): CSSProperties => {
  const style: Record<string, string> = { left, width }
  return style as CSSProperties
}

/** One role in the list, with its years and a mini timeline bar. */
export const RoleButton = ({ role, onSelect }: RoleButtonProps) => (
  <button
    css={roleStyles}
    type="button"
    aria-pressed={role.isSelected}
    style={cssVariable('--a', role.accent)}
    onClick={() => onSelect(role.index)}
  >
    <span className="role__org">{role.shortName}</span>
    <span className="role__when">{role.yearsLabel}</span>
    <span className="role__track" aria-hidden="true">
      <span className="role__bar" style={barStyle(role.barLeft, role.barWidth)} />
    </span>
  </button>
)
