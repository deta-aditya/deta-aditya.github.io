import { ContactPopoverAction } from './contact-popover-action'
import { ContactPopoverCommand } from './contact-popover-command'
import { createCopiedStatus, createFailedCopyStatus, createIdleCopyStatus, type CopyStatus } from './copy-status'

// --- Unit ---

export type ContactPopoverState = {
  readonly isOpen: boolean
  readonly copyStatus: CopyStatus
}

// --- Constructors ---

export const createContactPopoverState = (): ContactPopoverState => ({
  isOpen: false,
  copyStatus: createIdleCopyStatus(),
})

// --- Transformers ---

type Transition = readonly [ContactPopoverState, readonly ContactPopoverCommand[]]

export const contactPopoverReducer = (state: ContactPopoverState, action: ContactPopoverAction): Transition =>
  ContactPopoverAction.match<Transition>(action, {
    toggled: () => [{ ...state, isOpen: !state.isOpen }, []],
    dismissed: () => [{ ...state, isOpen: false }, []],
    copyPressed: ({ address }) => [state, [ContactPopoverCommand.copyEmail({ address })]],
    copySucceeded: () => [{ ...state, copyStatus: createCopiedStatus() }, [ContactPopoverCommand.resetCopyStatusLater()]],
    copyFailed: () => [{ ...state, copyStatus: createFailedCopyStatus() }, []],
    copyStatusReset: () => [{ ...state, copyStatus: createIdleCopyStatus() }, []],
  })
