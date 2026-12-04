import { Option } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import {
  createAbsentPlacement,
  createHomeAndFullstackPlacement,
  createHomePlacement,
  getFullstackPlacement,
  getHomePlacement,
  isPlaced,
  type LayoutPlacement,
} from './layout-placement'
import type { Placement } from './placement'

const HOME: Placement = { x: 10, y: 20, width: 30, rotation: 0, layer: 2 }
const FULLSTACK: Placement = { x: 40, y: 50, width: 15, rotation: -4, layer: 1 }

const ABSENT: LayoutPlacement = createAbsentPlacement()
const HOME_ONLY: LayoutPlacement = createHomePlacement(HOME)
const BOTH: LayoutPlacement = createHomeAndFullstackPlacement(HOME, FULLSTACK)

describe('LayoutPlacement', () => {
  describe('isPlaced', () => {
    it.each([
      ['is false when absent', ABSENT, false],
      ['is true with a home spot', HOME_ONLY, true],
      ['is true with a home and a fullstack spot', BOTH, true],
    ])('%s', (_, layoutPlacement, expected) => {
      expect(isPlaced(layoutPlacement)).toBe(expected)
    })
  })

  describe('getHomePlacement', () => {
    it('returns none when absent', () => {
      expect(getHomePlacement(ABSENT)).toEqual(Option.none())
    })

    it('returns the home spot', () => {
      expect(getHomePlacement(HOME_ONLY)).toEqual(Option.some(HOME))
    })

    it('returns the home spot when there is also a fullstack spot', () => {
      expect(getHomePlacement(BOTH)).toEqual(Option.some(HOME))
    })
  })

  describe('getFullstackPlacement', () => {
    it('returns none when absent', () => {
      expect(getFullstackPlacement(ABSENT)).toEqual(Option.none())
    })

    it('returns none with only a home spot', () => {
      expect(getFullstackPlacement(HOME_ONLY)).toEqual(Option.none())
    })

    it('returns the fullstack spot', () => {
      expect(getFullstackPlacement(BOTH)).toEqual(Option.some(FULLSTACK))
    })
  })
})
