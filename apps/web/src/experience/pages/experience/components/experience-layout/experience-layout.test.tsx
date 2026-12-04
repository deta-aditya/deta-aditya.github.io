import { render, screen } from '@testing-library/react'
import { ExperienceLayout } from './experience-layout'

describe(ExperienceLayout, () => {
  it('puts both slots inside the main landmark', () => {
    render(<ExperienceLayout side={<p>side</p>} detail={<p>detail</p>} />)

    const main = screen.getByRole('main')
    expect(main).toContainElement(screen.getByText('side'))
    expect(main).toContainElement(screen.getByText('detail'))
  })
})
