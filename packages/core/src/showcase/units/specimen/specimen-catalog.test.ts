import { createHomeAndFullstackPlacement, createHomePlacement } from './layout-placement'
import { describe, expect, it } from 'vitest'
import {
  getImageName,
  getSpecimenStage,
  hasFullstackPlacement,
  isPortraitOnly,
  lacksPortrait,
  lacksPortraitFullstack,
} from './specimen'
import { createSpecimenCatalog } from './specimen-catalog'

describe('SpecimenCatalog', () => {
  describe('createSpecimenCatalog', () => {
    it('lists 71 specimens', () => {
      const catalog = createSpecimenCatalog()

      expect(catalog).toHaveLength(71)
    })

    it('uses 67 distinct images', () => {
      const catalog = createSpecimenCatalog()

      expect(new Set(catalog.map(getImageName)).size).toBe(67)
    })

    it.each([
      [13, 'frontend'],
      [13, 'backend'],
      [15, 'aiNative'],
      [12, 'functional'],
      [12, 'architecture'],
      [6, 'fullstack'],
    ])('puts %i specimens in the %s stage', (count, stage) => {
      const catalog = createSpecimenCatalog()

      expect(catalog.filter((specimen) => getSpecimenStage(specimen) === stage)).toHaveLength(count)
    })

    it.each([
      [17, 'join the fullstack stage', hasFullstackPlacement],
      [57, 'are in portrait without a fullstack spot', lacksPortraitFullstack],
      [3, 'are missing from portrait', lacksPortrait],
      [4, 'exist only in portrait', isPortraitOnly],
    ])('has %i specimens that %s', (count, _, test) => {
      const catalog = createSpecimenCatalog()

      expect(catalog.filter(test)).toHaveLength(count)
    })

    it('places every specimen in at least one layout', () => {
      const catalog = createSpecimenCatalog()

      const nowhere = catalog.filter((specimen) => isPortraitOnly(specimen) && lacksPortrait(specimen))

      expect(nowhere).toEqual([])
    })

    it('uses the same image for more than one specimen when it appears twice', () => {
      const catalog = createSpecimenCatalog()

      expect(catalog.filter((specimen) => getImageName(specimen) === 'setsquare')).toHaveLength(2)
    })

    it('starts with the frontend monitor', () => {
      const catalog = createSpecimenCatalog()

      expect(catalog[0]).toEqual({
        imageName: 'monitor',
        stage: 'frontend',
        width: 260,
        height: 247,
        entranceStep: 0,
        fullstackEntranceStep: 0,
        landscape: createHomeAndFullstackPlacement(
          { x: 86, y: 52, width: 68, rotation: 0, layer: 3 },
          { x: 79.12, y: 13.5, width: 18.86, rotation: 0, layer: 2 },
        ),
        portrait: createHomePlacement({ x: 76, y: 71.88, width: 52, rotation: 0, layer: 3 }),
      })
    })
  })
})
