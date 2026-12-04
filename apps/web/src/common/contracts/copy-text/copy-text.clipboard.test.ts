import { Result } from '@detaditya/gado'
import { createCopyText } from './copy-text.clipboard'

describe(createCopyText, () => {
  it('writes the text to the clipboard', async () => {
    const written: string[] = []
    const clipboard = { writeText: async (text: string) => void written.push(text) }

    const result = await createCopyText({ clipboard })({ text: 'hello' })

    expect(result).toEqual(Result.ok(undefined))
    expect(written).toEqual(['hello'])
  })

  it('is unavailable when there is no clipboard', async () => {
    const result = await createCopyText({ clipboard: undefined })({ text: 'hello' })

    expect(result).toEqual(Result.err({ kind: 'unavailable' }))
  })

  it('is unavailable when the browser refuses the write', async () => {
    const clipboard = { writeText: async () => Promise.reject(new Error('denied')) }

    const result = await createCopyText({ clipboard })({ text: 'hello' })

    expect(result).toEqual(Result.err({ kind: 'unavailable' }))
  })
})
