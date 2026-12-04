import { describe, expect, it } from 'vitest'
import {
  createEndedAt,
  createOngoingEnd,
  getEndLabel,
  getEndMonthExclusive,
  getEndYearLabel,
  isOngoing,
  type RoleEnd,
} from './role-end'

const ONGOING: RoleEnd = createOngoingEnd()
const ENDED: RoleEnd = createEndedAt({ year: 2025, month: 1 })
const ENDED_IN_DECEMBER: RoleEnd = createEndedAt({ year: 2020, month: 12 })

describe('RoleEnd', () => {
  describe('isOngoing', () => {
    it('is true for an ongoing role', () => {
      expect(isOngoing(ONGOING)).toBe(true)
    })

    it('is false for an ended role', () => {
      expect(isOngoing(ENDED)).toBe(false)
    })
  })

  describe('getEndLabel', () => {
    it('writes now for an ongoing role', () => {
      expect(getEndLabel(ONGOING)).toBe('now')
    })

    it('writes the last month worked for an ended role', () => {
      expect(getEndLabel(ENDED)).toBe('January 2025')
    })
  })

  describe('getEndYearLabel', () => {
    it('writes now for an ongoing role', () => {
      expect(getEndYearLabel(ONGOING)).toBe('now')
    })

    it('writes the year of the last month worked for an ended role', () => {
      expect(getEndYearLabel(ENDED)).toBe('2025')
    })
  })

  describe('getEndMonthExclusive', () => {
    it('returns the given month for an ongoing role', () => {
      expect(getEndMonthExclusive(ONGOING, { year: 2026, month: 11 })).toEqual({ year: 2026, month: 11 })
    })

    it('returns the month after the last month worked for an ended role', () => {
      expect(getEndMonthExclusive(ENDED, { year: 2026, month: 11 })).toEqual({ year: 2025, month: 2 })
    })

    it('rolls over to January when the last month worked is December', () => {
      expect(getEndMonthExclusive(ENDED_IN_DECEMBER, { year: 2026, month: 11 })).toEqual({ year: 2021, month: 1 })
    })
  })
})
