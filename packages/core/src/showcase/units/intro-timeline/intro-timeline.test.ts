import { describe, expect, it } from 'vitest'
import { createStageCatalog } from '../stage'
import { createIntroTimeline, getIntroFinishAt, getIntroSteps } from './intro-timeline'

describe('IntroTimeline', () => {
  describe('createIntroTimeline', () => {
    it('starts each stage when the previous one has been held long enough', () => {
      const stages = createStageCatalog()

      const timeline = createIntroTimeline(stages)

      expect(getIntroSteps(timeline)).toEqual([
        { at: 0, stageId: 'frontend' },
        { at: 2500, stageId: 'backend' },
        { at: 5000, stageId: 'aiNative' },
        { at: 7500, stageId: 'functional' },
        { at: 10000, stageId: 'architecture' },
        { at: 12500, stageId: 'fullstack' },
      ])
    })

    it('finishes after the last stage has been held', () => {
      const stages = createStageCatalog()

      const timeline = createIntroTimeline(stages)

      expect(getIntroFinishAt(timeline)).toBe(14700)
    })

    it('finishes after the hold of the only stage when there is just one', () => {
      const [first] = createStageCatalog()

      const timeline = createIntroTimeline([first])

      expect(timeline).toEqual({ steps: [{ at: 0, stageId: 'frontend' }], finishAt: 2500 })
    })
  })
})
