import { createDisplay } from './display'

const setBrowser = (matches: boolean, load: (descriptor: string) => Promise<unknown>) => {
  window.matchMedia = ((query: string) => ({ matches, media: query })) as typeof window.matchMedia
  Object.defineProperty(document, 'fonts', { value: { load, ready: Promise.resolve() }, configurable: true })
}

describe(createDisplay, () => {
  afterEach(() => vi.useRealTimers())

  it.each([true, false])('reads the reduced motion preference (%s)', (matches) => {
    setBrowser(matches, async () => [])

    expect(createDisplay().prefersReducedMotion).toBe(matches)
  })

  it.each([true, false])('reads the small screen query (%s)', (matches) => {
    setBrowser(matches, async () => [])

    expect(createDisplay().isSmallScreen()).toBe(matches)
  })

  it('resolves when every font is ready', async () => {
    setBrowser(false, async () => [])

    await expect(createDisplay().whenFontsReady()).resolves.toBeUndefined()
  })

  it('resolves once the font has loaded', async () => {
    const asked: string[] = []
    setBrowser(false, async (descriptor) => void asked.push(descriptor))

    await createDisplay().whenFontReady('700 1em Cinzel', 1500)

    expect(asked).toEqual(['700 1em Cinzel'])
  })

  it('resolves when the font fails to load', async () => {
    setBrowser(false, async () => Promise.reject(new Error('no font')))

    await expect(createDisplay().whenFontReady('700 1em Cinzel', 1500)).resolves.toBeUndefined()
  })

  it('resolves when the time runs out before the font is ready', async () => {
    vi.useFakeTimers()
    setBrowser(false, () => new Promise(() => {}))

    const ready = createDisplay().whenFontReady('700 1em Cinzel', 1500)
    vi.advanceTimersByTime(1500)

    await expect(ready).resolves.toBeUndefined()
  })
})
