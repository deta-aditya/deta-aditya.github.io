// --- Unit ---

export type Accent = 'ui' | 'srv' | 'ai' | 'fn' | 'ar' | 'leaf'

// --- Selectors ---

/** The CSS custom property of each accent's fixed brand colour, used for fills. */
export const ACCENT_FILL_TOKEN: Readonly<Record<Accent, string>> = {
  ui: '--c-ui',
  srv: '--c-srv',
  ai: '--c-ai',
  fn: '--c-fn',
  ar: '--c-ar',
  leaf: '--c-leaf',
}

/** The CSS custom property of each accent's page colour, used for text. It follows the colour scheme. */
export const ACCENT_TEXT_TOKEN: Readonly<Record<Accent, string>> = {
  ui: '--ui',
  srv: '--srv',
  ai: '--ai',
  fn: '--fn',
  ar: '--ar',
  leaf: '--leaf',
}
