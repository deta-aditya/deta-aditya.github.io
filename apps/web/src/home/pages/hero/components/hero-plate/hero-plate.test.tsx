import { createSpecimenCatalog } from '@deta-aditya/core'
import { render } from '@testing-library/react'
import { HeroPlate } from './hero-plate'

const SPECIMENS = createSpecimenCatalog()

const renderPlate = () =>
  render(
    <HeroPlate specimens={SPECIMENS}>
      <p>title</p>
    </HeroPlate>,
  )

describe(HeroPlate, () => {
  it('draws every specimen and the children on top', () => {
    const { container, getByText } = renderPlate()

    expect(container.querySelectorAll('svg.s')).toHaveLength(71)
    expect(getByText('title')).toBeInTheDocument()
  })

  it('draws the first specimen as the frontend monitor with its spots', () => {
    const { container } = renderPlate()
    const monitor = container.querySelector('svg.s')

    expect(monitor).toHaveClass('s', 's--fe', 'fs', 'nfs-p')
    expect(monitor).toHaveAttribute('viewBox', '0 0 260 247')
    expect(monitor?.getAttribute('style')).toContain('--lx: 86%')
    expect(monitor?.getAttribute('style')).toContain('aspect-ratio')
    expect(monitor?.querySelector('image')).toHaveAttribute('href', '/img/monitor.webp')
  })

  it('marks the portrait only specimens', () => {
    const { container } = renderPlate()

    expect(container.querySelectorAll('svg.p-only')).toHaveLength(4)
  })

  it('marks the specimens of the fullstack stage with the all class', () => {
    const { container } = renderPlate()

    expect(container.querySelectorAll('svg.s--all').length).toBeGreaterThan(0)
  })
})
