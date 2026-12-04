import { HeroAction } from './hero-action'
import { HeroCommand } from './hero-command'
import {
  createHeroState,
  getStageId,
  getTitleStageId,
  heroReducer,
  isLeaving,
  isReplayVisible,
  isStageNavEnabled,
  type HeroState,
} from './hero-state'

const starting = createHeroState('fullstack', false)
const playing: HeroState = { ...starting, phase: 'playing' }
const idle: HeroState = { ...starting, phase: 'idle' }
const still = createHeroState('fullstack', true)

describe(createHeroState, () => {
  it('starts on the final stage, waiting for the font', () => {
    expect(starting).toEqual({
      stageId: 'fullstack',
      titleStageId: 'fullstack',
      finalStageId: 'fullstack',
      isLeaving: false,
      phase: 'starting',
    })
  })

  it('is still with reduced motion', () => {
    expect(still.phase).toBe('still')
  })
})

describe('the hero selectors', () => {
  it('reads the stage, the title stage and whether the title is leaving', () => {
    const state: HeroState = { ...playing, stageId: 'backend', titleStageId: 'frontend', isLeaving: true }

    expect([getStageId(state), getTitleStageId(state), isLeaving(state)]).toEqual(['backend', 'frontend', true])
  })

  it.each([
    ['starting', starting, false, false],
    ['playing', playing, false, false],
    ['idle', idle, true, true],
    ['still', still, true, false],
  ])('in the %s phase the stage buttons are %s and replay is %s', (_, state, nav, replay) => {
    expect([isStageNavEnabled(state), isReplayVisible(state)]).toEqual([nav, replay])
  })
})

describe(heroReducer, () => {
  describe('introStarted', () => {
    it('starts playing and asks for the intro when the font is ready', () => {
      const [state, commands] = heroReducer(starting, HeroAction.introStarted())

      expect(state.phase).toBe('playing')
      expect(commands).toEqual([HeroCommand.playIntro()])
    })

    it.each([playing, idle, still])('does nothing in the %o phase', (from) => {
      expect(heroReducer(from, HeroAction.introStarted())).toEqual([from, []])
    })
  })

  describe('stageEntered', () => {
    it('shows the stage, starts the title exit and schedules the swap', () => {
      const [state, commands] = heroReducer(playing, HeroAction.stageEntered({ stageId: 'frontend' }))

      expect(state).toEqual({ ...playing, stageId: 'frontend', isLeaving: true })
      expect(commands).toEqual([HeroCommand.scheduleTitleSwap({ stageId: 'frontend' })])
    })

    it('is ignored when the intro is not playing', () => {
      expect(heroReducer(idle, HeroAction.stageEntered({ stageId: 'frontend' }))).toEqual([idle, []])
    })
  })

  describe('titleSwapped', () => {
    it('shows the new title and stops the exit', () => {
      const leaving: HeroState = { ...playing, stageId: 'backend', isLeaving: true }

      const [state, commands] = heroReducer(leaving, HeroAction.titleSwapped({ stageId: 'backend' }))

      expect(state).toEqual({ ...leaving, titleStageId: 'backend', isLeaving: false })
      expect(commands).toEqual([])
    })
  })

  describe('introFinished', () => {
    it('goes idle at the end of the intro', () => {
      expect(heroReducer(playing, HeroAction.introFinished())[0].phase).toBe('idle')
    })

    it('is ignored when the intro is not playing', () => {
      expect(heroReducer(still, HeroAction.introFinished())).toEqual([still, []])
    })
  })

  describe('skipRequested', () => {
    it('jumps to the final stage at once and cancels what was scheduled', () => {
      const midway: HeroState = { ...playing, stageId: 'backend', titleStageId: 'frontend', isLeaving: true }

      const [state, commands] = heroReducer(midway, HeroAction.skipRequested())

      expect(state).toEqual({
        stageId: 'fullstack',
        titleStageId: 'fullstack',
        finalStageId: 'fullstack',
        isLeaving: false,
        phase: 'idle',
      })
      expect(commands).toEqual([HeroCommand.cancelSchedule()])
    })

    it.each([starting, idle, still])('is ignored in the %o phase', (from) => {
      expect(heroReducer(from, HeroAction.skipRequested())).toEqual([from, []])
    })
  })

  describe('stageChosen', () => {
    it('hands off to the chosen stage after the intro', () => {
      const [state, commands] = heroReducer(idle, HeroAction.stageChosen({ stageId: 'functional' }))

      expect(state).toEqual({ ...idle, stageId: 'functional', isLeaving: true })
      expect(commands).toEqual([
        HeroCommand.cancelSchedule(),
        HeroCommand.scheduleTitleSwap({ stageId: 'functional' }),
      ])
    })

    it('also works with reduced motion', () => {
      expect(heroReducer(still, HeroAction.stageChosen({ stageId: 'backend' }))[0].stageId).toBe('backend')
    })

    it('does nothing for the stage already shown', () => {
      expect(heroReducer(idle, HeroAction.stageChosen({ stageId: 'fullstack' }))).toEqual([idle, []])
    })

    it('does nothing while the intro plays', () => {
      expect(heroReducer(playing, HeroAction.stageChosen({ stageId: 'backend' }))).toEqual([playing, []])
    })
  })

  describe('replayPressed', () => {
    it('plays the intro again from an idle page', () => {
      const [state, commands] = heroReducer(idle, HeroAction.replayPressed())

      expect(state.phase).toBe('playing')
      expect(commands).toEqual([HeroCommand.cancelSchedule(), HeroCommand.playIntro()])
    })

    it.each([starting, playing, still])('does nothing in the %o phase', (from) => {
      expect(heroReducer(from, HeroAction.replayPressed())).toEqual([from, []])
    })
  })
})
