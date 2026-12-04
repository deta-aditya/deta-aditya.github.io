import { Option } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import { createRoleCatalog, getRoleShortName, type Role } from '../role'
import { createCareerSpan, getLeftCss, getWidthCss } from './career-span'

const makeRoleNamed = (shortName: string): Role =>
  Option.fromNullable(createRoleCatalog().find((role) => getRoleShortName(role) === shortName)).getOrThrow()

describe('CareerSpan', () => {
  describe('createCareerSpan', () => {
    it.each([
      ['Kredivo', '69.32%', '30.68%'],
      ['Habilis', '55.68%', '20.45%'],
      ['Tokopedia', '27.27%', '43.18%'],
      ['Livein.id', '18.18%', '5.68%'],
      ['Procura', '0.00%', '20.45%'],
    ])('puts the %s bar at left %s with width %s', (shortName, left, width) => {
      const span = createCareerSpan(makeRoleNamed(shortName))

      expect([getLeftCss(span), getWidthCss(span)]).toEqual([left, width])
    })

    it('ends the bar of an ongoing role at the right edge of the timeline', () => {
      const span = createCareerSpan(makeRoleNamed('Kredivo'))

      expect(span.startPercent + span.widthPercent).toBe(100)
    })
  })

  describe('getLeftCss', () => {
    it('writes the start with two decimals and a percent sign', () => {
      expect(getLeftCss({ startPercent: 18.181818, widthPercent: 5 })).toBe('18.18%')
    })
  })

  describe('getWidthCss', () => {
    it('writes the width with two decimals and a percent sign', () => {
      expect(getWidthCss({ startPercent: 0, widthPercent: 5.681818 })).toBe('5.68%')
    })
  })
})
