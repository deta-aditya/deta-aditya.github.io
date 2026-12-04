import type { RoleIndex } from '@deta-aditya/core'
import { ExperienceAction } from './experience-action'
import { ExperienceCommand } from './experience-command'
import type { DetailDensity } from './detail-density'

// --- Unit ---

/**
 * The URL says which role is selected. `shownIndex` is the role on screen: it follows the URL
 * after a short fade, or at once when `isInstant` (reduced motion).
 */
export type ExperienceState = {
  readonly shownIndex: RoleIndex
  readonly isSwapping: boolean
  readonly isInstant: boolean
  readonly density: DetailDensity
}

type Transition = readonly [ExperienceState, readonly ExperienceCommand[]]

// --- Constructors ---

/** The first role shown is the one in the URL when the page opens, without a fade. */
export const createExperienceState = (shownIndex: RoleIndex, isInstant: boolean): ExperienceState => ({
  shownIndex,
  isSwapping: false,
  isInstant,
  density: 'normal',
})

// --- Selectors ---

export const getShownIndex = (state: ExperienceState): RoleIndex => state.shownIndex

export const isSwapping = (state: ExperienceState): boolean => state.isSwapping

export const getDensity = (state: ExperienceState): DetailDensity => state.density

// --- Transformers ---

export const experienceReducer = (state: ExperienceState, action: ExperienceAction): Transition =>
  ExperienceAction.match<Transition>(action, {
    roleSelectedInUrl: ({ index }) => {
      if (index === state.shownIndex) return [state, []]
      if (state.isInstant) return [{ ...state, shownIndex: index }, []]
      return [{ ...state, isSwapping: true }, [ExperienceCommand.scheduleSwap({ index })]]
    },
    swapFinished: ({ index }) => [{ ...state, shownIndex: index, isSwapping: false }, []],
    densityMeasured: ({ density }) => [{ ...state, density }, []],
  })
