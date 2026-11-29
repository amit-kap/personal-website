import { useContext } from 'react'
import { activeAssessments } from '../fixtures/assessmentCenter'
import { waitingOnVendor, waitingOnYou, withAgent } from '../fixtures/fleet'
import { NavigateContext } from '../navigation'
import { VendorLogo } from './VendorLogo'

/* Every assessment in flight at a glance: one bar split by who each waits on, then a line per group with its
   vendors' logos. A logo opens that vendor's channel. */
export function FleetStatus() {
  const go = useContext(NavigateContext)
  const groups = [
    { key: 'you', label: 'Waiting on you', items: waitingOnYou },
    { key: 'vendor', label: 'Waiting on the vendor', items: waitingOnVendor },
    { key: 'agent', label: 'With the agent', items: withAgent },
  ]
  return (
    <div className="s-status-w">
      <div className="s-status-num">
        <b className="s-head">{activeAssessments.length}</b>
        <span>assessments running</span>
      </div>
      <div className="s-pipe" role="img" aria-label={groups.map((g) => `${g.items.length} ${g.label.toLowerCase()}`).join(', ')}>
        {groups.map((g) => (
          <span key={g.key} data-part={g.key} style={{ flexGrow: g.items.length }} />
        ))}
      </div>
      <ul className="s-status-groups">
        {groups.map((g) => (
          <li key={g.key}>
            <i data-part={g.key} />
            <span>{g.label}</span>
            <span className="s-status-logos">
              {g.items.map((a) => (
                <button key={a.vendor} type="button" title={a.vendor} aria-label={`Open the ${a.vendor} channel`} onClick={() => go?.('Channels', a.vendor)}>
                  <VendorLogo name={a.vendor} size={20} />
                </button>
              ))}
            </span>
            <b>{g.items.length}</b>
          </li>
        ))}
      </ul>
    </div>
  )
}
