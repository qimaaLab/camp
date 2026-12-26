import type { Trip, TripRate, TripType } from '../content/trips'

export interface TripSearch { date: string; time: string; adults: number; children: number; type: TripType | null; note: string }
export const MAX_TRIP_PARTY = 20, MAX_TRIP_CHILDREN = 10

/** Total in EGP, or null when any part of the price is not configured. */
export function tripTotal(rates: Trip['rates'], s: Pick<TripSearch, 'adults' | 'children' | 'type'>): number | null {
  const r: TripRate | undefined = rates[s.type ?? 'shared']
  if (!r) return null
  if (r.group != null) return r.group
  if (r.adult == null || (s.children > 0 && r.child == null)) return null
  return r.adult * s.adults + (r.child ?? 0) * s.children
}

/** Lowest configured price: per person first, then per group. */
export function fromTripRate(rates: Trip['rates']): { amount: number; unit: 'person' | 'group' } | null {
  const all = Object.values(rates)
  const low = (k: 'adult' | 'group') => Math.min(...all.flatMap((r) => (r[k] != null ? [r[k]!] : [])))
  if (Number.isFinite(low('adult'))) return { amount: low('adult'), unit: 'person' }
  return Number.isFinite(low('group')) ? { amount: low('group'), unit: 'group' } : null
}

export type TripError = 'errDate' | 'errPast' | 'errTime' | 'errParty'
export function validateTrip(s: TripSearch, trip: Pick<Trip, 'departures' | 'groupSize'>, now: string): TripError | null {
  if (!s.date) return 'errDate'
  if (s.date < now) return 'errPast'
  if (trip.departures.length && !trip.departures.includes(s.time)) return 'errTime'
  if (s.adults < 1 || s.adults + s.children > (trip.groupSize?.max ?? MAX_TRIP_PARTY)) return 'errParty'
  return null
}

const needed = ['photos', 'duration', 'schedule', 'departures', 'groupSize', 'difficulty', 'types', 'rates', 'itinerary', 'meetingPoint', 'transport', 'included', 'excluded', 'food', 'equipment', 'age', 'safety', 'cancellation', 'operator'] as const
export type TripField = (typeof needed)[number]
/** Fields the owner has not supplied yet. */
export const missingFields = (t: Trip): TripField[] => needed.filter((k) => { const v = t[k]; return v == null || (Array.isArray(v) ? !v.length : !Object.keys(v).length) })
