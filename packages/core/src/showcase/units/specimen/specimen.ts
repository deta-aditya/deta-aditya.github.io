import type { Option } from '@detaditya/gado'
import { isFullstackStage, type StageId } from '../stage'
import { LAYOUT_PREFIX, type Layout } from './layout'
import {
  getFullstackPlacement,
  getHomePlacement,
  isPlaced,
  type LayoutPlacement,
} from './layout-placement'
import { toCssValues, type Placement } from './placement'

// --- Unit ---

/**
 * One photo on the hero plate. `imageName` is the file name without its extension. `width` and
 * `height` are the size of the photo. The entrance steps order the fade-in delay, in the
 * specimen's own stage and in the fullstack stage.
 *
 * A specimen whose stage is `fullstack` only appears in that stage, so its `home` placement is
 * its fullstack spot and it never carries a separate `fullstack` placement.
 */
export type Specimen = {
  readonly imageName: string
  readonly stage: StageId
  readonly width: number
  readonly height: number
  readonly entranceStep: number
  readonly fullstackEntranceStep: number
  readonly landscape: LayoutPlacement
  readonly portrait: LayoutPlacement
}

// --- Private ---

const placementVariables = (prefix: string, placement: Placement): Record<string, string> => {
  const css = toCssValues(placement)

  return {
    [`--${prefix}x`]: css.x,
    [`--${prefix}y`]: css.y,
    [`--${prefix}w`]: css.width,
    [`--${prefix}r`]: css.rotation,
    [`--${prefix}z`]: css.layer,
  }
}

const layoutVariables = (specimen: Specimen, layout: Layout): Record<string, string> => {
  const prefix = LAYOUT_PREFIX[layout]
  const home = getSpecimenHome(specimen, layout).map((placement) => placementVariables(prefix, placement))
  const fullstack = getSpecimenFullstack(specimen, layout).map((placement) =>
    placementVariables(`${prefix}f`, placement),
  )

  return { ...home.getOr({}), ...fullstack.getOr({}) }
}

// --- Selectors ---

export const getImageName = (specimen: Specimen): string => specimen.imageName

export const getSpecimenStage = (specimen: Specimen): StageId => specimen.stage

/** The size of the photo as an SVG `viewBox`. */
export const getViewBox = (specimen: Specimen): string => `0 0 ${specimen.width} ${specimen.height}`

/** The size of the photo as a CSS `aspect-ratio`. */
export const getAspectRatio = (specimen: Specimen): string => `${specimen.width}/${specimen.height}`

/** The spot in the specimen's own stage. */
export const getSpecimenHome = (specimen: Specimen, layout: Layout): Option<Placement> =>
  getHomePlacement(specimen[layout])

/** The spot in the fullstack stage. A specimen that lives in that stage uses its home spot. */
export const getSpecimenFullstack = (specimen: Specimen, layout: Layout): Option<Placement> =>
  isFullstackStage(specimen.stage) ? getHomePlacement(specimen[layout]) : getFullstackPlacement(specimen[layout])

/** Whether the specimen shows in the fullstack stage in at least one layout. */
export const hasFullstackPlacement = (specimen: Specimen): boolean =>
  getSpecimenFullstack(specimen, 'landscape').isSome() || getSpecimenFullstack(specimen, 'portrait').isSome()

/** Whether the specimen only exists in the portrait layout. */
export const isPortraitOnly = (specimen: Specimen): boolean => !isPlaced(specimen.landscape)

/** Whether the specimen is missing from the portrait layout. */
export const lacksPortrait = (specimen: Specimen): boolean => !isPlaced(specimen.portrait)

/** Whether the specimen shows in portrait but has no fullstack spot there, so it keeps its home spot. */
export const lacksPortraitFullstack = (specimen: Specimen): boolean =>
  isPlaced(specimen.portrait) && getSpecimenFullstack(specimen, 'portrait').isNone()

/**
 * The custom properties the stylesheet reads: the entrance steps (`--k`, `--kf`) and the spots
 * of each layout (`--lx`, `--lfx`, `--px` and so on).
 */
export const toStyleVariables = (specimen: Specimen): Record<string, string> => ({
  '--k': String(specimen.entranceStep),
  '--kf': String(specimen.fullstackEntranceStep),
  ...layoutVariables(specimen, 'landscape'),
  ...layoutVariables(specimen, 'portrait'),
})
