// --- Unit ---

/** The two arrangements of the hero plate: wide screens and phones. */
export type Layout = 'landscape' | 'portrait'

// --- Selectors ---

/** The letter the stylesheet uses in the custom properties of each layout, such as `--lx`. */
export const LAYOUT_PREFIX: Readonly<Record<Layout, string>> = {
  landscape: 'l',
  portrait: 'p',
}
