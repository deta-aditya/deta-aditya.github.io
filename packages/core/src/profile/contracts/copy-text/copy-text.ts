import type { Result } from '@detaditya/gado'
import type { CopyTextError } from './copy-text-error'
import type { CopyTextRequest } from './copy-text-request'

// --- Unit ---

export type CopyText = (request: CopyTextRequest) => Promise<Result<void, CopyTextError>>
