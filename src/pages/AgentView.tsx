import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './home01.css'
import SiteFooter from './SiteFooter'
import { initialAgentText } from '@/lib/agentText'
import { getAllCaseStudies, type ContentImage } from '@/lib/content'

const base = import.meta.env.BASE_URL

/* llms-full.txt keeps the case studies' image references as their source filenames (vanta.webp), which have no URL of
   their own: Vite fingerprints them. Look each one up among the case studies' images to show the built file. */
const imagesByName = new Map<string, ContentImage>(getAllCaseStudies().flatMap((s) => Object.entries(s.bodyImages)))

/* The agent view: the site as plain, machine-readable text (llms-full.txt), in the new pages' column. */
export default function AgentView() {
  const [text, setText] = useState(initialAgentText)
  const [failed, setFailed] = useState(false)
  const prerendered = text !== ''

  useEffect(() => {
    if (prerendered) return
    let active = true
    fetch(`${base}llms-full.txt`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.text()
      })
      .then((t) => active && setText(t))
      .catch(() => active && setFailed(true))
    return () => {
      active = false
    }
  }, [prerendered])

  return (
    <div className="h01 h01-placeholder">
      <div className="h01-rail" aria-hidden="true" />
      <main className="h01-col h01-agent">
        <Link className="h01-logo" to="/" aria-label="Amit Kaplinsky, home">
          <img src={`${base}home01/ak-logo.svg`} alt="" width={80} height={45} />
        </Link>
        <h1 className="h01-title">Agent view</h1>
        <p className="h01-role">
          The site as plain text for AI agents. Also at <a href={`${base}llms-full.txt`}>llms-full.txt</a>.
        </p>
        <article className="h01-md">
          {failed ? <p>The text could not be loaded.</p> : (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ src = '', alt }) => {
                  const image = imagesByName.get(decodeURIComponent(src))
                  if (!image) return null
                  return <img src={image.src} width={image.width} height={image.height} alt={alt ?? ''} loading="lazy" />
                },
              }}
            >
              {text}
            </ReactMarkdown>
          )}
        </article>
        <SiteFooter />
      </main>
    </div>
  )
}
