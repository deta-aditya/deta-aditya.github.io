import { Union, type InferUnion } from '@detaditya/yamin'
import { getNextMonth, getYear, getYearMonthLabel, type YearMonth } from './year-month'

// --- Unit ---

/** How a role ends. `at` is the last month worked. An ongoing role has no end date yet. */
export type RoleEnd = InferUnion<typeof ROLE_END>

// --- Private ---

const ROLE_END = Union((data) => ({
  ongoing: null,
  ended: data<{ readonly at: YearMonth }>(),
}))

// --- Constructors ---

export const createOngoingEnd = (): RoleEnd => ROLE_END.ongoing()

export const createEndedAt = (at: YearMonth): RoleEnd => ROLE_END.ended({ at })

// --- Selectors ---

export const isOngoing = (end: RoleEnd): boolean => ROLE_END.isOngoing(end)

/** For example "January 2025", or "now" for an ongoing role. */
export const getEndLabel = (end: RoleEnd): string =>
  ROLE_END.match(end, { ongoing: () => 'now', ended: ({ at }) => getYearMonthLabel(at) })

/** For example "2025", or "now" for an ongoing role. */
export const getEndYearLabel = (end: RoleEnd): string =>
  ROLE_END.match(end, { ongoing: () => 'now', ended: ({ at }) => String(getYear(at)) })

/** The first month after the role, where a bar on a timeline stops. An ongoing role stops at `whenOngoing`. */
export const getEndMonthExclusive = (end: RoleEnd, whenOngoing: YearMonth): YearMonth =>
  ROLE_END.match(end, { ongoing: () => whenOngoing, ended: ({ at }) => getNextMonth(at) })
