import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SiteFooter from './SiteFooter'

it('shows the version and build number', () => {
  render(<MemoryRouter><SiteFooter /></MemoryRouter>)
  expect(screen.getByText(/^v\d+\.\d+\.\d+ \(build \d+\)$/)).toBeInTheDocument()
})
