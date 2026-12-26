import type { Fee, MealCode, RoomRates } from '../content/pricing'
import { addDays, nightsBetween, type Search } from './dates.ts'

export interface Quote {
  nights: { date: string; rate: number }[]
  roomTotal: number
  /** Adults above the number the rate covers, across all rooms. */
  extraAdults: number
  extraTotal: number
  mealTotal: number
  fees: { label: Fee['label']; amount: number }[]
  total: number
}
const money = (n: number) => Math.round(n * 100) / 100

export function nightlyRate(r: RoomRates | undefined, date: string): number | null {
  if (!r) return null
  const p = r.periods?.find((x) => date >= x.from && date <= x.to)
  return p?.nightly ?? r.weekday?.[new Date(date + 'T00:00:00Z').getUTCDay()] ?? r.base ?? null
}

/** Lowest configured rate, for "from" prices. null = price on request. */
export function fromRate(r: RoomRates | undefined): number | null {
  const all = [r?.base, ...Object.values(r?.weekday ?? {}), ...(r?.periods ?? []).map((p) => p.nightly)].filter((n): n is number => typeof n === 'number')
  return all.length ? Math.min(...all) : null
}

export const mealCodes = (r: RoomRates | undefined) => (['RO', 'BB', 'HB', 'FB'] as MealCode[]).filter((c) => r?.meals?.[c])
export const defaultMeal = (r: RoomRates | undefined): MealCode | null => mealCodes(r).find((c) => r!.meals![c]!.included) ?? mealCodes(r)[0] ?? null
const mealPriced = (r: RoomRates, m: MealCode, children: number) => { const o = r.meals![m]!; return !!o.included || m === 'RO' || (o.adult != null && (children === 0 || o.child != null)) }

/** Full price, or null when any part of it is unknown. A partial total is never shown. */
export function quote(r: RoomRates | undefined, s: Search, meal: MealCode | null, fees: Fee[]): Quote | null {
  if (!r || !s.checkIn || !s.checkOut || s.checkOut <= s.checkIn) return null
  const n = nightsBetween(s.checkIn, s.checkOut)
  const nights = []
  for (let i = 0; i < n; i++) {
    const date = addDays(s.checkIn, i), rate = nightlyRate(r, date)
    if (rate == null) return null
    nights.push({ date, rate })
  }
  if (meal && (!r.meals?.[meal] || !mealPriced(r, meal, s.children))) return null
  const roomTotal = money(nights.reduce((a, x) => a + x.rate, 0) * s.rooms)
  const extraAdults = r.includedAdults ? Math.max(0, s.adults - r.includedAdults * s.rooms) : 0
  if (extraAdults && r.extraAdult == null) return null
  const extraTotal = money(extraAdults * (r.extraAdult ?? 0) * n)
  const o = meal ? r.meals![meal]! : null
  const mealTotal = o && !o.included ? money(((o.adult ?? 0) * s.adults + (o.child ?? 0) * s.children) * n) : 0
  const lines = fees.map((f) => ({ label: f.label, amount: money(f.type === 'percent' ? ((roomTotal + extraTotal + mealTotal) * f.value) / 100 : f.value * s.rooms * (f.type === 'perNight' ? n : 1)) }))
  return { nights, roomTotal, extraAdults, extraTotal, mealTotal, fees: lines, total: money(roomTotal + extraTotal + mealTotal + lines.reduce((a, f) => a + f.amount, 0)) }
}
