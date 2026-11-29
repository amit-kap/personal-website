import { useContext } from 'react'
import { Bell, Check, ChevronDown, Gear, ShiftMark } from '../icons'
import { NavigateContext } from '../navigation'
import { Menu } from './Menu'

const links = ['Home', 'Inventory', 'Findings', 'Assessments']

/* Pages under a link; the chevron says the link opens a menu of them. */
const pages: Record<string, string[]> = { Assessments: ['Assessment Center', 'Channels'] }

/* Top bar. `sub` is the page open under the active link. */
export function Nav({ active = 'Home', sub }: { active?: string; sub?: string }) {
  const go = useContext(NavigateContext)
  return (
    <header className="s-nav">
      <div className="s-logo s-head">
        <ShiftMark size={24} />
        Shift
      </div>
      <nav className="s-nav-links" aria-label="Shift">
        {links.map((l) =>
          pages[l] && go ? (
            <Menu
              key={l}
              below
              label={l}
              trigger={({ open, toggle }) => (
                <button type="button" className="s-nav-link" data-active={l === active} aria-haspopup="menu" aria-expanded={open} onClick={toggle}>
                  {l}
                  <ChevronDown size={11} />
                </button>
              )}
            >
              {(close) =>
                pages[l].map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="menuitem"
                    className="s-menu-item"
                    aria-current={p === sub ? 'page' : undefined}
                    onClick={() => {
                      close()
                      go(p)
                    }}
                  >
                    {p}
                    {p === sub && <Check size={13} />}
                  </button>
                ))
              }
            </Menu>
          ) : (
            <span
              key={l}
              className="s-nav-link"
              data-active={l === active}
              {...(go && { role: 'link', tabIndex: 0, onClick: () => go(l), onKeyDown: (e) => e.key === 'Enter' && go(l) })}
            >
              {l}
              {pages[l] && <ChevronDown size={11} />}
            </span>
          ),
        )}
      </nav>
      <div className="s-nav-right">
        <button type="button" className="s-icon-btn" aria-label="Notifications">
          <Bell size={15} />
        </button>
        <button type="button" className="s-icon-btn" aria-label="Settings">
          <Gear size={15} />
        </button>
        <span className="s-avatar" />
      </div>
    </header>
  )
}
