import { getStageHoldMs, getStageId, type StageCatalog, type StageId } from '../stage'

// --- Unit ---

type IntroStep = {
  readonly at: number
  readonly stageId: StageId
}

/**
 * When each stage of the intro starts, in milliseconds from the start of the intro, and when
 * the intro finishes.
 */
export type IntroTimeline = {
  readonly steps: readonly IntroStep[]
  readonly finishAt: number
}

// --- Constructors ---

/** Plays the stages one after another, each for its own hold time. */
export const createIntroTimeline = (stages: StageCatalog): IntroTimeline =>
  stages.reduce<IntroTimeline>(
    (timeline, stage) => ({
      steps: [...timeline.steps, { at: timeline.finishAt, stageId: getStageId(stage) }],
      finishAt: timeline.finishAt + getStageHoldMs(stage),
    }),
    { steps: [], finishAt: 0 },
  )

// --- Selectors ---

export const getIntroSteps = (timeline: IntroTimeline): readonly IntroStep[] => timeline.steps

export const getIntroFinishAt = (timeline: IntroTimeline): number => timeline.finishAt
