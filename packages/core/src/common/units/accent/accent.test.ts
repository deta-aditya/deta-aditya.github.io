import { describe, expect, it } from 'vitest'
import { ACCENT_FILL_TOKEN, ACCENT_TEXT_TOKEN } from './accent'

describe('Accent', () => {
  describe('ACCENT_FILL_TOKEN', () => {
    it.each([
      ['ui', '--c-ui'],
      ['srv', '--c-srv'],
      ['ai', '--c-ai'],
      ['fn', '--c-fn'],
      ['ar', '--c-ar'],
      ['leaf', '--c-leaf'],
    ] as const)('maps the %s accent to %s', (accent, token) => {
      expect(ACCENT_FILL_TOKEN[accent]).toBe(token)
    })
  })

  describe('ACCENT_TEXT_TOKEN', () => {
    it.each([
      ['ui', '--ui'],
      ['srv', '--srv'],
      ['ai', '--ai'],
      ['fn', '--fn'],
      ['ar', '--ar'],
      ['leaf', '--leaf'],
    ] as const)('maps the %s accent to %s', (accent, token) => {
      expect(ACCENT_TEXT_TOKEN[accent]).toBe(token)
    })
  })
})
