import { ACCENT_TEXT_TOKEN, createRoleCatalog, getRoleAccent, getRoleAt } from '@deta-aditya/core'
import { PageLayout } from '../../../../common/components/page-layout'
import { SiteHeaderContainer } from '../../../../common/containers'
import { ExperienceLayout } from '../components/experience-layout'
import { useExperienceState } from '../experience-store'
import { RoleDetailContainer } from './role-detail-container'
import { RoleSelectorContainer } from './role-selector-container'

const CATALOG = createRoleCatalog()

/** The page frame, tinted with the colour of the shown role. */
export const ExperienceFrameContainer = () => {
  const shownIndex = useExperienceState((state) => state.shownIndex)
  const accent = `var(${ACCENT_TEXT_TOKEN[getRoleAccent(getRoleAt(CATALOG, shownIndex))]})`

  return (
    <PageLayout header={<SiteHeaderContainer current="experience" />} accent={accent}>
      <ExperienceLayout side={<RoleSelectorContainer />} detail={<RoleDetailContainer />} />
    </PageLayout>
  )
}
