import { getChannelHref, getChannelLabel, type ContactChannel } from '@deta-aditya/core'
import type { PropsWithChildren } from 'react'
import { baseStyles } from './hero-footer-styles'

type HeroFooterProps = PropsWithChildren<{ channels: readonly ContactChannel[] }>

const PROFILE_KINDS: ReadonlyArray<ContactChannel['kind']> = ['gitHub', 'youTube']

/** Two quiet labels on the left, profile links and the replay button on the right. */
export const HeroFooter = ({ channels, children }: HeroFooterProps) => (
  <footer css={baseStyles}>
    <dl className="spec">
      <div>
        <dt>Habitat</dt>
        <dd>TypeScript, React</dd>
      </div>
      <div>
        <dt>Method</dt>
        <dd>Functional design, clean architecture</dd>
      </div>
    </dl>
    <nav className="links" aria-label="Profiles">
      {channels
        .filter((channel) => PROFILE_KINDS.includes(channel.kind))
        .map((channel) => (
          <a key={channel.kind} href={getChannelHref(channel)}>
            {getChannelLabel(channel)}
          </a>
        ))}
      {children}
    </nav>
  </footer>
)
