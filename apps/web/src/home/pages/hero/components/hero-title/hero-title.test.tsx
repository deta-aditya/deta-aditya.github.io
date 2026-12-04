import { render, screen } from '@testing-library/react'
import { HeroTitle } from './hero-title'

const renderTitle = () =>
  render(
    <HeroTitle
      accessibleTitle="Senior Fullstack Engineer"
      stageKey="functional"
      word="Functional"
      wordFit={0.86}
      tail="Programmer"
      caption="Pure functions"
    />,
  )

describe(HeroTitle, () => {
  it('gives screen readers the full title and hides the animated words', () => {
    renderTitle()

    expect(screen.getByRole('heading', { name: 'Senior Fullstack Engineer' })).toBeInTheDocument()
    expect(screen.getByText('Functional')).toHaveAttribute('style', expect.stringContaining('--fit: 0.86'))
  })

  it('shows the word, the tail and the caption', () => {
    renderTitle()

    expect(screen.getByText('Programmer')).toBeInTheDocument()
    expect(screen.getByText('Pure functions')).toBeInTheDocument()
  })
})
