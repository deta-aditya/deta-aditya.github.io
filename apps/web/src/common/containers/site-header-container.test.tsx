import type { CopyEmailAddress } from '@deta-aditya/core'
import { Result } from '@detaditya/gado'
import { act, render, screen, waitFor } from '@testing-library/react'
import { CommonUseCaseProvider } from '../contexts/common-use-case-provider'
import { SchedulerProvider } from '../contexts/scheduler-provider'
import { ContactPopoverStoreProvider } from '../store'
import { createContactPopoverState } from '../units/contact-popover-state'
import type { Scheduler } from '../units/scheduler'
import { SiteHeaderContainer } from './site-header-container'

type Pending = { readonly delayMs: number; readonly task: () => void }

const renderHeader = (copyResult: 'ok' | 'err') => {
  const pending: Pending[] = []
  const scheduler: Scheduler = {
    after: (delayMs, task) => {
      pending.push({ delayMs, task })
      return () => {}
    },
  }
  const copyEmailAddress: CopyEmailAddress = async () =>
    copyResult === 'ok' ? Result.ok(undefined) : Result.err({ kind: 'clipboardUnavailable' })

  render(
    <SchedulerProvider scheduler={scheduler}>
      <CommonUseCaseProvider useCases={{ copyEmailAddress }}>
        <ContactPopoverStoreProvider initialState={createContactPopoverState()}>
          <SiteHeaderContainer current="home" />
        </ContactPopoverStoreProvider>
      </CommonUseCaseProvider>
    </SchedulerProvider>,
  )

  return pending
}

const hireButton = () => screen.getByRole('button', { name: /Hire me/ })

describe(SiteHeaderContainer, () => {
  it('opens the contact popover when "Hire me" is pressed', () => {
    renderHeader('ok')

    act(() => hireButton().click())

    expect(hireButton()).toHaveAttribute('aria-expanded', 'true')
  })

  it('closes the popover on Escape', () => {
    renderHeader('ok')
    act(() => hireButton().click())

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })

    expect(hireButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the popover on a click outside it', () => {
    renderHeader('ok')
    act(() => hireButton().click())

    act(() => document.body.click())

    expect(hireButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps the popover open on a click inside it', () => {
    renderHeader('ok')
    act(() => hireButton().click())

    act(() => screen.getByText('Contact').click())

    expect(hireButton()).toHaveAttribute('aria-expanded', 'true')
  })

  it('shows "Copied" for 1600ms after a successful copy', async () => {
    const pending = renderHeader('ok')
    act(() => hireButton().click())

    act(() => screen.getByRole('button', { name: 'Copy email' }).click())
    await waitFor(() => expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument())
    act(() => pending[0]?.task())

    expect(pending[0]?.delayMs).toBe(1600)
    expect(screen.getByRole('button', { name: 'Copy email' })).toBeInTheDocument()
  })

  it('selects the address when the clipboard is unavailable', async () => {
    renderHeader('err')
    act(() => hireButton().click())

    act(() => screen.getByRole('button', { name: 'Copy email' }).click())

    await waitFor(() => expect(window.getSelection()?.toString()).toBe('muhammaddetaaditya@gmail.com'))
  })
})
