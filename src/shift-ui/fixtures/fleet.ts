import type { AskScript, Answer } from './ask'
import { activeAssessments, RESOLVED_COUNT, resolvedAssessments } from './assessmentCenter'
import type { StatTileData } from './dashboard'

/* Sample data for the Assessment Center dashboard. It shows two things only: what Shift did for you, and what you
   should do next. The detail lives in Channels. Vendors and closed counts come from the Channels data; hours and
   draft counts are placeholders, to confirm. Presentation-only. */

const byStatus = (s: string) => activeAssessments.filter((a) => a.status === s)
export const waitingOnYou = byStatus('review')
export const waitingOnVendor = byStatus('vendor')
export const withAgent = byStatus('agent')

/* Analyst hours per assessment: the manual baseline and now. */
export const hours = { manual: 20, now: 3.4 }
const saved = Math.round(RESOLVED_COUNT * (hours.manual - hours.now))
const declined = resolvedAssessments.filter((r) => r.result === 'Declined').length
/* Follow-up emails the agent drafted this week, and how many a person sent without changes. */
const drafts = { total: 22, unedited: 19 }

/* What Shift did for you. */
export const valueTiles: StatTileData[] = [
  { value: `${saved}h`, trend: 'up', label: 'Hours Saved', sub: `This quarter, across ${RESOLVED_COUNT} assessments`, delta: '+178h vs last quarter', tone: 'good' },
  { value: `${hours.now}h`, trend: 'down', label: 'Time per Assessment', sub: `Down from ${hours.manual}h done by hand`, delta: '-0.7h vs last month', tone: 'good' },
  { value: RESOLVED_COUNT, trend: 'up', label: 'Assessments Closed', sub: `This quarter · ${declined} vendors declined`, delta: '+5 vs last quarter', tone: 'good' },
  { value: drafts.total, trend: 'up', label: 'Follow-ups Handled', sub: `This week · ${Math.round((drafts.unedited / drafts.total) * 100)}% sent unedited`, delta: '+6 vs last week', tone: 'good' },
]

/* What to do next: each item opens where the work is. `vendor` items open that vendor's channel. */
export interface ActionItem {
  id: string
  vendor?: string
  kind: 'decide' | 'draft' | 'remind' | 'rule'
  title: string
  detail: string
  waited: string
  button: string
  done: string
}

export const actions: ActionItem[] = [
  { id: 'fleet-trimbox', vendor: 'Trimbox', kind: 'decide', title: 'Decide on Trimbox', detail: 'Agent recommends approve with conditions', waited: '11h', button: 'Make decision', done: 'Decided' },
  { id: 'fleet-brightwave-media-inc', vendor: 'Brightwave Media Inc.', kind: 'draft', title: 'Approve a follow-up to Brightwave', detail: 'Drafted by the agent: 18 open questions, 4 claims without evidence', waited: '2h', button: 'Review draft', done: 'Sent' },
  { id: 'fleet-metaview', vendor: 'Metaview', kind: 'remind', title: 'Nudge Metaview', detail: 'No reply to inquiry #1 in 4 days', waited: '4d', button: 'Send reminder', done: 'Reminder sent' },
  { id: 'action-rule', kind: 'rule', title: 'Approve a new rule', detail: 'AC-04: count SSO-enforced access reviews as evidence, saved from your correction', waited: '2d', button: 'Review rule', done: 'Rule approved' },
]

/* Coming up in the next six weeks: replies due, reassessments and renewals. Placeholder dates, to confirm. */
export const upcoming = [
  { day: 3, month: 'Jun', vendor: 'Brightwave Media Inc.', what: 'Vendor reply due', note: 'Inquiry #2', button: 'Remind' },
  { day: 9, month: 'Jun', vendor: 'Metaview', what: 'Vendor reply due', note: 'Inquiry #1', button: 'Remind' },
  { day: 23, month: 'Jun', vendor: 'Databricks', what: 'Annual reassessment', note: 'Check last year’s conditions', button: 'Auto-start' },
  { day: 2, month: 'Jul', vendor: 'GitHub', what: 'Conditions review', note: 'Source code access scope', button: 'Auto-start' },
  { day: 14, month: 'Jul', vendor: 'Notion', what: 'Contract renewal', note: 'Reassess before renewal', button: 'Schedule' },
]

/* Audits the vendor evidence feeds: how much of it is ready, and how long until each. Placeholder, to confirm. */
export const audits = [
  { name: 'SOC 2 Type II', when: 'Fieldwork Jul 14', days: 46, ready: 92, vendors: '18 of 19 vendors covered' },
  { name: 'ISO 27001 surveillance', when: 'Sep 8', days: 102, ready: 78, vendors: '15 of 19 vendors covered' },
  { name: 'DORA register of information', when: 'Due Oct 1', days: 125, ready: 64, vendors: '12 of 19 vendors covered' },
]

/* Trends over six months. Hours saved per month add up to the quarter's tile (the last three months). */
export const trendMonths = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May']
export const hoursSaved = [18, 34, 52, 71, 94, 117]
/* Share of the inventory with a current assessment. */
export const coverage = [21, 32, 47, 58, 74, 84]

/* The Fleet Agent: questions about the whole portfolio, and commands. */
const answers: Record<string, Answer> = {
  next: {
    text: `Four things are waiting on you. [[Trimbox|fleet-trimbox]] needs a decision, a follow-up to [[Brightwave Media Inc.|fleet-brightwave-media-inc]] needs your approval, [[Metaview|fleet-metaview]] needs a nudge, and a [[new rule|action-rule]] from your last correction needs a look.`,
    widgets: ['fleet-trimbox', 'fleet-brightwave-media-inc', 'fleet-metaview', 'action-rule'],
    action: { why: 'Recommended: start with Trimbox. It is the only call holding an assessment up.', label: 'Open Trimbox', done: 'Channel opened' },
  },
  value: {
    text: `This quarter the agent closed ${RESOLVED_COUNT} assessments at ${hours.now}h of your time each, against ${hours.manual}h by hand. That is [[${saved} hours saved|tile-hours-saved]]. This week it also handled [[${drafts.total} follow-ups|tile-follow-ups-handled]], and you sent ${drafts.unedited} of them without changes.`,
    widgets: ['tile-hours-saved', 'tile-time-per-assessment', 'tile-follow-ups-handled'],
  },
  trimbox: {
    text: '[[Trimbox|fleet-trimbox]] answered 21 of 23 questions. The agent recommends approving with conditions: narrow the OAuth grant to read-only scopes and get a pen test report within 90 days. It handed over because this is a policy exception: the access came through a shadow app nobody procured.',
    widgets: ['fleet-trimbox'],
    action: { why: 'Recommended: review the conditions in the Trimbox channel and make the call.', label: 'Open channel', done: 'Channel opened' },
  },
  start: {
    text: 'Started an assessment for 6sense.com with the SIG Lite framework. The agent is pulling public evidence now and will draft the first inquiry for your approval.',
    widgets: ['in-flight'],
    action: { why: 'It will show under the agent in In Flight once the first evidence lands.', label: 'Open channel', done: 'Channel opened' },
  },
  fallback: {
    text: 'I can tell you what needs you next, what Shift has saved you, why an assessment is waiting, or start a new one. Try one of the suggestions.',
    widgets: [],
  },
}

function match(text: string): string {
  const t = text.toLowerCase()
  if (t.includes('start') || t.includes('onboard')) return 'start'
  if (t.includes('trimbox')) return 'trimbox'
  if (t.includes('save') || t.includes('value') || t.includes('hours')) return 'value'
  if (t.includes('next') || t.includes('block') || t.includes('wait') || t.includes('need')) return 'next'
  return 'fallback'
}

export const fleetAsk: AskScript = {
  groups: [
    {
      id: 'assessments',
      label: '', // one group, so no heading
      questions: [
        { q: 'What needs me next?', sub: 'Your action items', answer: 'next' },
        { q: 'What has Shift saved me?', sub: 'Hours and assessments', answer: 'value' },
        { q: 'Why is Trimbox waiting on me?', sub: 'The decision and its evidence', answer: 'trimbox' },
        { q: 'Start onboarding for 6sense.com', sub: 'A new assessment', answer: 'start' },
      ],
    },
  ],
  answers,
  match,
}
