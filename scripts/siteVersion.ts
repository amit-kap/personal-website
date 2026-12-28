import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'

/* What the footer shows, "v1.0 (build 148)": the version from concept.md and the count of commits on main.
   Both are read when Vite starts, never typed into a file. */
export function siteVersion(root: string): string {
  const header = /^---\n([\s\S]*?)\n---/.exec(readFileSync(path.join(root, 'concept.md'), 'utf8'))?.[1] ?? ''
  const version = /^version:\s*(\S+)\s*$/m.exec(header)?.[1]
  if (!version) throw new Error('concept.md has no version in its header')
  const build = buildNumber(root)
  return build ? `v${version} (build ${build})` : `v${version}`
}

/* Without a full history the count would be wrong, so it is left out: a missing number must not stop a deploy. */
function buildNumber(root: string): string | null {
  // A git hook points these at the commit in progress; the count is always of the repo at root.
  const env = { ...process.env }
  for (const key of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_PREFIX']) delete env[key]
  const git = (...args: string[]) =>
    execFileSync('git', args, { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 60000 }).trim()
  try {
    // A host may clone only the newest commits. Fetch the rest of the history, commits only.
    if (git('rev-parse', '--is-shallow-repository') === 'true') git('fetch', '--unshallow', '--filter=tree:0', 'origin')
    try {
      return git('rev-list', '--count', 'refs/heads/main')
    } catch {
      return git('rev-list', '--count', 'HEAD') // a checkout by commit has no main branch
    }
  } catch (error) {
    console.warn(`No build number in the footer: ${(error as Error).message}`)
    return null
  }
}
