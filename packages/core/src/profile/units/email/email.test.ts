import { Result } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import { createEmail } from './email'

describe('Email', () => {
  describe('createEmail', () => {
    it.each(['muhammaddetaaditya@gmail.com', 'a@b.co', 'first.last+tag@sub.example.org'])('accepts %s', (value) => {
      expect(createEmail(value)).toEqual(Result.ok(value))
    })

    it.each([
      ['an empty value', ''],
      ['no at sign', 'user.example.com'],
      ['no name', '@example.com'],
      ['no domain', 'user@'],
      ['no dot in the domain', 'user@example'],
      ['nothing after the dot', 'user@example.'],
      ['a space', 'us er@example.com'],
      ['two at signs', 'a@b@example.com'],
    ])('rejects a value with %s', (_, value) => {
      expect(createEmail(value)).toEqual(Result.err({ kind: 'invalidFormat' }))
    })
  })
})
