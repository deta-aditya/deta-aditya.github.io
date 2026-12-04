import type { StageId } from '@deta-aditya/core'
import { HeroAction } from './hero-action'
import { HeroCommand } from './hero-command'

// --- Unit ---

/**
 * `starting` waits for the title font, `playing` is the intro, `idle` is after it (stage buttons
 * and replay are available), `still` is the reduced motion page: no intro, stage buttons only.
 */
export type HeroPhase = 'starting' | 'playing' | 'idle' | 'still'

/**
 * `stageId` is the stage the plate shows. `titleStageId` is the stage whose title is on screen:
 * it lags behind by the handoff gate so the old title can leave first.
 */
export type HeroState = {
  readonly stageId: StageId
  readonly titleStageId: StageId
  readonly finalStageId: StageId
  readonly isLeaving: boolean
  readonly phase: HeroPhase
}

type Transition = readonly [HeroState, readonly HeroCommand[]]

// --- Constructors ---

/** The hero starts on its final stage. With reduced motion it stays there. */
export const createHeroState = (finalStageId: StageId, isStill: boolean): HeroState => ({
  stageId: finalStageId,
  titleStageId: finalStageId,
  finalStageId,
  isLeaving: false,
  phase: isStill ? 'still' : 'starting',
})

// --- Selectors ---

export const getStageId = (state: HeroState): StageId => state.stageId

export const getTitleStageId = (state: HeroState): StageId => state.titleStageId

export const isLeaving = (state: HeroState): boolean => state.isLeaving

/** The stage buttons work once the intro is over, or at once with reduced motion. */
export const isStageNavEnabled = (state: HeroState): boolean => state.phase === 'idle' || state.phase === 'still'

export const isReplayVisible = (state: HeroState): boolean => state.phase === 'idle'

// --- Private ---

const unchanged = (state: HeroState): Transition => [state, []]

const enterStage = (state: HeroState, stageId: StageId): HeroState => ({ ...state, stageId, isLeaving: true })

const swapTitle = (state: HeroState, stageId: StageId): HeroState => ({
  ...state,
  titleStageId: stageId,
  isLeaving: false,
})

// --- Transformers ---

export const heroReducer = (state: HeroState, action: HeroAction): Transition =>
  HeroAction.match<Transition>(action, {
    introStarted: () =>
      state.phase === 'starting' ? [{ ...state, phase: 'playing' }, [HeroCommand.playIntro()]] : unchanged(state),
    stageEntered: ({ stageId }) =>
      state.phase === 'playing'
        ? [enterStage(state, stageId), [HeroCommand.scheduleTitleSwap({ stageId })]]
        : unchanged(state),
    titleSwapped: ({ stageId }) => [swapTitle(state, stageId), []],
    introFinished: () => (state.phase === 'playing' ? [{ ...state, phase: 'idle' }, []] : unchanged(state)),
    skipRequested: () =>
      state.phase === 'playing'
        ? [
            { ...swapTitle(state, state.finalStageId), stageId: state.finalStageId, phase: 'idle' },
            [HeroCommand.cancelSchedule()],
          ]
        : unchanged(state),
    stageChosen: ({ stageId }) =>
      isStageNavEnabled(state) && stageId !== state.stageId
        ? [enterStage(state, stageId), [HeroCommand.cancelSchedule(), HeroCommand.scheduleTitleSwap({ stageId })]]
        : unchanged(state),
    replayPressed: () =>
      state.phase === 'idle'
        ? [{ ...state, phase: 'playing' }, [HeroCommand.cancelSchedule(), HeroCommand.playIntro()]]
        : unchanged(state),
  })
