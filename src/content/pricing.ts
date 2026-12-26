import type { L } from './site'

/**
 * Prices and policies. Everything here starts empty on purpose: the site shows "Price on request"
 * and hides meal plans until the owner supplies real values. Never fill in estimates.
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
  /** 0 = Sunday … 6 = Saturday. Overrides base. */
  weekday?: Partial<Record<number, number>>
  /** First match wins and overrides weekday and base. Dates are inclusive nights, yyyy-mm-dd. */
  periods?: { from: string; to: string; nightly: number }[]
  /** Only plans the camp really offers for this room. */
  meals?: Partial<Record<MealCode, MealOffer>>
}
export interface Fee { label: L; type: 'percent' | 'perNight' | 'perStay'; value: number }

export const rates: Record<string, RoomRates> = {
  'bungalow-room': {},
  'building-sea-view': {},
  bungalow: {},
  'bungalow-double-triple': {},
}

export const policy: {
  fees: Fee[]; askChildAges: boolean; emailRequired: boolean
  checkInTime: string; checkOutTime: string; cancellation: L | null; children: L | null
} = {
  /** Taxes and fees added on top. perNight and perStay are per room. */
  fees: [],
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
