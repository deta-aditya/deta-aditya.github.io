import { createEmail } from '@deta-aditya/core'
import { Result } from '@detaditya/gado'
import { createCommonContracts } from './common-contracts'
import { createCommonUseCases } from './common-use-cases'

describe(createCommonUseCases, () => {
  it('copies the email address through the clipboard contract', async () => {
    const written: string[] = []
    const clipboard = { writeText: async (text: string) => void written.push(text) }
    const useCases = createCommonUseCases(createCommonContracts({ clipboard }))

    const result = await useCases.copyEmailAddress({ address: createEmail('a@b.co').getOrThrow() })

    expect(result).toEqual(Result.ok(undefined))
    expect(written).toEqual(['a@b.co'])
  })

  it('reports an unavailable clipboard', async () => {
    const useCases = createCommonUseCases(createCommonContracts({ clipboard: undefined }))

    const result = await useCases.copyEmailAddress({ address: createEmail('a@b.co').getOrThrow() })

    expect(result).toEqual(Result.err({ kind: 'clipboardUnavailable' }))
  })
})
