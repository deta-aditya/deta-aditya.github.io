import { createContactChannels } from '@deta-aditya/core'
import { render, screen } from '@testing-library/react'
import { ContactPopover } from './contact-popover'

const channels = createContactChannels()

type Overrides = Partial<Parameters<typeof ContactPopover>[0]>

const renderPopover = (overrides: Overrides = {}) =>
  render(
    <ContactPopover
      channels={channels}
      isOpen
      copyStatus="idle"
      onToggle={() => {}}
      onCopy={() => {}}
      {...overrides}
    />,
  )

describe(ContactPopover, () => {
  it('shows the email as selectable text and the profile links', () => {
    renderPopover()

    expect(screen.getByText('muhammaddetaaditya@gmail.com')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/deta-aditya')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/deta-aditya')
  })

  it('offers the CV as a download', () => {
    renderPopover()

    const link = screen.getByRole('link', { name: 'Download CV (PDF)' })

    expect(link).toHaveAttribute('href', 'cv/Deta_Aditya_CV.pdf')
    expect(link).toHaveAttribute('download', 'Deta_Aditya_CV.pdf')
  })

  it('never shows a phone number', () => {
    const { container } = renderPopover()

    expect(container.textContent).not.toMatch(/\+?\d[\d\s-]{8,}/)
  })

  it('reports the email address when copy is pressed', () => {
    const onCopy = vi.fn()
    renderPopover({ onCopy })

    screen.getByRole('button', { name: 'Copy email' }).click()

    expect(onCopy).toHaveBeenCalledWith('muhammaddetaaditya@gmail.com')
  })

  it('reports a toggle when the hire button is pressed', () => {
    const onToggle = vi.fn()
    renderPopover({ onToggle })

    screen.getByRole('button', { name: /Hire me/ }).click()

    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('exposes the open state on the hire button', () => {
    renderPopover({ isOpen: false })

    expect(screen.getByRole('button', { name: /Hire me/ })).toHaveAttribute('aria-expanded', 'false')
  })

  it('labels the copy button "Copied" after a successful copy', () => {
    renderPopover({ copyStatus: 'copied' })

    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument()
  })

  it('selects the address when the clipboard is unavailable', () => {
    renderPopover({ copyStatus: 'failed' })

    expect(window.getSelection()?.toString()).toBe('muhammaddetaaditya@gmail.com')
  })
})
