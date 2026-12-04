import { getConfigErrorKey, getContactLinkKinds, getContactLocation, parseConfig } from './config'

const VALID = { VITE_CONTACT_LOCATION: 'Jakarta, Indonesia', VITE_CONTACT_LINK_KINDS: 'linkedIn, gitHub' }

describe(parseConfig, () => {
  it('reads the location and the link kinds', () => {
    const config = parseConfig(VALID).getOrThrow()

    expect(getContactLocation(config)).toBe('Jakarta, Indonesia')
    expect(getContactLinkKinds(config)).toEqual(['linkedIn', 'gitHub'])
  })

  it('trims the location and ignores empty parts of the list', () => {
    const config = parseConfig({ VITE_CONTACT_LOCATION: '  Bandung ', VITE_CONTACT_LINK_KINDS: ',gitHub,' }).getOrThrow()

    expect(getContactLocation(config)).toBe('Bandung')
    expect(getContactLinkKinds(config)).toEqual(['gitHub'])
  })

  it('accepts an empty list of links', () => {
    expect(getContactLinkKinds(parseConfig({ ...VALID, VITE_CONTACT_LINK_KINDS: '' }).getOrThrow())).toEqual([])
  })

  it.each([
    ['a missing location', { VITE_CONTACT_LINK_KINDS: 'gitHub' }, 'VITE_CONTACT_LOCATION'],
    ['a blank location', { ...VALID, VITE_CONTACT_LOCATION: '   ' }, 'VITE_CONTACT_LOCATION'],
    ['missing link kinds', { VITE_CONTACT_LOCATION: 'Jakarta' }, 'VITE_CONTACT_LINK_KINDS'],
    ['an unknown link kind', { ...VALID, VITE_CONTACT_LINK_KINDS: 'gitHub,fax' }, 'VITE_CONTACT_LINK_KINDS'],
    ['a value that is not text', { ...VALID, VITE_CONTACT_LOCATION: 3 }, 'VITE_CONTACT_LOCATION'],
  ])('fails for %s and names the key', (_name, source, key) => {
    const result = parseConfig(source)

    expect(result.isOk()).toBe(false)
    expect(getConfigErrorKey(result.getErr().getOrThrow())).toBe(key)
  })

  it('fails when the source is not an object', () => {
    expect(parseConfig(undefined).isOk()).toBe(false)
  })
})
