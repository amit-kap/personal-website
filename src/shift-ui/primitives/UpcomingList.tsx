import { useState } from 'react'
import { upcoming } from '../fixtures/fleet'
import { Check } from '../icons'
import { VendorLogo } from './VendorLogo'

/* What is coming up: a date block, the vendor and what happens, and one quick action that is done in place. */
export function UpcomingList() {
  const [done, setDone] = useState<string[]>([])
  return (
    <ul className="s-upcoming">
      {upcoming.map((u) => {
        const key = `${u.vendor}-${u.day}`
        const isDone = done.includes(key)
        return (
          <li key={key}>
            <span className="s-date">
              <b>{u.day}</b>
              {u.month}
            </span>
            <VendorLogo name={u.vendor} size={20} />
            <span className="s-upcoming-text">
              <b>{u.vendor}</b>
              <span>
                {u.what} · {u.note}
              </span>
            </span>
            <button type="button" className="s-ghost s-upcoming-btn" disabled={isDone} onClick={() => setDone([...done, key])}>
              {isDone ? <Check size={12} /> : null}
              {isDone ? 'Done' : u.button}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
