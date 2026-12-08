/* Writes every route to static HTML after Vite builds: a route-specific <head> and the page's React markup inside
   #root, which main.tsx then hydrates. Crawlers that don't run JavaScript (GPTBot, ClaudeBot, PerplexityBot) read the
   whole page, and Cloudflare Pages serves each route without waiting for client-side React.
   The markup comes from src/entry-server.tsx, built here with Vite's SSR build so it shares the app's config,
   the virtual:content plugin and the fingerprinted asset URLs of the client build. */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { getSiteRoutes, notFoundMetadata, OG_IMAGE, SITE_URL } from './site-routes.mjs'

const dist = join(process.cwd(), 'dist')
const ssrOut = join(process.cwd(), 'node_modules/.cache/prerender')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: ssrOut,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
  },
})
const { render, setServerAgentText, caseStudyImageUrls } = await import(pathToFileURL(join(ssrOut, 'entry-server.mjs')).href)

/* llms-full.txt is generated before Vite runs, so its case-study images are still source filenames (vanta.webp), which
   have no URL. Point each one at its built, fingerprinted file, so an agent reading the file can open the images. */
const llmsFull = join(dist, 'llms-full.txt')
const rawAgentText = existsSync(llmsFull) ? readFileSync(llmsFull, 'utf8') : ''
if (!rawAgentText) throw new Error('dist/llms-full.txt is missing: run npm run llms before the prerender')
const imageUrls = caseStudyImageUrls()
const agentText = rawAgentText.replace(/(!\[[^\]]*\]\()(<[^>]+>|[^)\s]+)\)/g, (match, head, target) => {
  const name = target.replace(/^<|>$/g, '')
  if (/^(https?:)?\//.test(name)) return match
  const url = imageUrls[name]
  if (!url) throw new Error(`llms-full.txt: no built image for ${name}`)
  return `${head}${SITE_URL}${url})`
})
writeFileSync(llmsFull, agentText)
setServerAgentText(agentText)

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function metadataBlock({ fullTitle, title, description, type, url, noIndex = false }) {
  const safeTitle = escapeHtml(fullTitle ?? title)
  const safeDescription = escapeHtml(description)
  const safeUrl = escapeHtml(url)
  return `<!-- seo:start -->
    <title data-seo="title">${safeTitle}</title>
    <meta data-seo="description" name="description" content="${safeDescription}" />
    ${url ? `<link data-seo="canonical" rel="canonical" href="${safeUrl}" />` : ''}
    <meta data-seo="og:type" property="og:type" content="${type}" />
    <meta data-seo="og:title" property="og:title" content="${safeTitle}" />
    <meta data-seo="og:description" property="og:description" content="${safeDescription}" />
    ${url ? `<meta data-seo="og:url" property="og:url" content="${safeUrl}" />` : ''}
    <meta data-seo="og:image" property="og:image" content="${OG_IMAGE}" />
    <meta data-seo="og:image:width" property="og:image:width" content="1200" />
    <meta data-seo="og:image:height" property="og:image:height" content="630" />
    <meta data-seo="og:site_name" property="og:site_name" content="Amit Kaplinsky" />
    <meta data-seo="twitter:card" name="twitter:card" content="summary_large_image" />
    <meta data-seo="twitter:title" name="twitter:title" content="${safeTitle}" />
    <meta data-seo="twitter:description" name="twitter:description" content="${safeDescription}" />
    <meta data-seo="twitter:image" name="twitter:image" content="${OG_IMAGE}" />
    ${noIndex ? '<meta data-seo="robots" name="robots" content="noindex" />' : ''}
    <!-- seo:end -->`
}

function withMetadata(metadata, page = template) {
  const block = metadataBlock(metadata)
  const result = page.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, block)
  if (result === page) throw new Error('Missing SEO markers in index.html')
  return result
}

/* The agent view hydrates with the same text it was rendered with. JSON with < escaped can't close the script early. */
function agentSource() {
  const json = JSON.stringify(agentText).replaceAll('<', '\\u003c')
  return `<script type="application/json" id="agent-source">${json}</script>`
}

function withBody(path) {
  const markup = render(path)
  // A Suspense boundary that suspended on the server would be thrown away and re-rendered on the client.
  if (markup.includes('<!--$!-->')) throw new Error(`${path}: a Suspense boundary did not finish on the server`)
  const shell = '<div id="root"></div>'
  if (!template.includes(shell)) throw new Error('Missing <div id="root"></div> in index.html')
  const extra = path === '/agent' ? agentSource() : ''
  return template.replace(shell, () => `<div id="root">${markup}</div>${extra}`)
}

/* Write /about as about.html, not about/index.html. Pages serves a .html file at
   its clean path, but redirects a directory index to a trailing slash, which
   would contradict the canonical URLs and sitemap. */
for (const route of getSiteRoutes()) {
  const output = route.path === '/' ? join(dist, 'index.html') : join(dist, `${route.path.slice(1)}.html`)
  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, withMetadata(route, withBody(route.path)))
}

/* The 404 page stays an empty shell: the app renders it in the browser and sends the visitor home. */
writeFileSync(
  join(dist, '404.html'),
  withMetadata({ ...notFoundMetadata, url: `${SITE_URL}/404` }),
)

rmSync(ssrOut, { recursive: true, force: true })
console.log(`Prerendered ${getSiteRoutes().length} routes with their content and a 404 page`)
