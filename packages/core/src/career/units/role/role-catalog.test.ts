import { describe, expect, it } from 'vitest'
import {
  getDurationLabel,
  getRoleAccent,
  getRoleEnd,
  getRoleHighlights,
  getRoleShortName,
  getRoleStart,
  getRoleStats,
  getRoleTitle,
  getToolsLabel,
  getKindLabel,
} from './role'
import { countRoles, createRoleCatalog, getRoleAt } from './role-catalog'
import { createEndedAt, createOngoingEnd } from './role-end'
import { parseRoleIndex, type RoleIndex } from './role-index'

const makeRoleIndex = (value: number, count = 5): RoleIndex => parseRoleIndex(String(value), count).getOrThrow()

describe('RoleCatalog', () => {
  describe('createRoleCatalog', () => {
    it('lists five roles, newest first', () => {
      const catalog = createRoleCatalog()

      expect(catalog.map(getRoleShortName)).toEqual(['Kredivo', 'Habilis', 'Tokopedia', 'Livein.id', 'Procura'])
    })

    it('titles the roles', () => {
      const catalog = createRoleCatalog()

      expect(catalog.map(getRoleTitle)).toEqual([
        'Senior Fullstack Engineer',
        'Back End Engineer',
        'Software Engineer, Web Platform & Back End',
        'IT Division Manager',
        'Front End Engineer',
      ])
    })

    it('starts each role earlier than the one before it', () => {
      const catalog = createRoleCatalog()

      expect(catalog.map(getRoleStart)).toEqual([
        { year: 2024, month: 8 },
        { year: 2023, month: 8 },
        { year: 2021, month: 7 },
        { year: 2020, month: 11 },
        { year: 2019, month: 7 },
      ])
    })

    it('marks only the newest role as ongoing', () => {
      const catalog = createRoleCatalog()

      expect(catalog.filter((role) => getRoleEnd(role).kind === 'ongoing').map(getRoleShortName)).toEqual(['Kredivo'])
    })

    it('ends each finished role in its last month worked', () => {
      const catalog = createRoleCatalog()

      expect(catalog.map(getRoleEnd)).toEqual([
        createOngoingEnd(),
        createEndedAt({ year: 2025, month: 1 }),
        createEndedAt({ year: 2024, month: 8 }),
        createEndedAt({ year: 2021, month: 3 }),
        createEndedAt({ year: 2020, month: 12 }),
      ])
    })

    it('marks the Habilis role as part time and the others as full time', () => {
      const catalog = createRoleCatalog()

      expect(catalog.map(getKindLabel)).toEqual(['Full time', 'Part time', 'Full time', 'Full time', 'Full time'])
    })

    it('gives each role its accent', () => {
      const catalog = createRoleCatalog()

      expect(catalog.map(getRoleAccent)).toEqual(['fn', 'srv', 'leaf', 'ai', 'ui'])
    })

    it('keeps the hand written duration labels', () => {
      const catalog = createRoleCatalog()

      expect(catalog.map(getDurationLabel)).toEqual([
        'Over 2 years',
        'About 1.5 years',
        'About 3 years',
        '5 months',
        '1.5 years',
      ])
    })

    it('gives every role highlights, tools and key figures', () => {
      const catalog = createRoleCatalog()

      const incomplete = catalog.filter(
        (role) => getRoleHighlights(role).length === 0 || getToolsLabel(role) === '' || getRoleStats(role).length === 0,
      )

      expect(incomplete).toEqual([])
    })

    it('lists the tools of the newest role', () => {
      const [newest] = createRoleCatalog()

      expect(getToolsLabel(newest)).toBe(
        'React, TypeScript, Go, Express, Emotion, Storybook, Rive, AWS CodeArtifact, GitHub Copilot, Claude Code',
      )
    })

    it('keeps the key figures of the newest role', () => {
      const [newest] = createRoleCatalog()

      expect(getRoleStats(newest)).toEqual([
        { figure: '8+', label: 'services maintained across 3 squads' },
        { figure: '20+', label: 'design system components' },
        { figure: '80%+', label: 'unit test coverage' },
        { figure: '50%', label: 'less Rive development time' },
      ])
    })

    it('writes the copy without em dashes', () => {
      const catalog = createRoleCatalog()

      expect(JSON.stringify(catalog)).not.toContain('—')
    })
  })

  describe('countRoles', () => {
    it('returns the number of roles', () => {
      expect(countRoles(createRoleCatalog())).toBe(5)
    })
  })

  describe('getRoleAt', () => {
    it('returns the role at that position', () => {
      const catalog = createRoleCatalog()

      expect(getRoleShortName(getRoleAt(catalog, makeRoleIndex(2)))).toBe('Tokopedia')
    })

    it('returns the newest role when the position is past the end', () => {
      const [newest] = createRoleCatalog()

      expect(getRoleAt([newest], makeRoleIndex(3))).toBe(newest)
    })
  })
})
