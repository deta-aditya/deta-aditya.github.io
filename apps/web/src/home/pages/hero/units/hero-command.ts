import type { StageId } from '@deta-aditya/core'
import { Union, type InferUnion } from '@detaditya/yamin'

// --- Unit ---

export type HeroCommand = InferUnion<typeof HeroCommand>

// --- Constructors ---

/** Jobs the hero needs from the clock. The same name holds the type and its constructors. */
export const HeroCommand = Union((data) => ({
  playIntro: null,
  scheduleTitleSwap: data<{ readonly stageId: StageId }>(),
  cancelSchedule: null,
}))
