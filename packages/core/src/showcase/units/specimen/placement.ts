// --- Unit ---

/**
 * Where a specimen sits on the hero plate. `x` and `y` are percentages of the plate, `width`
 * is in plate units, `rotation` is in degrees and `layer` is the stacking order.
 */
export type Placement = {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly rotation: number
  readonly layer: number
}

// --- Selectors ---

/** The placement written the way the stylesheet reads it, for example `x` as `86%`. */
export const toCssValues = (placement: Placement) => ({
  x: `${placement.x}%`,
  y: `${placement.y}%`,
  width: String(placement.width),
  rotation: `${placement.rotation}deg`,
  layer: String(placement.layer),
})
