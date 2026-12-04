import { describe, expect, it } from 'vitest'
import {
  getDurationLabel,
  getKindLabel,
  getOrgLine,
  getRoleAccent,
  getRoleEnd,
  getRoleHighlights,
  getRoleShortName,
  getRoleStart,
  getRoleStats,
  getRoleTitle,
  getSpanLabel,
  getToolsLabel,
  getYearsLabel,
  type Role,
} from './role'
import { createEndedAt, createOngoingEnd } from './role-end'

const makeRole = (overrides: Partial<Role> = {}): Role => ({
  shortName: 'Habilis',
  title: 'Back End Engineer',
  organization: 'PT Habilis Solutions Indonesia',
  place: 'Jakarta',
  employmentKind: 'partTime',
  start: { year: 2023, month: 8 },
  end: createEndedAt({ year: 2025, month: 1 }),
  durationLabel: 'About 1.5 years',
  accent: 'srv',
  highlights: ['Built back end services.', 'Integrated payments.'],
  tools: ['Node.js', 'TypeScript', 'PostgreSQL'],
  stats: [{ figure: '4', label: 'products built' }],
  ...overrides,
})

describe('Role', () => {
  describe('getRoleShortName', () => {
    it('returns the short company name', () => {
      expect(getRoleShortName(makeRole())).toBe('Habilis')
    })
  })

  describe('getRoleTitle', () => {
    it('returns the job title', () => {
      expect(getRoleTitle(makeRole())).toBe('Back End Engineer')
    })
  })

  describe('getRoleAccent', () => {
    it('returns the accent of the role', () => {
      expect(getRoleAccent(makeRole())).toBe('srv')
    })
  })

  describe('getRoleStart', () => {
    it('returns the first month worked', () => {
      expect(getRoleStart(makeRole())).toEqual({ year: 2023, month: 8 })
    })
  })

  describe('getRoleEnd', () => {
    it('returns how the role ends', () => {
      expect(getRoleEnd(makeRole())).toEqual(createEndedAt({ year: 2025, month: 1 }))
    })
  })

  describe('getRoleHighlights', () => {
    it('returns the highlights in order', () => {
      expect(getRoleHighlights(makeRole())).toEqual(['Built back end services.', 'Integrated payments.'])
    })
  })

  describe('getRoleStats', () => {
    it('returns the key figures in order', () => {
      expect(getRoleStats(makeRole())).toEqual([{ figure: '4', label: 'products built' }])
    })
  })

  describe('getOrgLine', () => {
    it('joins the organization and the place', () => {
      expect(getOrgLine(makeRole())).toBe('PT Habilis Solutions Indonesia, Jakarta')
    })
  })

  describe('getKindLabel', () => {
    it.each([
      ['partTime', 'Part time'],
      ['fullTime', 'Full time'],
    ] as const)('writes %s as %s', (employmentKind, label) => {
      expect(getKindLabel(makeRole({ employmentKind }))).toBe(label)
    })
  })

  describe('getSpanLabel', () => {
    it('writes the first and the last month worked', () => {
      expect(getSpanLabel(makeRole())).toBe('August 2023 to January 2025')
    })

    it('writes now for an ongoing role', () => {
      expect(getSpanLabel(makeRole({ end: createOngoingEnd() }))).toBe('August 2023 to now')
    })
  })

  describe('getYearsLabel', () => {
    it('writes the first and the last year', () => {
      expect(getYearsLabel(makeRole())).toBe('2023 to 2025')
    })

    it('writes now for an ongoing role', () => {
      expect(getYearsLabel(makeRole({ end: createOngoingEnd() }))).toBe('2023 to now')
    })
  })

  describe('getDurationLabel', () => {
    it('returns the hand written duration', () => {
      expect(getDurationLabel(makeRole())).toBe('About 1.5 years')
    })
  })

  describe('getToolsLabel', () => {
    it('joins the tools with commas', () => {
      expect(getToolsLabel(makeRole())).toBe('Node.js, TypeScript, PostgreSQL')
    })
  })
})
