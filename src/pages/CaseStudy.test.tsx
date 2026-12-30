import { fireEvent, render } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import CaseStudy from './CaseStudy'
import { getAllCaseStudies } from '@/lib/content'

describe.each(getAllCaseStudies().map((s) => [s.slug]))('%s', (slug) => {
  it('opens every article image full screen, without rebuilding the article', () => {
    const showModal = vi.fn()
    HTMLDialogElement.prototype.showModal = showModal // jsdom has no showModal
    const { container } = render(
      <MemoryRouter initialEntries={[`/${slug}`]}>
        <Routes><Route path="/:slug" element={<CaseStudy />} /></Routes>
      </MemoryRouter>,
    )
    const images = [...container.querySelectorAll('.h01-prose img')]
    expect(images.length).toBeGreaterThan(0)
    images.forEach((img, i) => {
      const button = img.closest('button')!
      fireEvent.click(button)
      expect(showModal).toHaveBeenCalledTimes(i + 1)
      expect(container.querySelector('.h01-shown')).toHaveAttribute('src', img.getAttribute('src'))
      expect(button.isConnected).toBe(true) // so closing returns focus to it
    })
  })
})
