import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CvPage from './CvPage'
import Home from './Home'

const CONTACT = /^(mailto:|https:\/\/(wa\.me|www\.linkedin\.com|x\.com|github\.com)\/)|\.pdf$/

/* The 2026-11-19 rebuild dropped these attributes without anyone noticing, and a month of contact clicks was lost. */
describe.each([
  ['Home', Home, ['contact-email', 'contact-email', 'download-cv', 'contact-linkedin', 'contact-x', 'contact-github']],
  ['CV', CvPage, ['download-cv', 'contact-email', 'contact-whatsapp', 'contact-linkedin']],
])('%s contact links', (_, Page, events) => {
  it('all carry their Umami event', () => {
    const { container } = render(<MemoryRouter><Page /></MemoryRouter>)
    const links = [...container.querySelectorAll('a')].filter((a) => CONTACT.test(a.getAttribute('href') ?? ''))
    expect(links.map((a) => a.dataset.umamiEvent)).toEqual(events)
    for (const a of links) expect(a.dataset.umamiEventLocation).toBeTruthy()
  })

  it('downloads the PDF, which Umami only leaves alone on a _blank link', () => {
    const { container } = render(<MemoryRouter><Page /></MemoryRouter>)
    const pdf = container.querySelector('a[href$=".pdf"]')
    expect(pdf).toHaveAttribute('download')
    expect(pdf).toHaveAttribute('target', '_blank')
  })
})
