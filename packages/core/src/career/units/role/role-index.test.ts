import { Result } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import {
  createFirstRoleIndex,
  getNextRoleIndex,
  getPreviousRoleIndex,
  parseRoleIndex,
  type RoleIndex,
} from './role-index'

const makeRoleIndex = (value: number, count = 5): RoleIndex => parseRoleIndex(String(value), count).getOrThrow()

describe('RoleIndex', () => {
  describe('createFirstRoleIndex', () => {
    it('points at the newest role', () => {
      expect(createFirstRoleIndex()).toBe(0)
    })
  })

  describe('parseRoleIndex', () => {
    it.each([
      ['0', 0],
      ['3', 3],
      ['4', 4],
      ['02', 2],
    ])('accepts %s', (text, expected) => {
      expect(parseRoleIndex(text, 5)).toEqual(Result.ok(expected))
    })

    it.each(['5', '99'])('rejects %s as out of range', (text) => {
      expect(parseRoleIndex(text, 5)).toEqual(Result.err({ kind: 'outOfRange' }))
    })

    it.each(['', 'abc', '-1', '1.5', '2 ', ' 2', '1e1'])('rejects "%s" as not an index', (text) => {
      expect(parseRoleIndex(text, 5)).toEqual(Result.err({ kind: 'notAnIndex' }))
    })

    it.each([undefined, null, 2, {}])('rejects %s because it is not text', (value) => {
      expect(parseRoleIndex(value, 5)).toEqual(Result.err({ kind: 'notAnIndex' }))
    })
  })

  describe('getNextRoleIndex', () => {
    it('moves to the next role', () => {
      expect(getNextRoleIndex(makeRoleIndex(1), 5)).toBe(2)
    })

    it('stays on the last role', () => {
      expect(getNextRoleIndex(makeRoleIndex(4), 5)).toBe(4)
    })
  })

  describe('getPreviousRoleIndex', () => {
    it('moves to the previous role', () => {
      expect(getPreviousRoleIndex(makeRoleIndex(3))).toBe(2)
    })

    it('stays on the first role', () => {
      expect(getPreviousRoleIndex(makeRoleIndex(0))).toBe(0)
    })
  })
})
