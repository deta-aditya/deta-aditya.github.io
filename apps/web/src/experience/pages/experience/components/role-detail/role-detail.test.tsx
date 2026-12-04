import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { RoleDetail } from './role-detail'

type Props = Parameters<typeof RoleDetail>[0]

const PROPS: Props = {
  kindLabel: 'Full time',
  title: 'Senior Fullstack Engineer',
  orgLine: 'Kredivo, Jakarta',
  spanLabel: 'August 2024 to now',
  durationLabel: 'Over 2 years',
  highlights: ['First point', 'Second point'],
  toolsLabel: 'React, Go',
  stats: [{ figure: '80%+', label: 'unit test coverage' }],
  density: 'normal',
  isSwapping: false,
  detailRef: createRef<HTMLDivElement>(),
}

const renderDetail = (overrides: Partial<Props> = {}) => render(<RoleDetail {...PROPS} {...overrides} />)

describe(RoleDetail, () => {
  it('shows the role', () => {
    renderDetail()

    expect(screen.getByText('Full time')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Senior Fullstack Engineer' })).toBeInTheDocument()
    expect(screen.getByText('Kredivo, Jakarta')).toBeInTheDocument()
    expect(screen.getByText('August 2024 to now')).toBeInTheDocument()
    expect(screen.getByText('Over 2 years')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'First point',
      'Second point',
      '80%+unit test coverage',
    ])
    expect(screen.getByText('Tools')).toBeInTheDocument()
  })

  it('announces changes politely', () => {
    renderDetail()

    expect(screen.getByRole('article')).toHaveAttribute('aria-live', 'polite')
  })

  it('fades while swapping', () => {
    const { rerender } = renderDetail()
    expect(screen.getByRole('article')).not.toHaveClass('swap')

    rerender(<RoleDetail {...PROPS} isSwapping />)

    expect(screen.getByRole('article')).toHaveClass('swap')
  })

  it('adds the density classes', () => {
    const { container, rerender } = renderDetail()
    const detail = () => container.querySelector('.detail')
    expect(detail()?.className).not.toMatch(/compact/)

    rerender(<RoleDetail {...PROPS} density="compact" />)
    expect(detail()).toHaveClass('compact')
    expect(detail()).not.toHaveClass('tight')

    rerender(<RoleDetail {...PROPS} density="tight" />)
    expect(detail()).toHaveClass('compact', 'tight')
  })

  it('hands its box to the ref', () => {
    const detailRef = createRef<HTMLDivElement>()
    renderDetail({ detailRef })

    expect(detailRef.current).toHaveClass('detail')
  })
})
