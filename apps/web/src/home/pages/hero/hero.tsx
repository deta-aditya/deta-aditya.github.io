import { createContactChannels, createSpecimenCatalog } from '@deta-aditya/core'
import { SiteHeaderContainer } from '../../../common/containers'
import { HeroFooter } from './components/hero-footer'
import { HeroPlate } from './components/hero-plate'
import {
  HeroFrameContainer,
  HeroTitleContainer,
  ReplayButtonContainer,
  StageBandContainer,
} from './containers'
import { useHeroEffect } from './hooks/use-hero-effect'
import { useSkipListeners } from './hooks/use-skip-listeners'

const SPECIMENS = createSpecimenCatalog()
const CHANNELS = createContactChannels()

/** The page view: only layout. Each part picks the state it shows. */
export const HeroView = () => {
  useHeroEffect()
  useSkipListeners()

  return (
    <HeroFrameContainer>
      <SiteHeaderContainer current="home" />
      <StageBandContainer />
      <HeroPlate specimens={SPECIMENS}>
        <HeroTitleContainer />
      </HeroPlate>
      <HeroFooter channels={CHANNELS}>
        <ReplayButtonContainer />
      </HeroFooter>
    </HeroFrameContainer>
  )
}
