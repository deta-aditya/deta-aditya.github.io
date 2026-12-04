import { render, screen } from '@testing-library/react'
import { ReplayButton } from './replay-button'

describe(ReplayButton, () => {
  it('is hidden until it is visible', () => {
    render(<ReplayButton isVisible={false} onReplay={() => {}} />)

    expect(screen.getByText('Replay intro')).not.toBeVisible()
  })

  it('reports a replay when pressed', () => {
    const onReplay = vi.fn()
    render(<ReplayButton isVisible onReplay={onReplay} />)

    screen.getByRole('button', { name: 'Replay intro' }).click()

    expect(onReplay).toHaveBeenCalledTimes(1)
  })
})
