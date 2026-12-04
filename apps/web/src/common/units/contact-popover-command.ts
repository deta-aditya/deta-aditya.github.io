import type { Email } from '@deta-aditya/core'
import { Union, type InferUnion } from '@detaditya/yamin'

// --- Unit ---

export type ContactPopoverCommand = InferUnion<typeof ContactPopoverCommand>

// --- Constructors ---

/** Jobs the popover needs from the outside world. The same name holds the type and its constructors. */
export const ContactPopoverCommand = Union((data) => ({
  copyEmail: data<{ readonly address: Email }>(),
  resetCopyStatusLater: null,
}))
