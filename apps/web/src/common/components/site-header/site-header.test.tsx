import { render, screen } from '@testing-library/react'
import { createNavLinks } from '../../units/nav-link'
import { SiteHeader } from './site-header'

const renderHeader = (current: 'home' | 'experience') =>
  render(
    <SiteHeader links={createNavLinks()} current={current}>
      <button>slot</button>
    </SiteHeader>,
  )

describe(SiteHeader, () => {
  it('shows the name and the slot', () => {
    renderHeader('home')

    expect(screen.getByText('Deta')).toBeInTheDocument()
    expect(screen.getByText('Aditya')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'slot' })).toBeInTheDocument()
  })

  it('links the pages that exist with hash routes', () => {
    renderHeader('home')

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#/')
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '#/experience')
  })

  it.each([
    ['home', 'Home'],
    ['experience', 'Experience'],
  ] as const)('marks the %s link as the current page', (current, label) => {
    renderHeader(current)

    expect(screen.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page')
  })

  it('shows Projects and Writing as disabled with "Coming soon"', () => {
    renderHeader('home')

    for (const name of ['Projects', 'Writing']) {
      const link = screen.getByRole('link', { name })

      expect(link).toHaveAttribute('aria-disabled', 'true')
      expect(link).toHaveAttribute('title', 'Coming soon')
      expect(link).not.toHaveAttribute('href')
    }
  })
})
