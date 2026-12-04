import { Option } from '@detaditya/gado'
import { Union, type InferUnion } from '@detaditya/yamin'
import type { PageId } from './page-id'

// --- Unit ---

/** A navbar entry. A page that is not built yet is `comingSoon` and cannot be followed. */
export type NavLink = InferUnion<typeof NAV_LINK>

// --- Private ---

const NAV_LINK = Union((data) => ({
  page: data<{ readonly page: PageId; readonly label: string; readonly href: string }>(),
  comingSoon: data<{ readonly page: PageId; readonly label: string }>(),
}))

// --- Constructors ---

export const createNavLinks = (): readonly NavLink[] => [
  NAV_LINK.page({ page: 'home', label: 'Home', href: '#/' }),
  NAV_LINK.page({ page: 'experience', label: 'Experience', href: '#/experience' }),
  NAV_LINK.comingSoon({ page: 'projects', label: 'Projects' }),
  NAV_LINK.comingSoon({ page: 'writing', label: 'Writing' }),
]

// --- Selectors ---

export const getNavLinkPage = (link: NavLink): PageId => link.payload.page

export const getNavLinkLabel = (link: NavLink): string => link.payload.label

/** Where the link goes. A coming soon link goes nowhere. */
export const getNavLinkHref = (link: NavLink): Option<string> =>
  NAV_LINK.match(link, { page: ({ href }) => Option.some(href), comingSoon: () => Option.none() })

export const isCurrentNavLink = (link: NavLink, current: PageId): boolean =>
  NAV_LINK.match(link, { page: ({ page }) => page === current, comingSoon: () => false })
