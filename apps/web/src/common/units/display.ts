// --- Unit ---

/** What the page needs to know about the screen and its fonts. Built once at startup. */
export type Display = {
  readonly prefersReducedMotion: boolean
  /** True on phones and short windows, where pages may scroll instead of fitting one screen. */
  readonly isSmallScreen: () => boolean
  /** Resolves when the font is ready, or when the time runs out, whichever comes first. */
  readonly whenFontReady: (fontDescriptor: string, timeoutMs: number) => Promise<void>
  /** Resolves when every font in use has loaded. */
  readonly whenFontsReady: () => Promise<void>
}

// --- Private ---

const SMALL_SCREEN_QUERY = '(max-width: 899px), (max-height: 539px)'

// --- Constructors ---

export const createDisplay = (): Display => ({
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  isSmallScreen: () => window.matchMedia(SMALL_SCREEN_QUERY).matches,
  whenFontReady: (fontDescriptor, timeoutMs) => {
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, timeoutMs))
    const ready = document.fonts.load(fontDescriptor).then(
      () => undefined,
      () => undefined,
    )
    return Promise.race([ready, timeout])
  },
  whenFontsReady: () => document.fonts.ready.then(() => undefined),
})
