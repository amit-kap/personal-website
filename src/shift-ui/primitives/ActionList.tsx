import { useContext, useState } from 'react'
import { actions, type ActionItem } from '../fixtures/fleet'
import { useHighlighted } from '../highlight'
import { Bell, Check, ClipboardCheck, Gavel, PaperPlane } from '../icons'
import { NavigateContext } from '../navigation'
import { VendorLogo } from './VendorLogo'

const kindIcon = { decide: Gavel, draft: PaperPlane, remind: Bell, rule: ClipboardCheck } as const

/* One thing to do: who or what it is about, what is needed, how long it has waited, and one button. A vendor's
   button opens its channel; the rest are done in place. */
function Action({ a }: { a: ActionItem }) {
  const lit = useHighlighted(a.id)
  const go = useContext(NavigateContext)
  const [done, setDone] = useState(false)
  const Icon = kindIcon[a.kind]
  const primary = a.kind === 'decide'
  const act = () => (a.vendor ? go?.('Channels', a.vendor) : setDone(true))
  return (
    <li className="s-action" data-widget={a.id} data-highlight={lit} data-kind={a.kind}>
      <span className="s-action-icon">{a.vendor ? <VendorLogo name={a.vendor} size={28} /> : <Icon size={15} />}</span>
      <span className="s-action-text">
        <b>{a.title}</b>
        <span>{a.detail}</span>
      </span>
      <span className="s-action-waited">{a.waited}</span>
      <button type="button" className={primary ? 's-solid s-action-btn s-action-primary' : 's-solid s-action-btn'} disabled={done} onClick={act}>
        {done ? <Check size={13} /> : <Icon size={13} />}
        {done ? a.done : a.button}
      </button>
    </li>
  )
}

/* What to do next, most pressing first. */
export function ActionList() {
  return (
    <ul className="s-actions">
      {actions.map((a) => (
        <Action key={a.id} a={a} />
      ))}
    </ul>
  )
}
