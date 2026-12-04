import { act, fireEvent, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { renderPage } from '../../../common/testing/render-page'
import { createFakeScheduler } from '../../../common/testing/fake-scheduler'
import type { Display } from '../../../common/units/display'
import ExperiencePage from '.'

const MOTION: Display = {
  prefersReducedMotion: false,
  isSmallScreen: () => true,
  whenFontReady: async () => undefined,
  whenFontsReady: async () => undefined,
}

const renderAt = (path: string, display?: Display, scheduler = createFakeScheduler()) => {
  const router = createMemoryRouter(
    [
      { path: '/experience', element: <ExperiencePage /> },
      { path: '/experience/:n', element: <ExperiencePage /> },
    ],
    { initialEntries: [path] },
  )
  renderPage(<RouterProvider router={router} />, display === undefined ? { scheduler } : { display, scheduler })
  return { router, scheduler }
}

const roleButtons = () => [...screen.getByRole('complementary', { name: 'Roles' }).querySelectorAll('button')]

describe(ExperiencePage, () => {
  it('shows the navbar with Experience as the current page', () => {
    renderAt('/experience')

    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'page')
  })

  it('opens the first role when the URL has no number', () => {
    renderAt('/experience')

    const buttons = roleButtons()
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')
  })

  it('opens the role named by the deep link', () => {
    renderAt('/experience/2')
    const buttons = roleButtons()
    expect(buttons[2]).toHaveAttribute('aria-pressed', 'true')
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'false')
  })

  it('falls back to the first role for a wrong number', () => {
    renderAt('/experience/99')

    const buttons = roleButtons()
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')
  })

  it('selects a role by click and replaces the history entry', () => {
    const { router } = renderAt('/experience/0')
    const buttons = roleButtons()

    fireEvent.click(buttons[1] as HTMLElement)

    expect(router.state.location.pathname).toBe('/experience/1')
    expect(router.state.historyAction).toBe('REPLACE')
  })

  it('moves with the arrow keys', () => {
    const { router } = renderAt('/experience/0')

    fireEvent.keyDown(window, { key: 'ArrowDown' })
    expect(router.state.location.pathname).toBe('/experience/1')

    fireEvent.keyDown(window, { key: 'ArrowUp' })
    expect(router.state.location.pathname).toBe('/experience/0')
  })

  it('fades to the new role after the swap delay', () => {
    const { scheduler } = renderAt('/experience/0', MOTION)
    const buttons = roleButtons

    fireEvent.click(buttons()[1] as HTMLElement)
    expect(buttons()[0]).toHaveAttribute('aria-pressed', 'true')

    act(() => scheduler.advance(180))

    expect(buttons()[1]).toHaveAttribute('aria-pressed', 'true')
  })
})
