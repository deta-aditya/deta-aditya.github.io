import type { Result } from '@detaditya/gado'
import type { CopyEmailAddressDeps } from './copy-email-address-deps'
import type { CopyEmailAddressError } from './copy-email-address-error'
import type { CopyEmailAddressRequest } from './copy-email-address-request'

// --- Unit ---

export type CopyEmailAddress = (
  request: CopyEmailAddressRequest,
) => Promise<Result<void, CopyEmailAddressError>>

// --- Constructors ---

export const createCopyEmailAddress =
  (deps: CopyEmailAddressDeps): CopyEmailAddress =>
  async (request) => {
    const copied = await deps.copyText({ text: request.address })

    return copied.mapErr((): CopyEmailAddressError => ({ kind: 'clipboardUnavailable' }))
  }
