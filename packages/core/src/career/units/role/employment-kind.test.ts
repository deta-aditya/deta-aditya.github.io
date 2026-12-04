import { describe, expect, it } from 'vitest'
import { EMPLOYMENT_KIND_LABEL } from './employment-kind'

describe('EmploymentKind', () => {
  describe('EMPLOYMENT_KIND_LABEL', () => {
    it.each([
      ['fullTime', 'Full time'],
      ['partTime', 'Part time'],
    ] as const)('maps %s to %s', (kind, label) => {
      expect(EMPLOYMENT_KIND_LABEL[kind]).toBe(label)
    })
  })
})
