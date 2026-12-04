import { render, screen } from '@testing-library/react'
import { SelectableText } from './selectable-text'

const selectedText = () => window.getSelection()?.toString() ?? ''

afterEach(() => window.getSelection()?.removeAllRanges())

describe(SelectableText, () => {
  it('shows the text without selecting it', () => {
    render(<SelectableText text="a@b.co" shouldSelect={false} />)

    expect(screen.getByText('a@b.co')).toBeInTheDocument()
    expect(selectedText()).toBe('')
  })

  it('selects the text when asked to', () => {
    const { rerender } = render(<SelectableText text="a@b.co" shouldSelect={false} />)

    rerender(<SelectableText text="a@b.co" shouldSelect />)

    expect(selectedText()).toBe('a@b.co')
  })

  it('selects at once when it starts selected', () => {
    render(<SelectableText text="a@b.co" shouldSelect />)

    expect(selectedText()).toBe('a@b.co')
  })
})
