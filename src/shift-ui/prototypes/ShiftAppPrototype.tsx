import { useState, type ComponentType } from 'react'
import { NavigateContext } from '../navigation'
import { AssessmentCenter } from '../screens/AssessmentCenter'
import { Assessments } from '../screens/Assessments'
import { Dashboard } from '../screens/Dashboard'
import { Vendors } from '../screens/Vendors'
import { ScaledScreen } from './ScaledScreen'

/* The Shift screens as one live app: the top bar switches between them, and Assessments opens a menu of the
   Assessment Center and Channels. "Assessments" alone means Channels. The host can hold the current screen, so the
   inline and enlarged views stay on the same one. A fleet row opens Channels on its vendor. */
const screens: Record<string, ComponentType<{ vendor?: string }>> = {
  Home: Dashboard,
  Inventory: Vendors,
  'Assessment Center': AssessmentCenter,
  Channels: Assessments,
  Assessments,
}

export default function ShiftAppPrototype({ screen: held, onScreen, fill }: { screen?: string; onScreen?: (s: string) => void; fill?: boolean }) {
  const [own, setOwn] = useState('Home')
  const [vendor, setVendor] = useState<string>()
  const screen = held ?? own
  const go = onScreen ?? setOwn
  const Screen = screens[screen] ?? Dashboard
  return (
    <NavigateContext
      value={(label, v) => {
        if (!screens[label]) return
        setVendor(v)
        go(label)
      }}
    >
      <ScaledScreen fill={fill}>
        {/* A new vendor remounts Channels so it opens on that vendor. */}
        <Screen key={`${screen}:${vendor ?? ''}`} vendor={vendor} />
      </ScaledScreen>
    </NavigateContext>
  )
}
