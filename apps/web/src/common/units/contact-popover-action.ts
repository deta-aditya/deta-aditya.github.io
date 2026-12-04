import type { Email } from '@deta-aditya/core'
import { Union, type InferUnion } from '@detaditya/yamin'

// --- Unit ---

export type ContactPopoverAction = InferUnion<typeof ContactPopoverAction>

// --- Constructors ---

/** Everything that can happen to the contact popover. The same name holds the type and its constructors. */
export const ContactPopoverAction = Union((data) => ({
  toggled: null,
  dismissed: null,
  copyPressed: data<{ readonly address: Email }>(),
  copySucceeded: null,
  copyFailed: null,
  copyStatusReset: null,
}))
