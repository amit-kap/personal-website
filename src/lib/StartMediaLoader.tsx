import { useEffect } from 'react'
import { startMediaLoader } from './mediaLoader'

/* Starts the media loader after the first commit, so it never touches prerendered markup before React has hydrated
   it. Rendered by both main.tsx and entry-server.tsx, so the two trees stay the same shape. */
let started = false
export default function StartMediaLoader() {
  useEffect(() => {
    if (started) return
    started = true
    startMediaLoader()
  }, [])
  return null
}
