export type Lang = 'en' | 'ar'
export type L = Record<Lang, string>

/** Facts marked "Google listing" come from the camp's Google Maps page, supplied Dec 2026. */
export const site = {
  name: 'Sea View Camp',
  url: (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, ''),
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || 'https://vglqzjbefcwcarkoxdwg.supabase.co',
  supabaseKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_AgopRl1MjSPKVhGdbMiBvg_YZUGioEh',
  phone: { display: '010 7060 6662', tel: '+201070606662' }, // Google listing
  email: '', // not verified yet: hidden while empty
  address: {
    en: 'Nuweibaa - Taba Rd, Nuweiba, South Sinai, Egypt',
    ar: 'طريق نويبع - طابا، نويبع، جنوب سيناء، مصر',
  } as L,
  postalCode: '8795003',
  coords: { lat: 29.1774381, lng: 34.7188345 }, // Google listing
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nuweiba+Sea+View+Camp+29.1774381,34.7188345',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=29.1774381,34.7188345',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61568220031364',
    instagram: '', tiktok: '', youtube: '', // hidden while empty
  },
  /** Paths under /public, for example 'assets/videos/hero-video.mp4'. Video controls appear only when set. */
  video: { hero: '', tour: '' },
}

/** `art` is an optional 3D picture in /public/assets/icons-3d that replaces the line icon.
 * `scene` is an optional rendered 3D loop in /public/assets/experiences/3d. */
export interface Feature { icon: string; art?: string; scene?: string; label: L; confirmed: boolean }

export const aboutFeatures: Feature[] = [
  { icon: 'beachfront', art: 'beachfront', label: { en: 'Beachfront', ar: 'على الشاطئ' }, confirmed: true },
  { icon: 'mountains', art: 'sea-mountain-views', label: { en: 'Sea & Mountain Views', ar: 'إطلالة على البحر والجبال' }, confirmed: true },
  { icon: 'palm', art: 'all-facilities', label: { en: 'All Facilities', ar: 'كل الخدمات' }, confirmed: true },
]

/** Set confirmed: true once the owner confirms an item. Unconfirmed items are never rendered. */
export const beachFeatures: Feature[] = [
  { icon: 'umbrella', label: { en: 'Beach Access', ar: 'وصول للشاطئ' }, confirmed: true }, // Google listing
  { icon: 'food', label: { en: 'Food & Drinks', ar: 'مأكولات ومشروبات' }, confirmed: true }, // Google listing: restaurant
  { icon: 'campfire', label: { en: 'Camp Vibes', ar: 'أجواء الكامب' }, confirmed: true },
  { icon: 'beachfront', label: { en: 'Sea Views', ar: 'إطلالة بحرية' }, confirmed: true },
  { icon: 'umbrella', label: { en: 'Private Beach', ar: 'شاطئ خاص' }, confirmed: false },
  { icon: 'snorkeling', label: { en: 'Snorkeling', ar: 'سنوركلينج' }, confirmed: false },
]

export const experiences: Feature[] = [
  { icon: 'umbrella', scene: 'beach-days', label: { en: 'Beach Days', ar: 'أيام على الشاطئ' }, confirmed: true },
  { icon: 'mountains', scene: 'mountain-views', label: { en: 'Mountain Views', ar: 'مناظر الجبال' }, confirmed: true },
  // The camp faces east over the Gulf of Aqaba, so the sun rises over the sea and sets behind the mountains.
  { icon: 'sunrise', scene: 'sunrise-sea', label: { en: 'Sunrise Over the Sea', ar: 'شروق على البحر' }, confirmed: true },
  { icon: 'food', scene: 'camp-restaurant', label: { en: 'Camp Restaurant', ar: 'مطعم الكامب' }, confirmed: true }, // Google listing
  { icon: 'snorkeling', label: { en: 'Snorkeling & Diving', ar: 'سنوركلينج وغوص' }, confirmed: false },
  { icon: 'mountains', label: { en: 'Mountain Trips', ar: 'رحلات الجبال' }, confirmed: false },
  { icon: 'campfire', label: { en: 'Beach Bonfire', ar: 'سهرة نار على الشاطئ' }, confirmed: false },
]

/** Facilities on the camp's Google listing. Pool is listed there too, but it needs the owner's confirmation. */
export const facilities: { key: 'wifi' | 'parking' | 'restaurant' | 'beach' | 'laundry' | 'pool'; label: L; confirmed: boolean }[] = [
  { key: 'wifi', label: { en: 'Wi-Fi', ar: 'واي فاي' }, confirmed: true },
  { key: 'parking', label: { en: 'Free parking', ar: 'موقف سيارات مجاني' }, confirmed: true },
  { key: 'restaurant', label: { en: 'Restaurant', ar: 'مطعم' }, confirmed: true },
  { key: 'beach', label: { en: 'Beach access', ar: 'وصول للشاطئ' }, confirmed: true },
  { key: 'laundry', label: { en: 'Laundry service', ar: 'خدمة غسيل' }, confirmed: true },
  { key: 'pool', label: { en: 'Pool', ar: 'حمام سباحة' }, confirmed: false },
]

export interface Review { /** Set only when the review names a room type. */ room?: string;  quote: L; name: L; date: string; source: string; url: string; rating?: number; translated?: Lang }

/** Real, attributable reviews only. `rating` stays empty unless that reviewer's own score is known. */
export const reviewSummary = { rating: 4.8, count: 93, source: 'Google', url: site.mapsUrl }
export const reviews: Review[] = [
  {
    quote: {
      en: 'The place is really nice, clean and with a huge attention to details from the owners.',
      ar: 'المكان جميل جدًا ونظيف، وأصحابه مهتمون بأدق التفاصيل.',
    },
    name: { en: 'AasemS1', ar: 'AasemS1' }, date: '2026', source: 'Tripadvisor', translated: 'ar',
    url: 'https://www.tripadvisor.com/ShowUserReviews-g297551-d32860908-r1053943567',
  },
  {
    quote: {
      en: 'One of the best camps in Nuweiba. The cleanliness, the service and the food are all ten out of ten, and the sandy beach is very beautiful.',
      ar: 'من أفضل الكامبات في نويبع... النظافة والخدمات والأكل كله عشرة على عشرة، والشاطئ رملي جميل جدًا.',
    },
    name: { en: 'Google Maps visitor', ar: 'زائر على خرائط جوجل' }, date: '2025', source: 'Google', translated: 'en',
    url: site.mapsUrl,
  },
]
