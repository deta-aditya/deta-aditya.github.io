import { render, screen } from '@testing-library/react'
import { PageLayout } from './page-layout'

describe(PageLayout, () => {
  it('shows the header and the page body', () => {
    render(
      <PageLayout header={<header>top</header>}>
        <main>body</main>
      </PageLayout>,
    )

    expect(screen.getByText('top')).toBeInTheDocument()
    expect(screen.getByText('body')).toBeInTheDocument()
  })
})
