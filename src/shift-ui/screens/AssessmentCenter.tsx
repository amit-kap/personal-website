import { useContext } from 'react'
import { actions, audits, coverage, fleetAsk, hoursSaved, trendMonths, upcoming, valueTiles } from '../fixtures/fleet'
import { Kebab, Refresh } from '../icons'
import { NavigateContext } from '../navigation'
import { ActionList } from '../primitives/ActionList'
import { AuditList } from '../primitives/AuditList'
import { FleetStatus } from '../primitives/FleetStatus'
import { Panel } from '../primitives/Panel'
import { StatTile } from '../primitives/StatTile'
import { TrendChart } from '../primitives/TrendChart'
import { UpcomingList } from '../primitives/UpcomingList'
import { ShiftFrame } from './ShiftFrame'

/* The Assessment Center dashboard shows two things: what Shift did for you, and what you should do next. Value
   tiles, then actions, then what is coming up (assessments and audits), then the trends. The detail lives in
   Channels, one click away. The Fleet Agent is docked on the right. */
export function AssessmentCenter() {
  const go = useContext(NavigateContext)
  return (
    <ShiftFrame active="Assessments" sub="Assessment Center" script={fleetAsk} initialMode="docked">
      <div className="s-page">
        <div className="s-title-row">
          <h2 className="s-title s-head">Assessment Center</h2>
          <div className="s-meta">
            <button type="button" className="s-icon-btn s-refresh">
              <Refresh size={12} />
              Just now
            </button>
            <button type="button" className="s-icon-btn" aria-label="More">
              <Kebab size={14} />
            </button>
          </div>
        </div>

        <div className="s-group-label">What Shift did for you</div>
        <div className="s-tiles">
          {valueTiles.map((t) => (
            <StatTile key={t.label} {...t} />
          ))}
        </div>

        <div className="s-group-label s-group-gap">Your next actions</div>
        <div className="s-ac-row s-ac-row-wide">
          <Panel title="Action Items" insight={`${actions.length} things need you · start with Trimbox, the only call holding an assessment up`}>
            <ActionList />
          </Panel>
          <Panel
            title="In Flight"
            action={
              <button type="button" className="s-link" onClick={() => go?.('Channels')}>
                Open channels
              </button>
            }
            insight="1 of 6 is waiting on you · the agent and vendors hold the rest"
          >
            <FleetStatus />
          </Panel>
        </div>

        <div className="s-group-label s-group-gap">Coming up</div>
        <div className="s-ac-row s-ac-row-half">
          <Panel title="Upcoming Assessments" insight={`${upcoming.length} in the next 6 weeks · the agent can start the reassessments on its own`}>
            <UpcomingList />
          </Panel>
          <Panel title="Audit Readiness" insight={`SOC 2 fieldwork in ${audits[0].days} days · vendor evidence is ${audits[0].ready}% ready`}>
            <AuditList />
          </Panel>
        </div>

        <div className="s-group-label s-group-gap">Trends</div>
        <div className="s-ac-row s-ac-row-half">
          <Panel title="Hours Saved" insight={`${hoursSaved[hoursSaved.length - 1]}h saved in May, up every month since the agent started`}>
            <TrendChart label="Hours saved per month" labels={trendMonths} values={hoursSaved} max={120} ticks={[0, 40, 80, 120]} unit="h" kind="columns" />
          </Panel>
          <Panel title="Vendor Coverage" insight={`${coverage[coverage.length - 1]}% of vendors have a current assessment, up from ${coverage[0]}% in December`}>
            <TrendChart label="Vendors with a current assessment" labels={trendMonths} values={coverage} max={100} ticks={[0, 50, 100]} unit="%" />
          </Panel>
        </div>
      </div>
    </ShiftFrame>
  )
}
