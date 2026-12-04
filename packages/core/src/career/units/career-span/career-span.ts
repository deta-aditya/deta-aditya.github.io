import { getEndMonthExclusive, getRoleEnd, getRoleStart, toMonthIndex, type Role, type YearMonth } from '../role'

// --- Unit ---

/** Where a role's bar sits on the career timeline, as percentages of the timeline. */
export type CareerSpan = {
  readonly startPercent: number
  readonly widthPercent: number
}

// --- Private ---

const AXIS_START: YearMonth = { year: 2019, month: 7 }

// An ongoing role runs up to this month, so its bar ends at the right edge.
const AXIS_END: YearMonth = { year: 2026, month: 11 }

const toPercent = (yearMonth: YearMonth): number =>
  ((toMonthIndex(yearMonth) - toMonthIndex(AXIS_START)) / (toMonthIndex(AXIS_END) - toMonthIndex(AXIS_START))) * 100

// --- Constructors ---

export const createCareerSpan = (role: Role): CareerSpan => {
  const startPercent = toPercent(getRoleStart(role))
  const endPercent = toPercent(getEndMonthExclusive(getRoleEnd(role), AXIS_END))

  return { startPercent, widthPercent: endPercent - startPercent }
}

// --- Selectors ---

/** The CSS `left` of the bar, for example "69.32%". */
export const getLeftCss = (span: CareerSpan): string => `${span.startPercent.toFixed(2)}%`

/** The CSS `width` of the bar, for example "30.68%". */
export const getWidthCss = (span: CareerSpan): string => `${span.widthPercent.toFixed(2)}%`
