import type { CopyEmailAddress } from '@deta-aditya/core'
import { Result } from '@detaditya/gado'
import { act, render, screen, waitFor } from '@testing-library/react'
import { ConfigProvider } from '../contexts/config-provider'
import { CommonUseCaseProvider } from '../contexts/common-use-case-provider'
import { SchedulerProvider } from '../contexts/scheduler-provider'
import { ContactPopoverStoreProvider } from '../store'
import { createContactPopoverState } from '../units/contact-popover-state'
import { parseConfig } from '../units/config'
import type { Scheduler } from '../units/scheduler'
import { SiteHeaderContainer } from './site-header-container'

type Pending = { readonly delayMs: number; readonly task: () => void }

const DEFAULT_SETTINGS = { VITE_CONTACT_LOCATION: 'Jakarta, Indonesia', VITE_CONTACT_LINK_KINDS: 'linkedIn,gitHub' }

const renderHeader = (copyResult: 'ok' | 'err', settings: Record<string, string> = DEFAULT_SETTINGS) => {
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
    <ConfigProvider config={parseConfig(settings).getOrThrow()}>
      <SchedulerProvider scheduler={scheduler}>
        <CommonUseCaseProvider useCases={{ copyEmailAddress }}>
          <ContactPopoverStoreProvider initialState={createContactPopoverState()}>
            <SiteHeaderContainer current="home" />
          </ContactPopoverStoreProvider>
        </CommonUseCaseProvider>
      </SchedulerProvider>
    </ConfigProvider>,
  )

  return pending
}

const hireButton = () => screen.getByRole('button', { name: /Hire me/ })

describe(SiteHeaderContainer, () => {
  it('shows the location and the links named in the config', () => {
    renderHeader('ok', { VITE_CONTACT_LOCATION: 'Bandung, Indonesia', VITE_CONTACT_LINK_KINDS: 'gitHub' })

    expect(screen.getByText('Bandung, Indonesia', { exact: false })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub', hidden: true })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'LinkedIn', hidden: true })).not.toBeInTheDocument()
  })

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
