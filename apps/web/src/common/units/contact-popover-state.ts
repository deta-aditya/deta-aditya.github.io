import { ContactPopoverAction } from './contact-popover-action'
import { ContactPopoverCommand } from './contact-popover-command'

// --- Unit ---

export type CopyStatus = 'idle' | 'copied' | 'failed'

export type ContactPopoverState = {
  readonly isOpen: boolean
  readonly copyStatus: CopyStatus
}

// --- Constructors ---

export const createContactPopoverState = (): ContactPopoverState => ({
  isOpen: false,
  copyStatus: 'idle',
})

// --- Transformers ---

type Transition = readonly [ContactPopoverState, readonly ContactPopoverCommand[]]

export const contactPopoverReducer = (state: ContactPopoverState, action: ContactPopoverAction): Transition =>
  ContactPopoverAction.match<Transition>(action, {
    toggled: () => [{ ...state, isOpen: !state.isOpen }, []],
    dismissed: () => [{ ...state, isOpen: false }, []],
    copyPressed: ({ address }) => [state, [ContactPopoverCommand.copyEmail({ address })]],
    copySucceeded: () => [{ ...state, copyStatus: 'copied' }, [ContactPopoverCommand.resetCopyStatusLater()]],
    copyFailed: () => [{ ...state, copyStatus: 'failed' }, []],
    copyStatusReset: () => [{ ...state, copyStatus: 'idle' }, []],
  })
