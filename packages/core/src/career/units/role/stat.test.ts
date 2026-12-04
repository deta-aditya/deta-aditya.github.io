import { describe, expect, it } from 'vitest'
import { getStatFigure, getStatLabel, type Stat } from './stat'

const STAT: Stat = { figure: '80%+', label: 'unit test coverage' }

describe('Stat', () => {
  it('returns the figure', () => {
    expect(getStatFigure(STAT)).toBe('80%+')
  })

  it('returns the label', () => {
    expect(getStatLabel(STAT)).toBe('unit test coverage')
  })
})
