import { useEffect } from 'react'
import { useScheduler } from '../../../../common/contexts/scheduler-provider'
import { useExperienceCommandListener, useExperienceDispatcher } from '../experience-store'
import { ExperienceAction } from '../units/experience-action'
import { ExperienceCommand } from '../units/experience-command'
import { useSelectedRole } from './use-selected-role'

// The fade out before the new role is filled in. Same value as the detail transition.
const SWAP_DELAY_MS = 180

/** Keeps the page in step with the URL, and connects the swap command to the clock. */
export const useExperienceEffect = (): void => {
  const scheduler = useScheduler()
  const dispatch = useExperienceDispatcher()
  const { selectedIndex } = useSelectedRole()

  useExperienceCommandListener((command) =>
    ExperienceCommand.match(command, {
      scheduleSwap: ({ index }) => {
        scheduler.after(SWAP_DELAY_MS, () => dispatch(ExperienceAction.swapFinished({ index })))
      },
    }),
  )

  // The router is outside React, so a change of the URL has to be passed in as an action.
  useEffect(() => {
    dispatch(ExperienceAction.roleSelectedInUrl({ index: selectedIndex }))
  }, [dispatch, selectedIndex])
}
