import { useEffect, useRef } from 'react'
import {
  getChannelHref,
  getChannelLabel,
  getDownloadName,
  getEmailAddress,
  type ContactChannel,
  type Email,
} from '@deta-aditya/core'
import type { CopyStatus } from '../../units/contact-popover-state'
import { CONTACT_AREA_ATTRIBUTE } from '../../units/contact-area'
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
  channels: readonly ContactChannel[]
  isOpen: boolean
  copyStatus: CopyStatus
  onToggle: () => void
  onCopy: (address: Email) => void
}

const LOCATION = 'Jakarta, Indonesia'
const LINK_KINDS: ReadonlyArray<ContactChannel['kind']> = ['linkedIn', 'gitHub']

const findEmail = (channels: readonly ContactChannel[]): Email | null =>
  channels.map((channel) => getEmailAddress(channel).getOrNull()).find((address) => address != null) ?? null

const copyLabel = (status: CopyStatus): string => (status === 'copied' ? 'Copied' : 'Copy email')

/** The "Hire me" button and the contact card it opens. */
export const ContactPopover = ({ channels, isOpen, copyStatus, onToggle, onCopy }: ContactPopoverProps) => {
  const address = findEmail(channels)
  const emailRef = useRef<HTMLParagraphElement>(null)

  // When the clipboard is unavailable, select the address so the visitor can copy it by hand.
  useEffect(() => {
    if (copyStatus !== 'failed' || emailRef.current === null) return
    window.getSelection()?.selectAllChildren(emailRef.current)
  }, [copyStatus])

  const handleCopy = () => {
    if (address !== null) onCopy(address)
  }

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
        {address !== null && (
          <p css={emailStyles} ref={emailRef}>
            {address}
          </p>
        )}
        <p>{LOCATION}</p>
        <div css={rowStyles}>
          <button css={copyStyles} type="button" onClick={handleCopy}>
            {copyLabel(copyStatus)}
          </button>
          {channels
            .filter((channel) => LINK_KINDS.includes(channel.kind))
            .map((channel) => (
              <a key={channel.kind} href={getChannelHref(channel)}>
                {getChannelLabel(channel)}
              </a>
            ))}
        </div>
        {channels
          .filter((channel) => channel.kind === 'curriculumVitae')
          .map((channel) => (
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
