import { Option } from '@detaditya/gado'
import { createNavLinks, getNavLinkHref, getNavLinkLabel, getNavLinkPage, isCurrentNavLink } from './nav-link'

const [HOME, EXPERIENCE, PROJECTS, WRITING] = createNavLinks()

describe(createNavLinks, () => {
  it('lists Home, Experience, Projects and Writing in order', () => {
    expect(createNavLinks().map(getNavLinkLabel)).toEqual(['Home', 'Experience', 'Projects', 'Writing'])
  })

  it('names the page of each link', () => {
    expect(createNavLinks().map(getNavLinkPage)).toEqual(['home', 'experience', 'projects', 'writing'])
  })
})

describe(getNavLinkHref, () => {
  it.each([
    ['Home', HOME, '#/'],
    ['Experience', EXPERIENCE, '#/experience'],
  ])('uses a hash route for %s', (_, link, href) => {
    expect(getNavLinkHref(link!)).toEqual(Option.some(href))
  })

  it.each([
    ['Projects', PROJECTS],
    ['Writing', WRITING],
  ])('has no address for %s, which is coming soon', (_, link) => {
    expect(getNavLinkHref(link!)).toEqual(Option.none())
  })
})

describe(isCurrentNavLink, () => {
  it('is true for the link of the current page', () => {
    expect(isCurrentNavLink(HOME!, 'home')).toBe(true)
  })

  it('is false for the link of another page', () => {
    expect(isCurrentNavLink(HOME!, 'experience')).toBe(false)
  })

  it('is false for a coming soon link, even on its own page id', () => {
    expect(isCurrentNavLink(PROJECTS!, 'projects')).toBe(false)
  })
})
