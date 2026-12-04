import type { CopyText } from '@deta-aditya/core'
import { Result } from '@detaditya/gado'
import type { CopyTextDeps } from './copy-text-deps.clipboard'

// --- Constructors ---

/** Copies with the browser clipboard. Both a missing clipboard and a refusal are `unavailable`. */
export const createCopyText =
  (deps: CopyTextDeps): CopyText =>
  async (request) => {
    if (deps.clipboard === undefined) return Result.err({ kind: 'unavailable' })

    try {
      await deps.clipboard.writeText(request.text)
      return Result.ok(undefined)
    } catch {
      return Result.err({ kind: 'unavailable' })
    }
  }
