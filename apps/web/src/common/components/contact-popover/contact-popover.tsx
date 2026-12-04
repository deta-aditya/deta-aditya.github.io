import type { Option } from '@detaditya/gado'
import { getChannelHref, getChannelLabel, getDownloadName, type ContactChannel, type Email } from '@deta-aditya/core'
import { CONTACT_AREA_ATTRIBUTE } from '../../units/contact-area'
import { getCopyStatusLabel, hasCopyFailed, type CopyStatus } from '../../units/copy-status'
import { SelectableText } from '../selectable-text'
import {
  copyStyles,
  cvStyles,
  emailStyles,
  hireStyles,
  popStyles,
  rowStyles,
  wrapStyles,
} from './contact-popover-styles'

type ContactPopoverProps = {
  location: string
  email: Option<Email>
  /** Channels shown as plain links next to the copy button. */
  links: readonly ContactChannel[]
  /** Channels shown as download buttons. */
  downloads: readonly ContactChannel[]
  isOpen: boolean
  copyStatus: CopyStatus
  onToggle: () => void
  onCopy: (address: Email) => void
}

/** The "Hire me" button and the contact card it opens. */
export const ContactPopover = ({
  location,
  email,
  links,
  downloads,
  isOpen,
  copyStatus,
  onToggle,
  onCopy,
}: ContactPopoverProps) => {
  const handleCopy = () => email.match({ some: onCopy, none: () => undefined })

  return (
    <div css={wrapStyles} {...{ [CONTACT_AREA_ATTRIBUTE]: '' }}>
      <button
        css={hireStyles}
        type="button"
        aria-expanded={isOpen}
        aria-controls="contact-popover"
        onClick={onToggle}
      >
        Hire me &rarr;
      </button>
      <div css={popStyles} id="contact-popover" hidden={!isOpen}>
        <h2>Contact</h2>
        {email.match({
          some: (address) => <SelectableText css={emailStyles} text={address} shouldSelect={hasCopyFailed(copyStatus)} />,
          none: () => null,
        })}
        <p>{location}</p>
        <div css={rowStyles}>
          <button css={copyStyles} type="button" onClick={handleCopy}>
            {getCopyStatusLabel(copyStatus)}
          </button>
          {links.map((channel) => (
            <a key={channel.kind} href={getChannelHref(channel)}>
              {getChannelLabel(channel)}
            </a>
          ))}
        </div>
        {downloads.map((channel) => (
          <a
            key={channel.kind}
            css={cvStyles}
            href={getChannelHref(channel)}
            download={getDownloadName(channel).getOrUndefined()}
          >
            {getChannelLabel(channel)}
          </a>
        ))}
      </div>
    </div>
  )
}
