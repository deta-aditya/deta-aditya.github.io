import { Option } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import {
  getStageAccent,
  getStageHoldMs,
  getStageId,
  getStageTail,
  getStageWordFit,
} from './stage'
import { createStageCatalog, findStageById, getTerminalStage } from './stage-catalog'

describe('StageCatalog', () => {
  describe('createStageCatalog', () => {
    it('lists the six stages in the order the hero plays them', () => {
      const catalog = createStageCatalog()

      expect(catalog.map(getStageId)).toEqual([
        'frontend',
        'backend',
        'aiNative',
        'functional',
        'architecture',
        'fullstack',
      ])
    })

    it('gives each stage its accent', () => {
      const catalog = createStageCatalog()

      expect(catalog.map(getStageAccent)).toEqual(['ui', 'srv', 'ai', 'fn', 'ar', 'leaf'])
    })

    it('holds the fullstack stage a little shorter than the others', () => {
      const catalog = createStageCatalog()

      expect(catalog.map(getStageHoldMs)).toEqual([2500, 2500, 2500, 2500, 2500, 2200])
    })

    it('ends every title with Engineer except the functional and architecture stages', () => {
      const catalog = createStageCatalog()

      expect(catalog.map(getStageTail)).toEqual([
        'Engineer',
        'Engineer',
        'Engineer',
        'Programmer',
        'Architect',
        'Engineer',
      ])
    })

    it('scales down only the functional word', () => {
      const catalog = createStageCatalog()

      expect(catalog.filter((stage) => getStageWordFit(stage) !== 1).map(getStageId)).toEqual(['functional'])
    })

    it('labels the architecture stage Architecture and titles it Software', () => {
      const catalog = createStageCatalog()

      expect(catalog[4]).toEqual({
        id: 'architecture',
        label: 'Architecture',
        word: 'Software',
        tail: 'Architect',
        caption: 'Boundaries, layers and the cost of change',
        holdMs: 2500,
        wordFit: 1,
        accent: 'ar',
      })
    })

    it('writes the copy without em dashes', () => {
      const catalog = createStageCatalog()

      expect(JSON.stringify(catalog)).not.toContain('—')
    })
  })

  describe('getTerminalStage', () => {
    it('returns the last stage', () => {
      const catalog = createStageCatalog()

      expect(getStageId(getTerminalStage(catalog))).toBe('fullstack')
    })

    it('returns the only stage when there is just one', () => {
      const [first] = createStageCatalog()

      expect(getTerminalStage([first])).toBe(first)
    })
  })

  describe('findStageById', () => {
    it('returns the stage with that id', () => {
      const catalog = createStageCatalog()

      const found = findStageById(catalog, 'backend')

      expect(found.map(getStageId)).toEqual(Option.some('backend'))
    })

    it('returns none when no stage has that id', () => {
      const [first] = createStageCatalog()

      expect(findStageById([first], 'backend')).toEqual(Option.none())
    })
  })
})
