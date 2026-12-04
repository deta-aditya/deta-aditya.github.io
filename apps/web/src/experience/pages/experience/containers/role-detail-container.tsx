import {
  createRoleCatalog,
  getDurationLabel,
  getKindLabel,
  getOrgLine,
  getRoleAt,
  getRoleHighlights,
  getRoleStats,
  getRoleTitle,
  getSpanLabel,
  getStatFigure,
  getStatLabel,
  getToolsLabel,
} from '@deta-aditya/core'
import { RoleDetail } from '../components/role-detail'
import { useExperienceState } from '../experience-store'
import { useDetailDensity } from '../hooks/use-detail-density'

const CATALOG = createRoleCatalog()

/** The shown role. It owns the box that the density hook measures. */
export const RoleDetailContainer = () => {
  const shownIndex = useExperienceState((state) => state.shownIndex)
  const isSwapping = useExperienceState((state) => state.isSwapping)
  const density = useExperienceState((state) => state.density)
  const detailRef = useDetailDensity()
  const role = getRoleAt(CATALOG, shownIndex)

  return (
    <RoleDetail
      kindLabel={getKindLabel(role)}
      title={getRoleTitle(role)}
      orgLine={getOrgLine(role)}
      spanLabel={getSpanLabel(role)}
      durationLabel={getDurationLabel(role)}
      highlights={getRoleHighlights(role)}
      toolsLabel={getToolsLabel(role)}
      stats={getRoleStats(role).map((stat) => ({ figure: getStatFigure(stat), label: getStatLabel(stat) }))}
      density={density}
      isSwapping={isSwapping}
      detailRef={detailRef}
    />
  )
}
