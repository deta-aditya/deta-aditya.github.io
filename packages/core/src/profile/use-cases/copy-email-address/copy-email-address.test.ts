import { Result } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import type { CopyTextError } from '../../contracts/copy-text'
import { createEmail } from '../../units/email'
import { createCopyEmailAddress } from './copy-email-address'

const ADDRESS = createEmail('muhammaddetaaditya@gmail.com').getOrThrow()

describe('CopyEmailAddress', () => {
  describe('createCopyEmailAddress', () => {
    it('asks the clipboard to copy the address as text', async () => {
      const copiedTexts: string[] = []
      const copyEmailAddress = createCopyEmailAddress({
        copyText: async (request) => {
          copiedTexts.push(request.text)
          return Result.ok<void, CopyTextError>(undefined)
        },
      })

      await copyEmailAddress({ address: ADDRESS })

      expect(copiedTexts).toEqual(['muhammaddetaaditya@gmail.com'])
    })

    it('succeeds when the clipboard copies', async () => {
      const copyEmailAddress = createCopyEmailAddress({
        copyText: async () => Result.ok<void, CopyTextError>(undefined),
      })

      const result = await copyEmailAddress({ address: ADDRESS })

      expect(result).toEqual(Result.ok(undefined))
    })

    it('fails with clipboardUnavailable when the clipboard cannot copy', async () => {
      const copyEmailAddress = createCopyEmailAddress({
        copyText: async () => Result.err<void, CopyTextError>({ kind: 'unavailable' }),
      })

      const result = await copyEmailAddress({ address: ADDRESS })

      expect(result).toEqual(Result.err({ kind: 'clipboardUnavailable' }))
    })
  })
})
