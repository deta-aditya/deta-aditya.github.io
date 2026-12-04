import {
  countRoles,
  createFirstRoleIndex,
  createRoleCatalog,
  parseRoleIndex,
  type RoleIndex,
} from '@deta-aditya/core'
import { useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const ROLE_COUNT = countRoles(createRoleCatalog())

type SelectedRole = {
  readonly selectedIndex: RoleIndex
  readonly selectRole: (index: RoleIndex) => void
}

/**
 * The selected role lives in the URL (`#/experience/2`), so it is read from there and never copied
 * into state. A missing or wrong number means the first role. Selecting replaces the history entry.
 */
export const useSelectedRole = (): SelectedRole => {
  const { n } = useParams()
  const navigate = useNavigate()

  const selectedIndex = parseRoleIndex(n, ROLE_COUNT).getOr(createFirstRoleIndex())
  const selectRole = useCallback(
    (index: RoleIndex) => void navigate(`/experience/${index}`, { replace: true }),
    [navigate],
  )

  return { selectedIndex, selectRole }
}
