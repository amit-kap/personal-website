import { useState } from 'react'
import { audits } from '../fixtures/fleet'
import { Check, Download } from '../icons'

/* Upcoming audits and how ready the vendor evidence is for each: a bar, the days left, and an export. */
export function AuditList() {
  const [exported, setExported] = useState<string[]>([])
  return (
    <ul className="s-audits">
      {audits.map((a) => {
        const tone = a.ready >= 85 ? 'good' : a.ready >= 70 ? 'mid' : 'low'
        const isDone = exported.includes(a.name)
        return (
          <li key={a.name}>
            <div className="s-audit-top">
              <b>{a.name}</b>
              <span>
                {a.when} · {a.days} days
              </span>
            </div>
            <div className="s-audit-bar">
              <span className="s-audit-track">
                <span data-tone={tone} style={{ width: `${a.ready}%` }} />
              </span>
              <b data-tone={tone}>{a.ready}%</b>
            </div>
            <div className="s-audit-foot">
              <span>{a.vendors}</span>
              <button type="button" className="s-link" disabled={isDone} onClick={() => setExported([...exported, a.name])}>
                {isDone ? <Check size={11} /> : <Download size={11} />}
                {isDone ? 'Evidence exported' : 'Export evidence'}
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
