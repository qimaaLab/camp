/** Plain yyyy-mm-dd helpers. All "today" checks use the camp's time zone. */
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date())
export const addDays = (d: string, n: number) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10)
export const nightsBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)

export interface Search { checkIn: string; checkOut: string; guests: number; rooms: number }
export type SearchError = 'errIn' | 'errPast' | 'errOut' | 'errOrder' | 'errLong' | 'errFit'
export function validateSearch(s: Search, now: string): { field: keyof Search; error: SearchError } | null {
  if (!s.checkIn) return { field: 'checkIn', error: 'errIn' }
  if (s.checkIn < now) return { field: 'checkIn', error: 'errPast' }
  if (!s.checkOut) return { field: 'checkOut', error: 'errOut' }
  if (s.checkOut <= s.checkIn) return { field: 'checkOut', error: 'errOrder' }
  if (nightsBetween(s.checkIn, s.checkOut) > 60) return { field: 'checkOut', error: 'errLong' }
  if (s.guests < s.rooms) return { field: 'rooms', error: 'errFit' }
  return null
}
