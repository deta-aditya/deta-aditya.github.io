import { createContactChannels } from '@deta-aditya/core'
import { render, screen } from '@testing-library/react'
import { HeroFooter } from './hero-footer'

describe(HeroFooter, () => {
  it('shows the two labels', () => {
    render(<HeroFooter channels={createContactChannels()} />)

    expect(screen.getByText('TypeScript, React')).toBeInTheDocument()
    expect(screen.getByText('Functional design, clean architecture')).toBeInTheDocument()
  })

  it('links GitHub and YouTube only', () => {
    render(<HeroFooter channels={createContactChannels()} />)

    expect(screen.getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['GitHub', 'https://github.com/deta-aditya'],
      ['YouTube', 'https://www.youtube.com/@codebedrock'],
    ])
  })

  it('shows its children after the links', () => {
    render(
      <HeroFooter channels={[]}>
        <button>extra</button>
      </HeroFooter>,
    )

    expect(screen.getByRole('button', { name: 'extra' })).toBeInTheDocument()
  })
})
