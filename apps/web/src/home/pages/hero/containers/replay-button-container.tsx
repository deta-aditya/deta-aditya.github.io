import { ReplayButton } from '../components/replay-button'
import { useHeroDispatcher, useHeroState } from '../hero-store'
import { HeroAction } from '../units/hero-action'
import { isReplayVisible } from '../units/hero-state'

export const ReplayButtonContainer = () => {
  const isVisible = useHeroState(isReplayVisible)
  const dispatch = useHeroDispatcher()

  return <ReplayButton isVisible={isVisible} onReplay={() => dispatch(HeroAction.replayPressed())} />
}
