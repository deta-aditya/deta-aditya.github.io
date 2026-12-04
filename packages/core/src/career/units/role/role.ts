import type { Accent } from '../../../common'
import { EMPLOYMENT_KIND_LABEL, type EmploymentKind } from './employment-kind'
import { getEndLabel, getEndYearLabel, type RoleEnd } from './role-end'
import type { Stat } from './stat'
import { getYear, getYearMonthLabel, type YearMonth } from './year-month'

// --- Unit ---

/**
 * One job. `shortName` is the company name used in the role list. `durationLabel` is written
 * by hand, for example "About 1.5 years", because rounding it by code would read oddly.
 */
export type Role = {
  readonly shortName: string
  readonly title: string
  readonly organization: string
  readonly place: string
  readonly employmentKind: EmploymentKind
  readonly start: YearMonth
  readonly end: RoleEnd
  readonly durationLabel: string
  readonly accent: Accent
  readonly highlights: readonly string[]
  readonly tools: readonly string[]
  readonly stats: readonly Stat[]
}

// --- Selectors ---

export const getRoleShortName = (role: Role): string => role.shortName

export const getRoleTitle = (role: Role): string => role.title

export const getRoleAccent = (role: Role): Accent => role.accent

export const getRoleStart = (role: Role): YearMonth => role.start

export const getRoleEnd = (role: Role): RoleEnd => role.end

export const getRoleHighlights = (role: Role): readonly string[] => role.highlights

export const getRoleStats = (role: Role): readonly Stat[] => role.stats

/** For example "PT Finaccel Finance Indonesia (Kredivo), Jakarta". */
export const getOrgLine = (role: Role): string => `${role.organization}, ${role.place}`

/** "Full time" or "Part time". */
export const getKindLabel = (role: Role): string => EMPLOYMENT_KIND_LABEL[role.employmentKind]

/** For example "August 2024 to now". */
export const getSpanLabel = (role: Role): string => `${getYearMonthLabel(role.start)} to ${getEndLabel(role.end)}`

/** For example "2024 to now". */
export const getYearsLabel = (role: Role): string => `${getYear(role.start)} to ${getEndYearLabel(role.end)}`

/** For example "Over 2 years". */
export const getDurationLabel = (role: Role): string => role.durationLabel

/** For example "React, TypeScript, Go". */
export const getToolsLabel = (role: Role): string => role.tools.join(', ')
