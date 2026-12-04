import { ContactPopoverAction } from '../units/contact-popover-action'
import { ContactPopoverCommand } from '../units/contact-popover-command'
import { useCommonUseCases } from '../contexts/common-use-case-provider'
import { useScheduler } from '../contexts/scheduler-provider'
import {
  useContactPopoverCommandListener,
  useContactPopoverDispatcher,
} from '../store/contact-popover-store'

const COPIED_LABEL_MS = 1600

/** Connects the popover commands to the copy use case and the clock. */
export const useContactPopoverEffect = (): void => {
  const { copyEmailAddress } = useCommonUseCases()
  const scheduler = useScheduler()
  const dispatch = useContactPopoverDispatcher()

  useContactPopoverCommandListener((command) =>
    ContactPopoverCommand.match(command, {
      copyEmail: async ({ address }) => {
        const result = await copyEmailAddress({ address })
        dispatch(result.isOk() ? ContactPopoverAction.copySucceeded() : ContactPopoverAction.copyFailed())
      },
      resetCopyStatusLater: () => {
        scheduler.after(COPIED_LABEL_MS, () => dispatch(ContactPopoverAction.copyStatusReset()))
      },
    }),
  )
}
