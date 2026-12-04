// --- Unit ---

/** The outside world could not copy, for example because the browser blocks the clipboard. */
export type CopyTextError = { readonly kind: 'unavailable' }
