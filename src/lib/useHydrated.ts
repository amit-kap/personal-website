import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/* False while rendering on the server and during hydration, true after. Use it to show something that depends on the
   browser (the time, a saved setting) without the static HTML and the first client render disagreeing. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false)
}
