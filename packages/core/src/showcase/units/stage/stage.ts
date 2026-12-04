import type { Accent } from '../../../common'
import type { StageId } from './stage-id'

// --- Unit ---

/**
 * One step of the hero sequence. `word` and `tail` make up the title, for example "Functional"
 * and "Programmer". `wordFit` scales the word down when it is too wide (1 means no scaling).
 */
export type Stage = {
  readonly id: StageId
  readonly label: string
  readonly word: string
  readonly tail: string
  readonly caption: string
  readonly holdMs: number
  readonly wordFit: number
  readonly accent: Accent
}

// --- Selectors ---

export const getStageId = (stage: Stage): StageId => stage.id

export const getStageLabel = (stage: Stage): string => stage.label

export const getStageWord = (stage: Stage): string => stage.word

export const getStageTail = (stage: Stage): string => stage.tail

export const getStageCaption = (stage: Stage): string => stage.caption

export const getStageHoldMs = (stage: Stage): number => stage.holdMs

export const getStageWordFit = (stage: Stage): number => stage.wordFit

export const getStageAccent = (stage: Stage): Accent => stage.accent
