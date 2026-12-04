// --- Unit ---

/** The part of the browser clipboard this contract needs. Absent on insecure pages. */
export type CopyTextDeps = {
  readonly clipboard: { readonly writeText: (text: string) => Promise<void> } | undefined
}
