import { countRoles, createRoleCatalog, getNextRoleIndex, getPreviousRoleIndex } from '@deta-aditya/core'
import { useEffect, useRef } from 'react'
import { useSelectedRole } from './use-selected-role'

const ROLE_COUNT = countRoles(createRoleCatalog())

const PREVIOUS_KEYS: ReadonlySet<string> = new Set(['ArrowUp', 'ArrowLeft'])
const NEXT_KEYS: ReadonlySet<string> = new Set(['ArrowDown', 'ArrowRight'])

/** Up and left go to the previous role, down and right to the next one. */
export const useArrowNavigation = (): void => {
  const { selectedIndex, selectRole } = useSelectedRole()
  // Always read the latest role without re-listening on every change.
  const latest = useRef({ selectedIndex, selectRole })
  useEffect(() => {
    latest.current = { selectedIndex, selectRole }
  })

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { selectedIndex: current, selectRole: select } = latest.current
      const target = PREVIOUS_KEYS.has(event.key)
        ? getPreviousRoleIndex(current)
        : NEXT_KEYS.has(event.key)
          ? getNextRoleIndex(current, ROLE_COUNT)
          : null
      if (target === null) return
      event.preventDefault()
      if (target !== current) select(target)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
}
