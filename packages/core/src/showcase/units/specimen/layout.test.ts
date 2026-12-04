import { describe, expect, it } from 'vitest'
import { LAYOUT_PREFIX } from './layout'

describe('Layout', () => {
  describe('LAYOUT_PREFIX', () => {
    it.each([
      ['landscape', 'l'],
      ['portrait', 'p'],
    ] as const)('maps the %s layout to %s', (layout, prefix) => {
      expect(LAYOUT_PREFIX[layout]).toBe(prefix)
    })
  })
})
