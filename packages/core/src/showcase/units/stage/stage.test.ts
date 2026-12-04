import { describe, expect, it } from 'vitest'
import {
  getStageAccent,
  getStageCaption,
  getStageHoldMs,
  getStageId,
  getStageLabel,
  getStageTail,
  getStageWord,
  getStageWordFit,
  type Stage,
} from './stage'

const makeStage = (overrides: Partial<Stage> = {}): Stage => ({
  id: 'functional',
  label: 'Functional',
  word: 'Functional',
  tail: 'Programmer',
  caption: 'Pure functions, immutable data, composition',
  holdMs: 2500,
  wordFit: 0.86,
  accent: 'fn',
  ...overrides,
})

describe('Stage', () => {
  describe('getStageId', () => {
    it('returns the id of the stage', () => {
      expect(getStageId(makeStage({ id: 'backend' }))).toBe('backend')
    })
  })

  describe('getStageLabel', () => {
    it('returns the label shown on the stage band', () => {
      expect(getStageLabel(makeStage({ label: 'AI-native' }))).toBe('AI-native')
    })
  })

  describe('getStageWord', () => {
    it('returns the word of the title', () => {
      expect(getStageWord(makeStage({ word: 'Software' }))).toBe('Software')
    })
  })

  describe('getStageTail', () => {
    it('returns the tail of the title', () => {
      expect(getStageTail(makeStage({ tail: 'Architect' }))).toBe('Architect')
    })
  })

  describe('getStageCaption', () => {
    it('returns the caption under the title', () => {
      expect(getStageCaption(makeStage({ caption: 'Anything' }))).toBe('Anything')
    })
  })

  describe('getStageHoldMs', () => {
    it('returns how long the stage stays on screen', () => {
      expect(getStageHoldMs(makeStage({ holdMs: 2200 }))).toBe(2200)
    })
  })

  describe('getStageWordFit', () => {
    it('returns the scale applied to the word', () => {
      expect(getStageWordFit(makeStage({ wordFit: 0.86 }))).toBe(0.86)
    })
  })

  describe('getStageAccent', () => {
    it('returns the accent of the stage', () => {
      expect(getStageAccent(makeStage({ accent: 'leaf' }))).toBe('leaf')
    })
  })
})
