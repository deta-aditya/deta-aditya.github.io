// --- Unit ---

/**
 * How tightly the role detail is set so it fits one screen. `compact` hides the key figures.
 * `tight` also shrinks the text and the gaps. Each level includes the one before it.
 */
export type DetailDensity = 'normal' | 'compact' | 'tight'

// --- Private ---

const DENSITIES_IN_ORDER: readonly DetailDensity[] = ['normal', 'compact', 'tight']

// --- Constructors ---

/**
 * The loosest density that fits, asking `fits` for each one in order. When nothing fits it is
 * `tight`, the last one asked, and the detail scrolls inside its own box.
 */
export const pickDetailDensity = (fits: (density: DetailDensity) => boolean): DetailDensity =>
  DENSITIES_IN_ORDER.find(fits) ?? 'tight'

// --- Selectors ---

/** The style classes a density turns on. */
export const getDensityClassNames = (density: DetailDensity): readonly string[] =>
  DENSITIES_IN_ORDER.slice(1, DENSITIES_IN_ORDER.indexOf(density) + 1)
