import { describe, expect, it } from 'vitest'
import { isFullstackStage } from './stage-id'

describe('StageId', () => {
  describe('isFullstackStage', () => {
    it('is true for the fullstack stage', () => {
      expect(isFullstackStage('fullstack')).toBe(true)
    })

    it.each(['frontend', 'backend', 'aiNative', 'functional', 'architecture'] as const)(
      'is false for the %s stage',
      (id) => {
        expect(isFullstackStage(id)).toBe(false)
      },
    )
  })
})
