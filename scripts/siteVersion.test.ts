import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { siteVersion } from './siteVersion'

/* The tests run inside the pre-commit hook, whose GIT_* variables point at this project's own index. */
const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')))
const git = (cwd: string, ...args: string[]) =>
  execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', ...args], { cwd, env, stdio: 'pipe' })

describe('siteVersion', () => {
  let dir: string
  let origin: string

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'site-version-'))
    origin = path.join(dir, 'origin')
    git(dir, 'init', '-q', '-b', 'main', origin)
    writeFileSync(path.join(origin, 'concept.md'), '---\nname: Site\nversion: 1.10\n---\n\nversion: 9.9\n')
    git(origin, 'add', '.')
    for (const message of ['one', 'two', 'three']) git(origin, 'commit', '-q', '--allow-empty', '-m', message)
  })
  afterEach(() => rmSync(dir, { recursive: true, force: true }))

  it('joins the version of concept.md and the count of commits on main', () => {
    git(origin, 'checkout', '-q', '-b', 'other')
    git(origin, 'commit', '-q', '--allow-empty', '-m', 'not on main')
    expect(siteVersion(origin)).toBe('v1.10 (build 3)')
  })

  it('counts every commit in a shallow clone', () => {
    git(dir, 'clone', '-q', '--depth', '1', `file://${origin}`, 'shallow')
    expect(siteVersion(path.join(dir, 'shallow'))).toBe('v1.10 (build 3)')
  })

  it('leaves the build out when the full history cannot be fetched', () => {
    git(dir, 'clone', '-q', '--depth', '1', `file://${origin}`, 'cut-off')
    rmSync(origin, { recursive: true })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(siteVersion(path.join(dir, 'cut-off'))).toBe('v1.10')
    expect(warn).toHaveBeenCalledOnce()
    warn.mockRestore()
  })
})
