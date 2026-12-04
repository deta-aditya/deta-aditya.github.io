import { render, screen } from '@testing-library/react'
import { PageErrorBoundary } from './page-error-boundary'

const Broken = (): never => {
  throw new Error('boom')
}

describe(PageErrorBoundary, () => {
  it('shows the page when nothing fails', () => {
    render(
      <PageErrorBoundary>
        <p>fine</p>
      </PageErrorBoundary>,
    )

    expect(screen.getByText('fine')).toBeInTheDocument()
  })

  it('reports the error and shows the fallback when the page throws', () => {
    const report = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <PageErrorBoundary>
        <Broken />
      </PageErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
    expect(report).toHaveBeenCalledWith('Page error', expect.objectContaining({ message: 'boom' }))

    report.mockRestore()
  })
})
