import { bookingText } from '../content/bookingText'
import type { Lang } from '../content/site'
import { nightsBetween, type Search } from './dates'

const loc = (l: Lang) => (l === 'ar' ? 'ar-EG' : 'en-GB')
export const num = (n: number, l: Lang) => new Intl.NumberFormat(loc(l)).format(n)
export const fmtDate = (d: string, l: Lang, year = true) => new Intl.DateTimeFormat(loc(l), { day: 'numeric', month: 'short', ...(year && { year: 'numeric' }), timeZone: 'UTC' }).format(new Date(d))
export const fmtNight = (d: string, l: Lang) => new Intl.DateTimeFormat(loc(l), { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(d))
export const egp = (n: number, l: Lang) => (l === 'ar' ? `${num(n, l)} ج.م` : `EGP ${num(n, l)}`)
/** Arabic uses the plural only for 3 to 10. */
export const count = (n: number, one: string, many: string, l: Lang) => `${num(n, l)} ${n === 1 || (l === 'ar' && n > 10) ? one : many}`

export function describe(s: Search, l: Lang) {
  const b = bookingText[l]
  const party = [count(s.adults, b.a1, b.an, l), s.children > 0 && count(s.children, b.c1, b.cn, l)].filter(Boolean).join(l === 'ar' ? '، ' : ', ')
  const n = s.checkIn && s.checkOut > s.checkIn ? nightsBetween(s.checkIn, s.checkOut) : 0
  return { party, rooms: count(s.rooms, b.r1, b.rn, l), nights: n, nightsText: n ? count(n, b.n1, b.nn, l) : '', dates: n ? `${fmtDate(s.checkIn, l)} – ${fmtDate(s.checkOut, l)}` : '' }
}
