// --- Unit ---

export type RoleIndexError =
  | { readonly kind: 'notAnIndex' }
  | { readonly kind: 'outOfRange' }
