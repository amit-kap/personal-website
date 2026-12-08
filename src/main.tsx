import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import StartMediaLoader from './lib/StartMediaLoader'

/* Keep this tree in step with src/entry-server.tsx, which prerenders the same thing at build time. */
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
    <StartMediaLoader />
  </StrictMode>
)

/* Prerendered pages (scripts/prerender.mjs) arrive with their markup in #root and hydrate it. The dev server and the
   404 page arrive empty and render from scratch. */
const root = document.getElementById('root')!
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
