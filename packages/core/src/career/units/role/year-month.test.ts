import { describe, expect, it } from 'vitest'
import { getNextMonth, getYear, getYearMonthLabel, toMonthIndex } from './year-month'

describe('YearMonth', () => {
  describe('getYear', () => {
    it('returns the year', () => {
      expect(getYear({ year: 2024, month: 8 })).toBe(2024)
    })
  })

  describe('toMonthIndex', () => {
    it('counts January of a year as twelve times the year', () => {
      expect(toMonthIndex({ year: 2019, month: 1 })).toBe(24228)
    })

    it('counts one more for each following month', () => {
      expect(toMonthIndex({ year: 2019, month: 7 })).toBe(24234)
    })

    it('makes the distance between two months a subtraction', () => {
      const distance = toMonthIndex({ year: 2026, month: 11 }) - toMonthIndex({ year: 2019, month: 7 })

      expect(distance).toBe(88)
    })
  })

  describe('getYearMonthLabel', () => {
    it.each([
      [1, 'January 2025'],
      [2, 'February 2025'],
      [3, 'March 2025'],
      [4, 'April 2025'],
      [5, 'May 2025'],
      [6, 'June 2025'],
      [7, 'July 2025'],
      [8, 'August 2025'],
      [9, 'September 2025'],
      [10, 'October 2025'],
      [11, 'November 2025'],
      [12, 'December 2025'],
    ] as const)('writes month %i as %s', (month, label) => {
      expect(getYearMonthLabel({ year: 2025, month })).toBe(label)
    })
  })

  describe('getNextMonth', () => {
    it.each([
      [1, { year: 2025, month: 2 }],
      [6, { year: 2025, month: 7 }],
      [11, { year: 2025, month: 12 }],
    ] as const)('moves month %i to the next month of the same year', (month, expected) => {
      expect(getNextMonth({ year: 2025, month })).toEqual(expected)
    })

    it('moves December to January of the next year', () => {
      expect(getNextMonth({ year: 2025, month: 12 })).toEqual({ year: 2026, month: 1 })
    })
  })
})
