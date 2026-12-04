import { createStageCatalog, getStageId, getTerminalStage } from '@deta-aditya/core'
import { PageErrorBoundary } from '../../../common/components/page-error-boundary'
import { useDisplay } from '../../../common/contexts/display-provider'
import { HeroView } from './hero'
import { HeroStoreProvider } from './hero-store'
import { createHeroState } from './units/hero-state'

const FINAL_STAGE_ID = getStageId(getTerminalStage(createStageCatalog()))

const HeroPage = () => {
  const { prefersReducedMotion } = useDisplay()

  return (
    <PageErrorBoundary>
      <HeroStoreProvider initialState={createHeroState(FINAL_STAGE_ID, prefersReducedMotion)}>
        <HeroView />
      </HeroStoreProvider>
    </PageErrorBoundary>
  )
}

export default HeroPage
