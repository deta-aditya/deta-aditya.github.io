import { render } from '@testing-library/react'
import { HeroFrame } from './hero-frame'

describe(HeroFrame, () => {
  it('carries the stage and the children', () => {
    const { container, getByText } = render(
      <HeroFrame stageId="aiNative" isLeaving={false}>
        <p>inside</p>
      </HeroFrame>,
    )

    expect(container.querySelector('section')).toHaveAttribute('data-stage', 'aiNative')
    expect(getByText('inside')).toBeInTheDocument()
  })

  it.each([
    [true, true],
    [false, false],
  ])('when leaving is %s the leaving class is %s', (isLeaving, expected) => {
    const { container } = render(<HeroFrame stageId="frontend" isLeaving={isLeaving} />)

    expect(container.querySelector('section')?.classList.contains('is-leaving')).toBe(expected)
  })
})
