import { act, fireEvent, screen } from '@testing-library/react'
import { createFakeScheduler } from '../../../common/testing/fake-scheduler'
import { renderPage } from '../../../common/testing/render-page'
import type { Display } from '../../../common/units/display'
import HeroPage from '.'

const MOTION: Display = {
  prefersReducedMotion: false,
  isSmallScreen: () => false,
  whenFontReady: async () => undefined,
  whenFontsReady: async () => undefined,
}
const STILL: Display = { ...MOTION, prefersReducedMotion: true }

const INTRO_MS = 14700
const GATE_MS = 500

const section = () => document.querySelector('section')
const stage = () => section()?.getAttribute('data-stage')
const replay = () => screen.getByText('Replay intro')
const band = () => screen.getByRole('navigation', { name: 'Jump to stage' })

/** Renders the page and lets the font promise settle, so the intro is queued. */
const startPlaying = async () => {
  const scheduler = createFakeScheduler()
  renderPage(<HeroPage />, { display: MOTION, scheduler })
  await act(async () => {})
  return scheduler
}

describe(HeroPage, () => {
  it('shows the navbar with Home as the current page', () => {
    renderPage(<HeroPage />)

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  })

  it('starts on the fullstack title, with the stage buttons off until the intro is over', async () => {
    await startPlaying()

    expect(stage()).toBe('fullstack')
    expect(screen.getByText('Fullstack')).toBeInTheDocument()
    expect(band()).not.toHaveClass('is-nav')
    expect(replay()).not.toBeVisible()
  })

  it('enters each stage, then swaps the title after the handoff gate', async () => {
    const scheduler = await startPlaying()

    act(() => scheduler.advance(0))
    expect(stage()).toBe('frontend')
    expect(section()).toHaveClass('is-leaving')
    expect(screen.getByText('Fullstack')).toBeInTheDocument()

    act(() => scheduler.advance(GATE_MS))
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(section()).not.toHaveClass('is-leaving')
  })

  it('plays every stage in order and then offers replay and the stage buttons', async () => {
    const scheduler = await startPlaying()
    const seen: Array<string | null | undefined> = []

    for (let at = 0; at < INTRO_MS; at += 100) {
      act(() => scheduler.advance(100))
      if (seen.at(-1) !== stage()) seen.push(stage())
    }
    act(() => scheduler.advance(100))

    expect(seen).toEqual(['frontend', 'backend', 'aiNative', 'functional', 'architecture', 'fullstack'])
    expect(replay()).toBeVisible()
    expect(band()).toHaveClass('is-nav')
  })

  it('skips to the end when the visitor scrolls down', async () => {
    const scheduler = await startPlaying()
    act(() => scheduler.advance(3000))

    fireEvent.wheel(window, { deltaY: 100 })

    expect(stage()).toBe('fullstack')
    expect(screen.getByText('Fullstack')).toBeInTheDocument()
    expect(replay()).toBeVisible()
    expect(scheduler.pendingCount()).toBe(0)
  })

  it('does not skip when the visitor scrolls up or presses another key', async () => {
    const scheduler = await startPlaying()
    act(() => scheduler.advance(3000))
    const before = stage()

    fireEvent.wheel(window, { deltaY: -100 })
    fireEvent.keyDown(window, { key: 'a' })

    expect(stage()).toBe(before)
    expect(replay()).not.toBeVisible()
  })

  it('skips on a forward key', async () => {
    const scheduler = await startPlaying()
    act(() => scheduler.advance(3000))

    fireEvent.keyDown(window, { key: 'Enter' })

    expect(stage()).toBe('fullstack')
  })

  it('skips on a swipe up of more than 24 pixels', async () => {
    const scheduler = await startPlaying()
    act(() => scheduler.advance(3000))

    fireEvent.touchStart(window, { touches: [{ clientY: 400 }] })
    fireEvent.touchMove(window, { touches: [{ clientY: 380 }] })
    expect(stage()).not.toBe('fullstack')
    fireEvent.touchMove(window, { touches: [{ clientY: 360 }] })

    expect(stage()).toBe('fullstack')
  })

  it('ignores a touch move that did not start with a touch', async () => {
    const scheduler = await startPlaying()
    act(() => scheduler.advance(3000))

    fireEvent.touchMove(window, { touches: [{ clientY: 100 }] })
    fireEvent.touchMove(window, { touches: [] })

    expect(stage()).not.toBe('fullstack')
  })

  it('jumps to a stage from the band after the intro', async () => {
    const scheduler = await startPlaying()
    act(() => scheduler.advance(INTRO_MS))

    fireEvent.click(screen.getByRole('button', { name: 'Backend' }))
    expect(stage()).toBe('backend')
    act(() => scheduler.advance(GATE_MS))

    expect(screen.getByText('Backend')).toBeInTheDocument()
  })

  it('plays the intro again from the replay button', async () => {
    const scheduler = await startPlaying()
    act(() => scheduler.advance(INTRO_MS))

    fireEvent.click(replay())
    act(() => scheduler.advance(0))

    expect(stage()).toBe('frontend')
    expect(replay()).not.toBeVisible()
  })

  it('goes straight to the final stage with reduced motion and keeps the stage buttons on', async () => {
    const scheduler = createFakeScheduler()
    renderPage(<HeroPage />, { display: STILL, scheduler })
    await act(async () => {})

    expect(stage()).toBe('fullstack')
    expect(band()).toHaveClass('is-nav')
    expect(replay()).not.toBeVisible()
    expect(scheduler.pendingCount()).toBe(0)
  })
})
