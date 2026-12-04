import { Option } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import {
  createAbsentPlacement,
  createHomeAndFullstackPlacement,
  createHomePlacement,
  type LayoutPlacement,
} from './layout-placement'
import type { Placement } from './placement'
import {
  getAspectRatio,
  getImageName,
  getSpecimenFullstack,
  getSpecimenHome,
  getSpecimenStage,
  getViewBox,
  hasFullstackPlacement,
  isPortraitOnly,
  lacksPortrait,
  lacksPortraitFullstack,
  toStyleVariables,
  type Specimen,
} from './specimen'

const HOME: Placement = { x: 86, y: 52, width: 68, rotation: 0, layer: 3 }
const FULLSTACK: Placement = { x: 79.12, y: 13.5, width: 18.86, rotation: -4, layer: 2 }
const PORTRAIT_HOME: Placement = { x: 76, y: 71.88, width: 52, rotation: 0, layer: 3 }
const PORTRAIT_FULLSTACK: Placement = { x: 26, y: 54.3, width: 38, rotation: -4, layer: 2 }

const ABSENT: LayoutPlacement = createAbsentPlacement()
const home = createHomePlacement
const both = createHomeAndFullstackPlacement

const makeSpecimen = (overrides: Partial<Specimen> = {}): Specimen => ({
  imageName: 'monitor',
  stage: 'frontend',
  width: 260,
  height: 247,
  entranceStep: 4,
  fullstackEntranceStep: 7,
  landscape: both(HOME, FULLSTACK),
  portrait: home(PORTRAIT_HOME),
  ...overrides,
})

describe('Specimen', () => {
  describe('getImageName', () => {
    it('returns the image name', () => {
      expect(getImageName(makeSpecimen({ imageName: 'eye' }))).toBe('eye')
    })
  })

  describe('getSpecimenStage', () => {
    it('returns the stage the specimen belongs to', () => {
      expect(getSpecimenStage(makeSpecimen({ stage: 'backend' }))).toBe('backend')
    })
  })

  describe('getViewBox', () => {
    it('returns the photo size as a view box', () => {
      expect(getViewBox(makeSpecimen({ width: 220, height: 118 }))).toBe('0 0 220 118')
    })
  })

  describe('getAspectRatio', () => {
    it('returns the photo size as an aspect ratio', () => {
      expect(getAspectRatio(makeSpecimen({ width: 220, height: 118 }))).toBe('220/118')
    })
  })

  describe('getSpecimenHome', () => {
    it('returns the home spot of the layout', () => {
      expect(getSpecimenHome(makeSpecimen(), 'landscape')).toEqual(Option.some(HOME))
    })

    it('returns none when the specimen is absent from the layout', () => {
      expect(getSpecimenHome(makeSpecimen({ landscape: ABSENT }), 'landscape')).toEqual(Option.none())
    })
  })

  describe('getSpecimenFullstack', () => {
    it('returns the fullstack spot of a specimen that joins the fullstack stage', () => {
      expect(getSpecimenFullstack(makeSpecimen(), 'landscape')).toEqual(Option.some(FULLSTACK))
    })

    it('returns none when the specimen has only a home spot', () => {
      expect(getSpecimenFullstack(makeSpecimen(), 'portrait')).toEqual(Option.none())
    })

    it('returns the home spot for a specimen that lives in the fullstack stage', () => {
      const specimen = makeSpecimen({ stage: 'fullstack', landscape: home(HOME) })

      expect(getSpecimenFullstack(specimen, 'landscape')).toEqual(Option.some(HOME))
    })

    it('returns none for a fullstack specimen that is absent from the layout', () => {
      const specimen = makeSpecimen({ stage: 'fullstack', portrait: ABSENT })

      expect(getSpecimenFullstack(specimen, 'portrait')).toEqual(Option.none())
    })
  })

  describe('hasFullstackPlacement', () => {
    it.each([
      ['has a landscape fullstack spot', makeSpecimen({ portrait: home(PORTRAIT_HOME) }), true],
      [
        'has only a portrait fullstack spot',
        makeSpecimen({ landscape: home(HOME), portrait: both(PORTRAIT_HOME, PORTRAIT_FULLSTACK) }),
        true,
      ],
      [
        'lives in the fullstack stage',
        makeSpecimen({ stage: 'fullstack', landscape: ABSENT, portrait: home(PORTRAIT_HOME) }),
        true,
      ],
      ['has no fullstack spot', makeSpecimen({ landscape: home(HOME), portrait: home(PORTRAIT_HOME) }), false],
    ])('is %s: %s', (_, specimen, expected) => {
      expect(hasFullstackPlacement(specimen)).toBe(expected)
    })
  })

  describe('isPortraitOnly', () => {
    it('is true when the landscape layout is absent', () => {
      expect(isPortraitOnly(makeSpecimen({ landscape: ABSENT }))).toBe(true)
    })

    it('is false when the landscape layout is placed', () => {
      expect(isPortraitOnly(makeSpecimen())).toBe(false)
    })
  })

  describe('lacksPortrait', () => {
    it('is true when the portrait layout is absent', () => {
      expect(lacksPortrait(makeSpecimen({ portrait: ABSENT }))).toBe(true)
    })

    it('is false when the portrait layout is placed', () => {
      expect(lacksPortrait(makeSpecimen())).toBe(false)
    })
  })

  describe('lacksPortraitFullstack', () => {
    it('is true when portrait has only a home spot', () => {
      expect(lacksPortraitFullstack(makeSpecimen({ portrait: home(PORTRAIT_HOME) }))).toBe(true)
    })

    it('is false when portrait has a fullstack spot', () => {
      const specimen = makeSpecimen({ portrait: both(PORTRAIT_HOME, PORTRAIT_FULLSTACK) })

      expect(lacksPortraitFullstack(specimen)).toBe(false)
    })

    it('is false for a fullstack specimen, whose home spot is its fullstack spot', () => {
      const specimen = makeSpecimen({ stage: 'fullstack', portrait: home(PORTRAIT_HOME) })

      expect(lacksPortraitFullstack(specimen)).toBe(false)
    })

    it('is false when the portrait layout is absent', () => {
      expect(lacksPortraitFullstack(makeSpecimen({ portrait: ABSENT }))).toBe(false)
    })
  })

  describe('toStyleVariables', () => {
    it('writes the entrance steps and every spot of both layouts', () => {
      const specimen = makeSpecimen({ portrait: both(PORTRAIT_HOME, PORTRAIT_FULLSTACK) })

      const variables = toStyleVariables(specimen)

      expect(variables).toEqual({
        '--k': '4',
        '--kf': '7',
        '--lx': '86%',
        '--ly': '52%',
        '--lw': '68',
        '--lr': '0deg',
        '--lz': '3',
        '--lfx': '79.12%',
        '--lfy': '13.5%',
        '--lfw': '18.86',
        '--lfr': '-4deg',
        '--lfz': '2',
        '--px': '76%',
        '--py': '71.88%',
        '--pw': '52',
        '--pr': '0deg',
        '--pz': '3',
        '--pfx': '26%',
        '--pfy': '54.3%',
        '--pfw': '38',
        '--pfr': '-4deg',
        '--pfz': '2',
      })
    })

    it('leaves out the fullstack spot of a specimen that has none', () => {
      const specimen = makeSpecimen({ landscape: home(HOME), portrait: ABSENT })

      const variables = toStyleVariables(specimen)

      expect(variables).toEqual({
        '--k': '4',
        '--kf': '7',
        '--lx': '86%',
        '--ly': '52%',
        '--lw': '68',
        '--lr': '0deg',
        '--lz': '3',
      })
    })

    it('writes the home spot as the fullstack spot for a specimen that lives in the fullstack stage', () => {
      const specimen = makeSpecimen({ stage: 'fullstack', landscape: ABSENT, portrait: home(PORTRAIT_HOME) })

      const variables = toStyleVariables(specimen)

      expect(variables).toEqual({
        '--k': '4',
        '--kf': '7',
        '--px': '76%',
        '--py': '71.88%',
        '--pw': '52',
        '--pr': '0deg',
        '--pz': '3',
        '--pfx': '76%',
        '--pfy': '71.88%',
        '--pfw': '52',
        '--pfr': '0deg',
        '--pfz': '3',
      })
    })
  })
})
