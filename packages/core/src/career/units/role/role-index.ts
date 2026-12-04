import { Result } from '@detaditya/gado'
import type { RoleIndexError } from './role-index-error'

// --- Unit ---

/** The position of a role in the catalog, counted from 0 for the newest role. */
export type RoleIndex = number & { readonly __brand: 'RoleIndex' }

// --- Private ---

const WHOLE_NUMBER = /^\d+$/

// The only place a plain number becomes a RoleIndex. Callers have already checked the range.
const toRoleIndex = (value: number): RoleIndex => value as RoleIndex

// --- Constructors ---

export const createFirstRoleIndex = (): RoleIndex => toRoleIndex(0)

/** Checks text from outside, such as a route parameter, against the number of roles. */
export const parseRoleIndex = (value: unknown, count: number): Result<RoleIndex, RoleIndexError> => {
  if (typeof value !== 'string' || !WHOLE_NUMBER.test(value)) return Result.err({ kind: 'notAnIndex' })

  const index = Number(value)
  if (index >= count) return Result.err({ kind: 'outOfRange' })

  return Result.ok(toRoleIndex(index))
}

// --- Transformers ---

/** The next role, or the same one at the end of the list. */
export const getNextRoleIndex = (index: RoleIndex, count: number): RoleIndex =>
  toRoleIndex(Math.min(index + 1, count - 1))

/** The previous role, or the same one at the start of the list. */
export const getPreviousRoleIndex = (index: RoleIndex): RoleIndex => toRoleIndex(Math.max(index - 1, 0))
