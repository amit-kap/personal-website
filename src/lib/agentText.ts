/* The agent view's text (llms-full.txt) when the page was prerendered. At build time scripts/prerender.mjs hands it to
   the server render and also embeds it in agent.html as <script id="agent-source">, so the browser hydrates with the
   same text instead of an empty page. On the dev server there is neither, and the page fetches the file. */
export const AGENT_SOURCE_ID = 'agent-source'

let serverText = ''

export function setServerAgentText(text: string) {
  serverText = text
}

export function initialAgentText(): string {
  if (typeof document === 'undefined') return serverText
  const el = document.getElementById(AGENT_SOURCE_ID)
  if (!el?.textContent) return ''
  try {
    const value: unknown = JSON.parse(el.textContent)
    return typeof value === 'string' ? value : ''
  } catch {
    return ''
  }
}
