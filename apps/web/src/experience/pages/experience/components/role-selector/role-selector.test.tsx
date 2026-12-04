import { createContactChannels, filterChannelsByKind, parseRoleIndex } from '@deta-aditya/core'
import { fireEvent, render, screen } from '@testing-library/react'
import type { RoleItem } from '../role-button'
import { RoleSelector } from './role-selector'

const item = (position: string, shortName: string): RoleItem => ({
  index: parseRoleIndex(position, 5).getOrThrow(),
  shortName,
  yearsLabel: '2020 to 2021',
  barLeft: '0%',
  barWidth: '10%',
  accent: 'var(--ui)',
  isSelected: position === '0',
})

const DOWNLOADS = filterChannelsByKind(createContactChannels(), ['curriculumVitae'])
const ROLES = [item('0', 'Kredivo'), item('1', 'Habilis')]

describe(RoleSelector, () => {
  it('has the page title and the start of the career', () => {
    render(<RoleSelector roles={ROLES} downloads={DOWNLOADS} onSelect={() => {}} />)

    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument()
    expect(screen.getByText('July 2019 to now')).toBeInTheDocument()
  })

  it('offers the CV download', () => {
    render(<RoleSelector roles={ROLES} downloads={DOWNLOADS} onSelect={() => {}} />)

    const link = screen.getByRole('link', { name: /Download full CV/ })
    expect(link).toHaveAttribute('href', expect.stringContaining('Deta_Aditya_CV.pdf'))
    expect(link).toHaveAttribute('download', 'Deta_Aditya_CV.pdf')
  })

  it('lists every role and reports the pressed one', () => {
    const onSelect = vi.fn()
    render(<RoleSelector roles={ROLES} downloads={DOWNLOADS} onSelect={onSelect} />)

    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: /Habilis/ }))

    expect(onSelect).toHaveBeenCalledWith(ROLES[1]?.index)
  })

  it('shows no download link when there is no CV channel', () => {
    render(<RoleSelector roles={ROLES} downloads={[]} onSelect={() => {}} />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
