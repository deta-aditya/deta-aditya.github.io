import { createContactChannels, filterChannelsByKind, findEmailAddress } from '@deta-aditya/core'
import { useConfig } from '../contexts/config-provider'
import { ContactPopover } from '../components/contact-popover'
import { SiteHeader } from '../components/site-header'
import { useContactPopoverEffect } from '../hooks/use-contact-popover-effect'
import { useContactPopoverDismiss } from '../hooks/use-contact-popover-dismiss'
import { useContactPopoverDispatcher, useContactPopoverState } from '../store/contact-popover-store'
import { ContactPopoverAction } from '../units/contact-popover-action'
import { getContactLinkKinds, getContactLocation } from '../units/config'
import { createNavLinks } from '../units/nav-link'
import type { PageId } from '../units/page-id'

const NAV_LINKS = createNavLinks()
const CHANNELS = createContactChannels()
const EMAIL = findEmailAddress(CHANNELS)
const DOWNLOADS = filterChannelsByKind(CHANNELS, ['curriculumVitae'])

type SiteHeaderContainerProps = { current: PageId }

/**
 * The navbar with its contact popover. The popover store belongs to the whole app, so this is the
 * one place that connects its commands and its dismiss listeners.
 */
export const SiteHeaderContainer = ({ current }: SiteHeaderContainerProps) => {
  useContactPopoverEffect()
  useContactPopoverDismiss()

  const config = useConfig()

  const isOpen = useContactPopoverState((state) => state.isOpen)
  const copyStatus = useContactPopoverState((state) => state.copyStatus)
  const dispatch = useContactPopoverDispatcher()

  return (
    <SiteHeader links={NAV_LINKS} current={current}>
      <ContactPopover
        location={getContactLocation(config)}
        email={EMAIL}
        links={filterChannelsByKind(CHANNELS, getContactLinkKinds(config))}
        downloads={DOWNLOADS}
        isOpen={isOpen}
        copyStatus={copyStatus}
        onToggle={() => dispatch(ContactPopoverAction.toggled())}
        onCopy={(address) => dispatch(ContactPopoverAction.copyPressed({ address }))}
      />
    </SiteHeader>
  )
}
