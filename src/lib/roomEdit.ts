import type { RoomRates } from '../content/pricing'
import type { Room } from '../content/rooms'
import type { L } from '../content/site'

/** What the admin panel can change about a room. Stored as JSON and laid over the built-in content. */
export interface RoomEdit { name: L; intro: L; beds: L; capacity: number; amenities: string[]; photos: string[]; rates: RoomRates }

export const amenityList: { key: string; icon: string; text: L }[] = [
  { key: 'bathroom', icon: 'bathroom', text: { en: 'Private Bathroom', ar: 'حمام خاص' } },
  { key: 'ac', icon: 'air-conditioning', text: { en: 'Air Conditioning', ar: 'تكييف' } },
  { key: 'heater', icon: 'water-heater', text: { en: 'Water Heater', ar: 'سخان مياه' } },
  { key: 'terrace', icon: 'terrace', text: { en: 'Terrace', ar: 'تراس' } },
  { key: 'wifi', icon: 'wifi', text: { en: 'Wi-Fi', ar: 'واي فاي' } },
  { key: 'sockets', icon: 'sockets', text: { en: 'Power Sockets', ar: 'مقابس كهرباء' } },
  { key: 'fridge', icon: 'fridge', text: { en: 'Mini Fridge', ar: 'ثلاجة صغيرة' } },
  { key: 'kettle', icon: 'kettle', text: { en: 'Kettle', ar: 'غلاية مياه' } },
  { key: 'safe', icon: 'safe', text: { en: 'Safe', ar: 'خزنة' } },
  { key: 'extra-bed', icon: 'stay', text: { en: 'Extra Bed on Request', ar: 'سرير إضافي عند الطلب' } },
]

export function toEdit(r: Room, rates: RoomRates): RoomEdit {
  return { name: r.name, intro: r.intro, beds: r.beds, capacity: r.capacity ?? 1, rates, photos: [r.image, ...r.more],
    amenities: amenityList.filter((a) => r.amenities.some((x) => x.text.en === a.text.en)).map((a) => a.key) }
}

const both = (v: unknown, old: L): L => { const x = v as L | undefined; return x && typeof x.en === 'string' && typeof x.ar === 'string' && x.en.trim() && x.ar.trim() ? { en: x.en, ar: x.ar } : old }
/** Anything missing or malformed keeps the built-in value, so a bad save cannot break the page. */
export function applyEdit(r: Room, e: Partial<RoomEdit> | null | undefined, photoExists: (k: string) => boolean): Room {
  if (!e) return r
  const photos = Array.isArray(e.photos) ? e.photos.filter((k) => typeof k === 'string' && photoExists(k)) : []
  const cap = Number.isInteger(e.capacity) && e.capacity! >= 1 && e.capacity! <= 4 ? e.capacity! : r.capacity
  const beds = both(e.beds, r.beds), same = !photos.length || photos[0] === r.image
  return {
    ...r, name: both(e.name, r.name), intro: both(e.intro, r.intro), beds, capacity: cap,
    line1: cap && cap !== r.capacity ? { ...r.line1, text: { en: `Up to ${cap} ${cap === 1 ? 'Guest' : 'Guests'}`, ar: cap === 1 ? 'فرد واحد' : cap === 2 ? 'حتى فردين' : `حتى ${cap} أفراد` } } : r.line1,
    line2: beds.en !== r.beds.en || beds.ar !== r.beds.ar ? { ...r.line2, text: beds } : r.line2,
    amenities: Array.isArray(e.amenities) ? amenityList.filter((a) => e.amenities!.includes(a.key)) : r.amenities,
    ...(photos.length && { image: photos[0], more: photos.slice(1) }), ...(!same && { cardImage: undefined, focus: undefined }),
  }
}
const price = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n) && n >= 0
export function applyRates(old: RoomRates, e: Partial<RoomEdit> | null | undefined): RoomRates {
  const r = e?.rates
  if (!r || typeof r !== 'object') return old
  return { ...(price(r.base) && { base: r.base }), ...(price(r.includedAdults) && { includedAdults: r.includedAdults }), ...(price(r.extraAdult) && { extraAdult: r.extraAdult }),
    periods: (Array.isArray(r.periods) ? r.periods : []).filter((p) => p && price(p.nightly) && p.from <= p.to), ...(r.meals && typeof r.meals === 'object' && { meals: r.meals }) }
}

export type RatesError = 'errPeriod' | 'errOverlap'
export function checkPeriods(ps: NonNullable<RoomRates['periods']>): RatesError | null {
  if (ps.some((p) => !p.from || !p.to || p.to < p.from || !(p.nightly > 0))) return 'errPeriod'
  const s = [...ps].sort((a, b) => a.from.localeCompare(b.from))
  return s.some((p, i) => i > 0 && p.from <= s[i - 1].to) ? 'errOverlap' : null
}
