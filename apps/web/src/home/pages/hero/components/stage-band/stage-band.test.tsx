import { render, screen } from '@testing-library/react'
import { StageBand } from './stage-band'

const SEGMENTS = [
  { id: 'frontend', label: 'Frontend', fill: 'var(--c-ui)' },
  { id: 'backend', label: 'Backend', fill: 'var(--c-srv)' },
] as const

type Overrides = Partial<Parameters<typeof StageBand>[0]>

const renderBand = (overrides: Overrides = {}) =>
  render(<StageBand segments={SEGMENTS} currentId="frontend" isNavigable onChoose={() => {}} {...overrides} />)

describe(StageBand, () => {
  it('has one named button per stage', () => {
    renderBand()

    expect(screen.getAllByRole('button', { hidden: true }).map((button) => button.getAttribute('aria-label'))).toEqual([
      'Frontend',
      'Backend',
    ])
  })

  it('marks the current stage', () => {
    renderBand({ currentId: 'backend' })

    expect(screen.getByRole('button', { name: 'Backend' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('button', { name: 'Frontend' })).not.toHaveAttribute('aria-current')
  })

  it('colours each segment with its fill', () => {
    renderBand()

    expect(screen.getByRole('button', { name: 'Frontend' }).style.getPropertyValue('--c')).toBe('var(--c-ui)')
  })

  it('reports the chosen stage', () => {
    const onChoose = vi.fn()
    renderBand({ onChoose })

    screen.getByRole('button', { name: 'Backend' }).click()

    expect(onChoose).toHaveBeenCalledWith('backend')
  })

  it('can be focused only when navigable', () => {
    const { rerender } = renderBand({ isNavigable: false })
    expect(screen.getAllByRole('button', { hidden: true })[0]).toHaveAttribute('tabindex', '-1')

    rerender(<StageBand segments={SEGMENTS} currentId="frontend" isNavigable onChoose={() => {}} />)

    expect(screen.getAllByRole('button', { hidden: true })[0]).toHaveAttribute('tabindex', '0')
  })
})
