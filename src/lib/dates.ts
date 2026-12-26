/** Plain yyyy-mm-dd helpers. All "today" checks use the camp's time zone. */
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date())
export const addDays = (d: string, n: number) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10)
export const nightsBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)

/** One search shared by the homepage, Stay, room pages and the booking request. */
export interface Search {
  checkIn: string; checkOut: string; adults: number; children: number
  /** One entry per child. -1 = not chosen yet. Used only when the price policy needs ages. */
  childAges: number[]
  rooms: number
}
/** Most guests any one room takes. The adults list never goes above this times the number of rooms. */
export const MAX_PER_ROOM = 4
export const maxAdults = (rooms: number) => Math.min(MAX_ADULTS, rooms * MAX_PER_ROOM)
export const MAX_ADULTS = 20, MAX_CHILDREN = 10, MAX_ROOMS = 10
export const guestsOf = (s: Search) => s.adults + s.children

export type SearchError = 'errIn' | 'errPast' | 'errOut' | 'errOrder' | 'errLong' | 'errAdults' | 'errAges' | 'errFit' | 'errParty'
export type SearchField = 'checkIn' | 'checkOut' | 'adults' | 'children' | 'rooms'
export function validateSearch(s: Search, now: string, askAges = false): { field: SearchField; error: SearchError } | null {
  if (!s.checkIn) return { field: 'checkIn', error: 'errIn' }
  if (s.checkIn < now) return { field: 'checkIn', error: 'errPast' }
  if (!s.checkOut) return { field: 'checkOut', error: 'errOut' }
  if (s.checkOut <= s.checkIn) return { field: 'checkOut', error: 'errOrder' }
  if (nightsBetween(s.checkIn, s.checkOut) > 60) return { field: 'checkOut', error: 'errLong' }
  if (s.adults < 1) return { field: 'adults', error: 'errAdults' }
  if (guestsOf(s) > 20) return { field: 'adults', error: 'errParty' }
  if (askAges && (s.childAges.length !== s.children || s.childAges.some((a) => a < 0))) return { field: 'children', error: 'errAges' }
  if (guestsOf(s) < s.rooms) return { field: 'rooms', error: 'errFit' }
  return null
}

/** Rooms of one type the party needs. 0 = capacity not confirmed by the camp. */
export const roomsNeeded = (guests: number, capacity: number | null) => (capacity ? Math.ceil(guests / capacity) : 0)
