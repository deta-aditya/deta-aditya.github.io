import { getDensityClassNames, pickDetailDensity, type DetailDensity } from './detail-density'

describe(pickDetailDensity, () => {
  const fitsOnly = (...fitting: DetailDensity[]) => (density: DetailDensity) => fitting.includes(density)

  it('keeps the roomiest density that fits', () => {
    expect(pickDetailDensity(fitsOnly('normal', 'compact', 'tight'))).toBe('normal')
    expect(pickDetailDensity(fitsOnly('compact', 'tight'))).toBe('compact')
  })

  it('falls back to tight when nothing fits', () => {
    expect(pickDetailDensity(fitsOnly())).toBe('tight')
  })
})

describe(getDensityClassNames, () => {
  it('adds classes as the density tightens', () => {
    expect(getDensityClassNames('normal')).toEqual([])
    expect(getDensityClassNames('compact')).toEqual(['compact'])
    expect(getDensityClassNames('tight')).toEqual(['compact', 'tight'])
  })
})
