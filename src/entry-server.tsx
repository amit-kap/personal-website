import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'
import StartMediaLoader from './lib/StartMediaLoader'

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
