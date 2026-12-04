import { createFirstRoleIndex, parseRoleIndex, type RoleIndex } from '@deta-aditya/core'
import { ExperienceAction } from './experience-action'
import { ExperienceCommand } from './experience-command'
import {
  createExperienceState,
  experienceReducer,
  getDensity,
  getShownIndex,
  isSwapping,
} from './experience-state'

const second: RoleIndex = parseRoleIndex('1', 5).getOrThrow()
const first = createFirstRoleIndex()

describe(experienceReducer, () => {
  it('starts on the given role, not swapping', () => {
    const state = createExperienceState(first, false)

    expect(getShownIndex(state)).toBe(first)
    expect(isSwapping(state)).toBe(false)
    expect(getDensity(state)).toBe('normal')
  })

  it('ignores the role that is already shown', () => {
    const state = createExperienceState(first, false)

    expect(experienceReducer(state, ExperienceAction.roleSelectedInUrl({ index: first }))).toEqual([state, []])
  })

  it('fades first, then swaps, when motion is allowed', () => {
    const [fading, commands] = experienceReducer(
      createExperienceState(first, false),
      ExperienceAction.roleSelectedInUrl({ index: second }),
    )

    expect(isSwapping(fading)).toBe(true)
    expect(getShownIndex(fading)).toBe(first)
    expect(commands).toEqual([ExperienceCommand.scheduleSwap({ index: second })])

    const [swapped] = experienceReducer(fading, ExperienceAction.swapFinished({ index: second }))
    expect(getShownIndex(swapped)).toBe(second)
    expect(isSwapping(swapped)).toBe(false)
  })

  it('swaps at once under reduced motion', () => {
    const [state, commands] = experienceReducer(
      createExperienceState(first, true),
      ExperienceAction.roleSelectedInUrl({ index: second }),
    )

    expect(getShownIndex(state)).toBe(second)
    expect(commands).toEqual([])
  })

  it('records the measured density', () => {
    const [state] = experienceReducer(
      createExperienceState(first, false),
      ExperienceAction.densityMeasured({ density: 'tight' }),
    )

    expect(getDensity(state)).toBe('tight')
  })
})
