import { SITE_INFO } from './siteInfo'

/** Minutes after midnight for "4:30 PM". */
function minutes(time: string): number {
  const [, h, m, half] = /(\d+):(\d+)\s*(AM|PM)/i.exec(time) ?? []
  return ((Number(h) % 12) + (half?.toUpperCase() === 'PM' ? 12 : 0)) * 60 + Number(m)
}

const spans = SITE_INFO.hours.map((h) => {
  const [from, to] = h.time.split(' to ')
  return { from, to, open: minutes(from), close: minutes(to) }
})

/** Opening hours by weekday, 0 = Sunday, read from SITE_INFO so there is one place to change them. */
export const hoursOn = (day: number) => (day === 0 ? spans[1] : spans[0])

export type StudioNow = {
  /** Minutes after midnight in Ahmedabad */
  minute: number
  day: number
  /** "15 DEC" */
  date: string
  open: boolean
  /** "Open now, until 8:00 PM" */
  says: string
  sky: 'day' | 'dusk' | 'night'
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

/** What it is like at the studio at this moment, wherever the visitor is. */
export function studioNow(now: Date): StudioNow {
  // Ahmedabad is UTC+5:30 all year
  const there = new Date(now.getTime() + 330 * 60_000)
  const minute = there.getUTCHours() * 60 + there.getUTCMinutes()
  const day = there.getUTCDay()
  const today = hoursOn(day)
  const open = minute >= today.open && minute < today.close
  const says = open
    ? `Open now, until ${today.to}`
    : minute < today.open
      ? `Closed now. Opens today at ${today.from}`
      : `Closed now. Opens tomorrow at ${hoursOn((day + 1) % 7).from}`
  // Light from about 7:00 to 17:30, dark from 19:00 to 5:45
  const sky = minute < 345 || minute >= 1140 ? 'night' : minute < 420 || minute >= 1050 ? 'dusk' : 'day'
  return { minute, day, date: `${there.getUTCDate()} ${MONTHS[there.getUTCMonth()]}`, open, says, sky }
}
