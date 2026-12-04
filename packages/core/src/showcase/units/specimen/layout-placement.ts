import { Option } from '@detaditya/gado'
import { Union, type InferUnion } from '@detaditya/yamin'
import type { Placement } from './placement'

// --- Unit ---

/**
 * What a specimen does in one layout (landscape or portrait). `home` is its spot in its own
 * stage. `fullstack` is its extra spot in the fullstack stage, for specimens that join it.
 */
export type LayoutPlacement = InferUnion<typeof LAYOUT_PLACEMENT>

// --- Private ---

const LAYOUT_PLACEMENT = Union((data) => ({
  absent: null,
  home: data<{ readonly home: Placement }>(),
  homeAndFullstack: data<{ readonly home: Placement; readonly fullstack: Placement }>(),
}))

// --- Constructors ---

export const createAbsentPlacement = (): LayoutPlacement => LAYOUT_PLACEMENT.absent()

export const createHomePlacement = (home: Placement): LayoutPlacement => LAYOUT_PLACEMENT.home({ home })

export const createHomeAndFullstackPlacement = (home: Placement, fullstack: Placement): LayoutPlacement =>
  LAYOUT_PLACEMENT.homeAndFullstack({ home, fullstack })

// --- Selectors ---

export const isPlaced = (layoutPlacement: LayoutPlacement): boolean => !LAYOUT_PLACEMENT.isAbsent(layoutPlacement)

export const getHomePlacement = (layoutPlacement: LayoutPlacement): Option<Placement> =>
  LAYOUT_PLACEMENT.match(layoutPlacement, {
    absent: () => Option.none(),
    home: ({ home }) => Option.some(home),
    homeAndFullstack: ({ home }) => Option.some(home),
  })

/** The extra fullstack spot only. A specimen that lives in the fullstack stage has none here. */
export const getFullstackPlacement = (layoutPlacement: LayoutPlacement): Option<Placement> =>
  LAYOUT_PLACEMENT.match(layoutPlacement, {
    homeAndFullstack: ({ fullstack }) => Option.some(fullstack),
    _: () => Option.none(),
  })
