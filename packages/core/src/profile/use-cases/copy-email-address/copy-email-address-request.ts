import type { Email } from '../../units/email'

// --- Unit ---

/** Only a checked address can be copied, never arbitrary text. */
export type CopyEmailAddressRequest = { readonly address: Email }
