import { parseRoleIndex } from '@deta-aditya/core'
import { fireEvent, render, screen } from '@testing-library/react'
import { RoleButton, type RoleItem } from './role-button'

const ROLE: RoleItem = {
  index: parseRoleIndex('2', 5).getOrThrow(),
  shortName: 'Tokopedia',
  yearsLabel: '2021 to 2024',
  barLeft: '27.27%',
  barWidth: '43.18%',
  accent: 'var(--leaf)',
  isSelected: false,
}

describe(RoleButton, () => {
  it('shows the company, the years and the timeline bar', () => {
    const { container } = render(<RoleButton role={ROLE} onSelect={() => {}} />)

    expect(screen.getByText('Tokopedia')).toBeInTheDocument()
    expect(screen.getByText('2021 to 2024')).toBeInTheDocument()
    const bar = container.querySelector<HTMLElement>('.role__bar')
    expect(bar?.style.left).toBe('27.27%')
    expect(bar?.style.width).toBe('43.18%')
  })

  it('carries its accent colour', () => {
    render(<RoleButton role={ROLE} onSelect={() => {}} />)

    expect(screen.getByRole('button').style.getPropertyValue('--a')).toBe('var(--leaf)')
  })

  it('reports whether it is the selected role', () => {
    const { rerender } = render(<RoleButton role={ROLE} onSelect={() => {}} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false')

    rerender(<RoleButton role={{ ...ROLE, isSelected: true }} onSelect={() => {}} />)

    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })

  it('reports its index when pressed', () => {
    const onSelect = vi.fn()
    render(<RoleButton role={ROLE} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole('button'))

    expect(onSelect).toHaveBeenCalledWith(ROLE.index)
  })
})
