import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'
import StartMediaLoader from './lib/StartMediaLoader'
import { getAllCaseStudies } from './lib/content'

/* Used only by scripts/prerender.mjs at build time: the markup of one route, which main.tsx then hydrates.
   Keep the tree in step with main.tsx, or hydration falls out of step. */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
      <StartMediaLoader />
    </StrictMode>,
  )
}

export { setServerAgentText } from './lib/agentText'

/* Built URL of every case-study image, by source filename, so the prerender can point llms-full.txt at real files. */
export function caseStudyImageUrls(): Record<string, string> {
  return Object.fromEntries(getAllCaseStudies().flatMap((s) => Object.entries(s.bodyImages).map(([name, image]) => [name, image.src])))
}
