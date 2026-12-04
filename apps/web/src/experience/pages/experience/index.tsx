import { PageErrorBoundary } from '../../../common/components/page-error-boundary'
import { useDisplay } from '../../../common/contexts/display-provider'
import { ExperienceStoreProvider } from './experience-store'
import { ExperienceView } from './experience'
import { useSelectedRole } from './hooks/use-selected-role'
import { createExperienceState } from './units/experience-state'

const ExperienceStore = () => {
  const display = useDisplay()
  const { selectedIndex } = useSelectedRole()

  return (
    <ExperienceStoreProvider initialState={createExperienceState(selectedIndex, display.prefersReducedMotion)}>
      <ExperienceView />
    </ExperienceStoreProvider>
  )
}

const ExperiencePage = () => (
  <PageErrorBoundary>
    <ExperienceStore />
  </PageErrorBoundary>
)

export default ExperiencePage
