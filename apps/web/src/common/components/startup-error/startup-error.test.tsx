import { render, screen } from '@testing-library/react'
import { StartupError } from './startup-error'

describe(StartupError, () => {
  it('names the setting that failed', () => {
    render(<StartupError settingKey="VITE_CONTACT_LOCATION" />)

    expect(screen.getByRole('alert')).toHaveTextContent('The site could not start')
    expect(screen.getByText('VITE_CONTACT_LOCATION')).toBeInTheDocument()
  })
})
