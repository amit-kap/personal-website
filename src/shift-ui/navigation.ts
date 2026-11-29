import { createContext } from 'react'

/* Lets a host (the live app, the dev stage) make the nav links go somewhere. A vendor opens that vendor's channel. */
export const NavigateContext = createContext<((label: string, vendor?: string) => void) | null>(null)
