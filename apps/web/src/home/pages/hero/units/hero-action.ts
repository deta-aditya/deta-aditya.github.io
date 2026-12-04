import type { StageId } from '@deta-aditya/core'
import { Union, type InferUnion } from '@detaditya/yamin'

// --- Unit ---

export type HeroAction = InferUnion<typeof HeroAction>

// --- Constructors ---

/** Everything that can happen on the hero. The same name holds the type and its constructors. */
export const HeroAction = Union((data) => ({
  introStarted: null,
  stageEntered: data<{ readonly stageId: StageId }>(),
  titleSwapped: data<{ readonly stageId: StageId }>(),
  introFinished: null,
  skipRequested: null,
  stageChosen: data<{ readonly stageId: StageId }>(),
  replayPressed: null,
}))
