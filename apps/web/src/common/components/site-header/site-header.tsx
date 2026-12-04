import type { PropsWithChildren } from 'react'
import { gutterStyles } from '../../styles/gutter-styles'
import {
  getNavLinkHref,
  getNavLinkLabel,
  getNavLinkPage,
  isCurrentNavLink,
  type NavLink,
} from '../../units/nav-link'
import type { PageId } from '../../units/page-id'
import { headerStyles, hireSlotStyles, nameStyles, navStyles, rowStyles } from './site-header-styles'

type SiteHeaderProps = PropsWithChildren<{
  links: readonly NavLink[]
  current: PageId
}>

type NavItemProps = { link: NavLink; current: PageId }

const NavItem = ({ link, current }: NavItemProps) =>
  getNavLinkHref(link).match({
    some: (href) => (
      <a href={href} aria-current={isCurrentNavLink(link, current) ? 'page' : undefined}>
        {getNavLinkLabel(link)}
      </a>
    ),
    none: () => (
      <a role="link" aria-disabled="true" title="Coming soon">
        {getNavLinkLabel(link)}
      </a>
    ),
  })

/** The navbar. The hire button and its popover come in as children, so this stays presentational. */
export const SiteHeader = ({ links, current, children }: SiteHeaderProps) => (
  <header css={headerStyles}>
    <div css={gutterStyles}>
      <div css={rowStyles}>
        <p css={nameStyles}>
          <b>Deta</b>
          <span>Aditya</span>
        </p>
        <nav css={navStyles} aria-label="Pages">
          {links.map((link) => (
            <NavItem key={getNavLinkPage(link)} link={link} current={current} />
          ))}
        </nav>
        <div css={hireSlotStyles}>{children}</div>
      </div>
    </div>
  </header>
)
