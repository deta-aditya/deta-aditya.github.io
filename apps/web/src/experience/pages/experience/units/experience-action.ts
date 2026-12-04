import type { RoleIndex } from '@deta-aditya/core'
import { Union, type InferUnion } from '@detaditya/yamin'
import type { DetailDensity } from './detail-density'

// --- Unit ---

export type ExperienceAction = InferUnion<typeof ExperienceAction>

// --- Constructors ---

/** Everything that can happen on the page. The same name holds the type and its constructors. */
export const ExperienceAction = Union((data) => ({
  roleSelectedInUrl: data<{ readonly index: RoleIndex }>(),
  swapFinished: data<{ readonly index: RoleIndex }>(),
  densityMeasured: data<{ readonly density: DetailDensity }>(),
}))
