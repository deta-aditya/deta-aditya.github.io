import { createEmail } from '@deta-aditya/core'
import { ContactPopoverAction } from './contact-popover-action'
import { ContactPopoverCommand } from './contact-popover-command'
import {
  contactPopoverReducer,
  createContactPopoverState,
  type ContactPopoverState,
} from './contact-popover-state'

const ADDRESS = createEmail('someone@example.com').getOrThrow()
const open: ContactPopoverState = { isOpen: true, copyStatus: 'idle' }

describe(createContactPopoverState, () => {
  it('starts closed with nothing copied', () => {
    expect(createContactPopoverState()).toEqual({ isOpen: false, copyStatus: 'idle' })
  })
})

describe(contactPopoverReducer, () => {
  it('opens a closed popover when toggled', () => {
    const [state, commands] = contactPopoverReducer(createContactPopoverState(), ContactPopoverAction.toggled())

    expect(state.isOpen).toBe(true)
    expect(commands).toEqual([])
  })

  it('closes an open popover when toggled', () => {
    const [state] = contactPopoverReducer(open, ContactPopoverAction.toggled())

    expect(state.isOpen).toBe(false)
  })

  it('closes the popover when dismissed', () => {
    const [state] = contactPopoverReducer(open, ContactPopoverAction.dismissed())

    expect(state.isOpen).toBe(false)
  })

  it('asks to copy the address when copy is pressed', () => {
    const [state, commands] = contactPopoverReducer(open, ContactPopoverAction.copyPressed({ address: ADDRESS }))

    expect(state).toBe(open)
    expect(commands).toEqual([ContactPopoverCommand.copyEmail({ address: ADDRESS })])
  })

  it('shows "copied" and asks for a reset when the copy succeeds', () => {
    const [state, commands] = contactPopoverReducer(open, ContactPopoverAction.copySucceeded())

    expect(state.copyStatus).toBe('copied')
    expect(commands).toEqual([ContactPopoverCommand.resetCopyStatusLater()])
  })

  it('marks the copy as failed when the clipboard is unavailable', () => {
    const [state, commands] = contactPopoverReducer(open, ContactPopoverAction.copyFailed())

    expect(state.copyStatus).toBe('failed')
    expect(commands).toEqual([])
  })

  it('returns to idle when the copy status is reset', () => {
    const [state] = contactPopoverReducer({ isOpen: true, copyStatus: 'copied' }, ContactPopoverAction.copyStatusReset())

    expect(state.copyStatus).toBe('idle')
  })
})
