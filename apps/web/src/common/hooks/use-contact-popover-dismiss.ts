import { useEffect } from 'react'
import { ContactPopoverAction } from '../units/contact-popover-action'
import { useContactPopoverDispatcher } from '../store/contact-popover-store'
import { CONTACT_AREA_ATTRIBUTE } from '../units/contact-area'

/** Closes the popover on Escape or on a click outside the contact area. */
export const useContactPopoverDismiss = (): void => {
  const dispatch = useContactPopoverDispatcher()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dispatch(ContactPopoverAction.dismissed())
    }
    const handleClick = (event: MouseEvent) => {
      const inside = event.target instanceof Element && event.target.closest(`[${CONTACT_AREA_ATTRIBUTE}]`)
      if (!inside) dispatch(ContactPopoverAction.dismissed())
    }
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleClick)
    }
  }, [dispatch])
}
