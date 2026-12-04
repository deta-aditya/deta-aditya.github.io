import { Result } from '@detaditya/gado'
import type { EmailError } from './email-error'

// --- Unit ---

export type Email = string & { readonly __brand: 'Email' }

// --- Private ---

// Something before the at sign, something after it, and a dot with something after that.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// --- Constructors ---

export const createEmail = (value: string): Result<Email, EmailError> => {
  if (!EMAIL_PATTERN.test(value)) return Result.err({ kind: 'invalidFormat' })

  return Result.ok(value as Email)
}
