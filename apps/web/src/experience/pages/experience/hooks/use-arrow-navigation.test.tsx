import { fireEvent, render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { useArrowNavigation } from './use-arrow-navigation'

const Probe = () => {
  useArrowNavigation()
  return null
}

const setup = (path: string) => {
  const router = createMemoryRouter(
    [
      { path: '/experience', element: <Probe /> },
      { path: '/experience/:n', element: <Probe /> },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
  return router
}

const press = (key: string) => {
  const event = new KeyboardEvent('keydown', { key, cancelable: true, bubbles: true })
  fireEvent(window, event)
  return event
}

describe(useArrowNavigation, () => {
  it.each([
    ['ArrowDown', '/experience/1'],
    ['ArrowRight', '/experience/1'],
  ])('%s goes to the next role', (key, expected) => {
    const router = setup('/experience/0')

    press(key)

    expect(router.state.location.pathname).toBe(expected)
  })

  it.each(['ArrowUp', 'ArrowLeft'])('%s goes to the previous role', (key) => {
    const router = setup('/experience/2')

    press(key)

    expect(router.state.location.pathname).toBe('/experience/1')
  })

  it('stays on the first role when going back from it', () => {
    const router = setup('/experience/0')

    const event = press('ArrowUp')

    expect(router.state.location.pathname).toBe('/experience/0')
    expect(event.defaultPrevented).toBe(true)
  })

  it('stays on the last role when going forward from it', () => {
    const router = setup('/experience/4')

    press('ArrowDown')

    expect(router.state.location.pathname).toBe('/experience/4')
  })

  it('ignores other keys and leaves them alone', () => {
    const router = setup('/experience/1')

    const event = press('a')

    expect(router.state.location.pathname).toBe('/experience/1')
    expect(event.defaultPrevented).toBe(false)
  })

  it('stops listening when the page goes away', () => {
    const router = createMemoryRouter([{ path: '/experience', element: <Probe /> }], {
      initialEntries: ['/experience'],
    })
    const { unmount } = render(<RouterProvider router={router} />)
    unmount()

    expect(press('ArrowDown').defaultPrevented).toBe(false)
  })
})
