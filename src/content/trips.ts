import type { ImageKey } from './media'
import type { L, Review } from './site'

/**
 * Trips and excursions. Every field is plain data, so an admin panel can later supply the same shape.
 *
 * Rules:
 * - `proposed` trips are never on the public site. They show only in a preview built with VITE_SHOW_DRAFTS=1.
 * - Set `confirmed` only when the camp owner confirms the trip, and set `active` for the same slug in the
 *   Supabase `experiences` table, which refuses requests until then.
 * - null or an empty list means "not confirmed yet" and shows as "To be confirmed". Never fill in guesses.
 */
export type TripCategory = 'sea' | 'mountain' | 'desert' | 'culture'
export type TripType = 'shared' | 'private'
/** EGP. Use adult and child for a price per person, or `group` for one price for the whole group. */
export interface TripRate { adult?: number; child?: number; group?: number }
export interface TripStep { time?: string; title: L; text?: L }

export interface Trip {
  slug: string
  status: 'proposed' | 'confirmed'
  /** The first one is the label on the card. */
  categories: TripCategory[]
  name: L
  summary: L
  about: L
  /** Approved photos of this trip, cover first. */
  photos: ImageKey[]
  /** Photos of the camp area, shown with a caption until `photos` is filled. */
  area: ImageKey[]
  duration: L | null
  schedule: L | null
  /** 24-hour times, such as '09:00'. */
  departures: string[]
  groupSize: { min?: number; max: number } | null
  difficulty: 'easy' | 'moderate' | 'hard' | null
  types: TripType[]
  rates: Partial<Record<TripType, TripRate>>
  itinerary: TripStep[]
  meetingPoint: L | null
  transport: L | null
  included: L[]
  excluded: L[]
  food: L | null
  equipment: L | null
  age: L | null
  safety: L[]
  cancellation: L | null
  operator: L | null
  /** Real reviews of this trip only. */
  reviews: Review[]
}

/** The client confirmed on 26 Dec 2026 that the camp offers all six trips. Their details are still to come. */
const pending = {
  status: 'confirmed', photos: [], duration: null, schedule: null, departures: [], groupSize: null, difficulty: null, types: [], rates: {},
  itinerary: [], meetingPoint: null, transport: null, included: [], excluded: [], food: null, equipment: null, age: null, safety: [],
  cancellation: null, operator: null, reviews: [],
} satisfies Partial<Trip>

const a = (...n: string[]) => n.map((x) => `experiences/area/${x}`) as ImageKey[]
const terrace: ImageKey = 'accommodation/bungalow-double-triple/terrace', view: ImageKey = 'accommodation/building-sea-view/beach-view'

export const allTrips: Trip[] = [
  {
    ...pending, slug: 'hiking-canyons', categories: ['mountain'], area: a('peaks', 'mountains', 'beach', 'sea'),
    name: { en: 'Hiking & Canyons', ar: 'المشي في الجبال والأودية' },
    summary: { en: 'Explore Sinai’s canyons and mountains on foot, through the desert landscapes around Nuweiba.', ar: 'استكشف أودية سيناء وجبالها سيرًا على الأقدام وسط الطبيعة الصحراوية حول نويبع.' },
    about: { en: 'Discover the raw beauty of Sinai on a hike through the canyons and mountains around Nuweiba.', ar: 'اكتشف جمال سيناء الطبيعي في رحلة مشي بين الأودية والجبال حول نويبع.' },
  },
  {
    ...pending, slug: 'scuba-diving', categories: ['sea'], area: a('waves', 'beach', 'sea', 'mountains'),
    name: { en: 'Scuba Diving', ar: 'الغوص' },
    summary: { en: 'Discover the underwater world of the Gulf of Aqaba on a scuba dive.', ar: 'اكتشف العالم تحت الماء في خليج العقبة في رحلة غوص.' },
    about: { en: 'Go below the surface of the Gulf of Aqaba and see its coral reefs and marine life up close.', ar: 'انزل تحت سطح خليج العقبة وشاهد الشعاب المرجانية والكائنات البحرية عن قرب.' },
  },
  {
    ...pending, slug: 'yacht-trips', categories: ['sea'], area: [...a('sea', 'waves'), view, ...a('beach')],
    name: { en: 'Yacht Trips', ar: 'رحلات اليخت' },
    summary: { en: 'Sail the Gulf of Aqaba and see the Sinai coast and its mountains from the water.', ar: 'أبحر في خليج العقبة وشاهد ساحل سيناء وجبالها من البحر.' },
    about: { en: 'Spend time on the water in the Gulf of Aqaba, with the Sinai mountains along the shore.', ar: 'اقضِ وقتك في البحر في خليج العقبة، وجبال سيناء ممتدة على طول الساحل.' },
  },
  {
    ...pending, slug: 'snorkeling', categories: ['sea'], area: a('beach', 'waves', 'sea', 'mountains'),
    name: { en: 'Snorkeling', ar: 'السنوركلينج' },
    summary: { en: 'See coral reefs and colorful fish in the clear waters of Nuweiba.', ar: 'شاهد الشعاب المرجانية والأسماك الملونة في مياه نويبع الصافية.' },
    about: { en: 'Float over the reefs of the Gulf of Aqaba and watch the fish and coral below you.', ar: 'اطفُ فوق شعاب خليج العقبة وشاهد الأسماك والمرجان من تحتك.' },
  },
  {
    ...pending, slug: 'desert-safari', categories: ['desert'], area: a('mountains', 'peaks', 'beach', 'sea'),
    name: { en: 'Desert Safari', ar: 'سفاري الصحراء' },
    summary: { en: 'Set out across Sinai’s rugged plains, with mountains on every side.', ar: 'انطلق عبر سهول سيناء الوعرة والجبال تحيط بك من كل جانب.' },
    about: { en: 'Leave the coast behind and travel through the open desert and mountains of South Sinai.', ar: 'اترك الساحل خلفك وانطلق في الصحراء المفتوحة بين جبال جنوب سيناء.' },
  },
  {
    ...pending, slug: 'bedouin-night', categories: ['desert', 'culture'], area: [terrace, ...a('sea', 'peaks', 'mountains')],
    name: { en: 'Bedouin Night', ar: 'ليلة بدوية' },
    summary: { en: 'Enjoy Bedouin hospitality and an evening under the stars in the Sinai desert.', ar: 'استمتع بالضيافة البدوية وأمسية تحت النجوم في صحراء سيناء.' },
    about: { en: 'Slow down for an evening of Bedouin hospitality in the quiet of the Sinai desert.', ar: 'أمسية هادئة من الضيافة البدوية في سكون صحراء سيناء.' },
  },
]

export const showDrafts = import.meta.env.VITE_SHOW_DRAFTS === '1'
/** The trips this build may show. */
export const trips = allTrips.filter((x) => x.status === 'confirmed' || showDrafts)
