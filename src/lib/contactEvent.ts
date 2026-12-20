/* The Umami event name for a contact link in cv.md, or undefined for a link that is not a contact. */
export function contactEvent(href: string): string | undefined {
  if (href.startsWith('mailto:')) return 'contact-email'
  if (href.startsWith('https://wa.me/')) return 'contact-whatsapp'
  if (href.startsWith('https://www.linkedin.com/')) return 'contact-linkedin'
  return undefined
}
