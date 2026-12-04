import { act, fireEvent, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { createExperienceState } from '../units/experience-state'
import { createFirstRoleIndex } from '@deta-aditya/core'
import { RoleDetailContainer } from '../containers/role-detail-container'
import { ExperienceStoreProvider } from '../experience-store'
import { renderPage } from '../../../../common/testing/render-page'
import type { Display } from '../../../../common/units/display'

const CLIENT_HEIGHT = 400
const original = {
  scrollHeight: Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollHeight'),
  clientHeight: Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientHeight'),
}

/** Fakes the layout jsdom lacks: the content is as tall as the density that is switched on. */
const stubHeights = (heights: { normal: number; compact: number; tight: number }) => {
  Object.defineProperty(HTMLElement.prototype, 'clientHeight', { configurable: true, get: () => CLIENT_HEIGHT })
  Object.defineProperty(HTMLElement.prototype, 'scrollHeight', {
    configurable: true,
    get(this: HTMLElement) {
      return this.classList.contains('tight')
        ? heights.tight
        : this.classList.contains('compact')
          ? heights.compact
          : heights.normal
    },
  })
}

afterEach(() => {
  for (const key of ['scrollHeight', 'clientHeight'] as const) {
    const descriptor = original[key]
    if (descriptor) Object.defineProperty(HTMLElement.prototype, key, descriptor)
    else delete (HTMLElement.prototype as unknown as Record<string, unknown>)[key]
  }
})

const display = (overrides: Partial<Display> = {}): Display => ({
  prefersReducedMotion: true,
  isSmallScreen: () => false,
  whenFontReady: async () => undefined,
  whenFontsReady: async () => undefined,
  ...overrides,
})

const renderDetail = (environment: Display) => {
  const router = createMemoryRouter([{ path: '/experience', element: <RoleDetailContainer /> }], {
    initialEntries: ['/experience'],
  })
  renderPage(
    <ExperienceStoreProvider initialState={createExperienceState(createFirstRoleIndex(), true)}>
      <RouterProvider router={router} />
    </ExperienceStoreProvider>,
    { display: environment },
  )
  return document.querySelector('.detail') as HTMLElement
}

describe('useDetailDensity', () => {
  it('keeps the normal density when everything fits', () => {
    stubHeights({ normal: 300, compact: 200, tight: 100 })

    const detail = renderDetail(display())

    expect(detail).not.toHaveClass('compact')
  })

  it('hides the key figures when the normal density overflows', () => {
    stubHeights({ normal: 500, compact: 380, tight: 300 })

    const detail = renderDetail(display())

    expect(detail).toHaveClass('compact')
    expect(detail).not.toHaveClass('tight')
  })

  it('tightens the text when compact still overflows, and when nothing fits', () => {
    stubHeights({ normal: 900, compact: 700, tight: 450 })

    const detail = renderDetail(display())

    expect(detail).toHaveClass('compact', 'tight')
  })

  it('skips the fit on phones and short windows', () => {
    stubHeights({ normal: 900, compact: 700, tight: 450 })

    const detail = renderDetail(display({ isSmallScreen: () => true }))

    expect(detail).not.toHaveClass('compact')
  })

  it('measures again when the window is resized', () => {
    stubHeights({ normal: 500, compact: 380, tight: 300 })
    const detail = renderDetail(display())
    expect(detail).toHaveClass('compact')

    stubHeights({ normal: 300, compact: 200, tight: 100 })
    act(() => void fireEvent(window, new Event('resize')))

    expect(detail).not.toHaveClass('compact')
  })

  it('measures again when the fonts have loaded', async () => {
    stubHeights({ normal: 300, compact: 200, tight: 100 })
    let fontsLoaded: () => void = () => {}
    const detail = renderDetail(
      display({ whenFontsReady: () => new Promise<void>((resolve) => (fontsLoaded = resolve)) }),
    )
    expect(detail).not.toHaveClass('compact')

    stubHeights({ normal: 500, compact: 380, tight: 300 })
    await act(async () => fontsLoaded())

    expect(detail).toHaveClass('compact')
  })

  it('renders the shown role', () => {
    stubHeights({ normal: 300, compact: 200, tight: 100 })
    renderDetail(display())

    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })
})
