import { fireEvent, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

describe('Home sections', () => {
  it('all start open, and each still closes from its label', () => {
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>)
    const toggles = [...container.querySelectorAll('.h01-fold-toggle')]
    expect(toggles).toHaveLength(3)
    for (const toggle of toggles) {
      expect(toggle).toHaveAttribute('aria-expanded', 'true')
      fireEvent.click(toggle)
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
    }
  })
})
