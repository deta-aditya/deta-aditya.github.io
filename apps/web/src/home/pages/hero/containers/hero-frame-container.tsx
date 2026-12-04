import type { PropsWithChildren } from 'react'
import { HeroFrame } from '../components/hero-frame'
import { useHeroState } from '../hero-store'
import { getStageId, isLeaving } from '../units/hero-state'

export const HeroFrameContainer = ({ children }: PropsWithChildren) => {
  const stageId = useHeroState(getStageId)
  const leaving = useHeroState(isLeaving)

  return (
    <HeroFrame stageId={stageId} isLeaving={leaving}>
      {children}
    </HeroFrame>
  )
}
