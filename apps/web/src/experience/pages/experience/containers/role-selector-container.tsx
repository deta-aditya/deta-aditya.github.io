import {
  ACCENT_TEXT_TOKEN,
  countRoles,
  createCareerSpan,
  createContactChannels,
  filterChannelsByKind,
  createRoleCatalog,
  getLeftCss,
  getRoleAccent,
  getRoleShortName,
  getWidthCss,
  getYearsLabel,
  parseRoleIndex,
  type RoleCatalog,
  type RoleIndex,
} from '@deta-aditya/core'
import type { RoleItem } from '../components/role-button'
import { RoleSelector } from '../components/role-selector'
import { useExperienceState } from '../experience-store'
import { useSelectedRole } from '../hooks/use-selected-role'

const CATALOG = createRoleCatalog()
const DOWNLOADS = filterChannelsByKind(createContactChannels(), ['curriculumVitae'])

const toItems = (catalog: RoleCatalog, selected: RoleIndex): readonly RoleItem[] =>
  catalog.map((role, position) => {
    const index = parseRoleIndex(String(position), countRoles(catalog)).getOrThrow()
    const span = createCareerSpan(role)
    return {
      index,
      shortName: getRoleShortName(role),
      yearsLabel: getYearsLabel(role),
      barLeft: getLeftCss(span),
      barWidth: getWidthCss(span),
      accent: `var(${ACCENT_TEXT_TOKEN[getRoleAccent(role)]})`,
      isSelected: index === selected,
    }
  })

/** The role list. The highlighted button follows the shown role, so it flips with the fade. */
export const RoleSelectorContainer = () => {
  const shownIndex = useExperienceState((state) => state.shownIndex)
  const { selectRole } = useSelectedRole()

  return <RoleSelector roles={toItems(CATALOG, shownIndex)} downloads={DOWNLOADS} onSelect={selectRole} />
}
