import type { CopyText } from '@deta-aditya/core'
import { createCopyText, type CopyTextDeps } from './contracts/copy-text'

// --- Unit ---

export type CommonContracts = {
  readonly copyText: CopyText
}

// --- Constructors ---

export const createCommonContracts = (deps: CopyTextDeps): CommonContracts => ({
  copyText: createCopyText(deps),
})
