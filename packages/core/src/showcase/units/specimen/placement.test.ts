import { describe, expect, it } from 'vitest'
import { toCssValues, type Placement } from './placement'

const makePlacement = (overrides: Partial<Placement> = {}): Placement => ({
  x: 79.12,
  y: 13.5,
  width: 18.86,
  rotation: -4,
  layer: 2,
  ...overrides,
})

describe('Placement', () => {
  describe('toCssValues', () => {
    it('writes the position as percentages, the rotation in degrees and the rest as plain numbers', () => {
      const placement = makePlacement()

      const css = toCssValues(placement)

      expect(css).toEqual({ x: '79.12%', y: '13.5%', width: '18.86', rotation: '-4deg', layer: '2' })
    })

    it('writes whole numbers without a decimal part', () => {
      const placement = makePlacement({ x: 86, y: 52, width: 68, rotation: 0, layer: 3 })

      const css = toCssValues(placement)

      expect(css).toEqual({ x: '86%', y: '52%', width: '68', rotation: '0deg', layer: '3' })
    })
  })
})
