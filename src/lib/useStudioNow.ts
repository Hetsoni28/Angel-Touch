'use client'

import { useSyncExternalStore } from 'react'
import { studioNow, type StudioNow } from './studioHours'

let at = 0
let now: StudioNow | null = null

const read = () => {
  const minute = Math.floor(Date.now() / 60_000)
  if (minute !== at || !now) {
    at = minute
    now = studioNow(new Date(minute * 60_000))
  }
  return now
}
const subscribe = (tell: () => void) => {
  const timer = setInterval(tell, 5_000)
  return () => clearInterval(timer)
}

/** The studio's present minute; null in the HTML, where the time can't be known. */
export const useStudioNow = (): StudioNow | null => useSyncExternalStore(subscribe, read, () => null)
