import type { L } from './site'

/**
 * Prices and policies, from the client only. Anything missing shows as "Price on request" or
 * "ask the camp". Never fill in estimates.
 */
export type MealCode = 'RO' | 'BB' | 'HB' | 'FB'

export interface MealOffer {
  /** true = already part of the nightly rate. */
  included?: boolean
  /** Paid extra in EGP, per person per night. */
  adult?: number
  child?: number
}
export interface RoomRates {
  /** EGP per room per night. */
  base?: number
  /** Adults covered by the nightly rate, and the EGP added per night for each adult above that. */
  includedAdults?: number
  extraAdult?: number
  /** 0 = Sunday … 6 = Saturday. Overrides base. */
  weekday?: Partial<Record<number, number>>
  /** First match wins and overrides weekday and base. Dates are inclusive nights, yyyy-mm-dd. */
  periods?: { from: string; to: string; nightly: number }[]
  /** Only plans the camp really offers for this room. */
  meals?: Partial<Record<MealCode, MealOffer>>
}
export interface Fee { label: L; type: 'percent' | 'perNight' | 'perStay'; value: number }

/** Supplied 26 Dec 2026: every stay is EGP 4,000 a night for 2 adults, plus EGP 1,000 per extra adult, for nights up to 28 Feb 2027. */
const standard: RoomRates = { includedAdults: 2, extraAdult: 1000, periods: [{ from: '2026-12-01', to: '2027-02-28', nightly: 4000 }] }

export const rates: Record<string, RoomRates> = {
  'bungalow-room': standard,
  'building-sea-view': standard,
  bungalow: standard,
  'bungalow-double-triple': standard,
}

export const policy: {
  fees: Fee[]; showChildren: boolean; askChildAges: boolean; emailRequired: boolean
  checkInTime: string; checkOutTime: string; cancellation: L | null; children: L | null
} = {
  /** Taxes and fees added on top. perNight and perStay are per room. */
  fees: [],
  /** Off until the camp sets its child policy. Guests can mention children in their special requests. */
  showChildren: false,
  /** Turn on once the camp has child prices that depend on age. */
  askChildAges: false,
  emailRequired: false,
  checkInTime: '', checkOutTime: '',
  cancellation: null, children: null,
}

export const mealNames: Record<MealCode, { name: L; includes: L }> = {
  RO: { name: { en: 'Room Only', ar: 'إقامة فقط' }, includes: { en: 'No meals', ar: 'بدون وجبات' } },
  BB: { name: { en: 'Bed & Breakfast', ar: 'إقامة مع إفطار' }, includes: { en: 'Breakfast', ar: 'إفطار' } },
  HB: { name: { en: 'Half Board', ar: 'نصف إقامة' }, includes: { en: 'Breakfast and one main meal', ar: 'إفطار ووجبة رئيسية' } },
  FB: { name: { en: 'Full Board', ar: 'إقامة كاملة' }, includes: { en: 'Breakfast, lunch and dinner', ar: 'إفطار وغداء وعشاء' } },
}
