import type { RoleIndex } from '@deta-aditya/core'
import { Union, type InferUnion } from '@detaditya/yamin'

// --- Unit ---

export type ExperienceCommand = InferUnion<typeof ExperienceCommand>

// --- Constructors ---

/** Jobs the page needs from the clock. The same name holds the type and its constructors. */
export const ExperienceCommand = Union((data) => ({
  scheduleSwap: data<{ readonly index: RoleIndex }>(),
}))
