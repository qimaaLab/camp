import { rooms } from '../content/rooms'
import { addDays, today } from '../lib/dates'
import { AdminError, freeUnits, live, overlaps, type Api, type Data, type Req, type Reservation } from './data'

/** Invented guests and rooms, held in memory. Included only in builds made with VITE_ADMIN_DEMO=1. */
const d = (n: number) => addDays(today(), n)
const unit = (id: string, room_slug: string, name: string) => ({ id, room_slug, name, active: true })
const req = (number: number, name: string, slug: string, from: number, to: number, p: Partial<Req> = {}): Req => ({
  id: 'q' + number, kind: 'stay', number, name, phone: '+20 100 000 ' + number, email: name.toLowerCase().replace(/\W+/g, '.') + '@example.com', note: null, language: 'en', status: 'new',
  created: new Date(Date.now() - (1010 - number) * 5.3e6).toISOString(), slug, from: d(from), to: d(to), time: null, adults: 2, children: 0, rooms: 1, meal: null, tripType: null, quoted: (to - from) * 4000, ...p,
})
const res = (number: number, guest_name: string, unit_id: string, from: number, to: number, p: Partial<Reservation> = {}): Reservation => ({
  id: 'r' + number, number, request_id: null, unit_id, kind: 'guest', status: 'confirmed', check_in: d(from), check_out: d(to), guest_name, phone: '+20 100 000 ' + number, email: null, adults: 2, children: 0, meal_plan: null, total: (to - from) * 4000, note: null, ...p,
})
let data: Data = {
  units: [unit('u1', 'bungalow-room', 'Bungalow Room 1'), unit('u2', 'bungalow-room', 'Bungalow Room 2'), unit('u3', 'building-sea-view', 'Building 101'), unit('u4', 'building-sea-view', 'Building 102'), unit('u5', 'bungalow', 'Terrace 1'), unit('u6', 'bungalow', 'Terrace 2'), unit('u7', 'bungalow-double-triple', 'Beach 1'), unit('u8', 'bungalow-double-triple', 'Beach 2')],
  types: rooms.map((r) => ({ slug: r.slug, active: true, draft: null, published: null })),
  requests: [
    req(1005, 'Emma Carter', 'bungalow-double-triple', 3, 6, { note: 'Hi! We would like a quiet bungalow near the beach. Please confirm availability and the total price.' }),
    req(1004, 'Omar Hassan', 'desert-safari', 4, 4, { kind: 'trip', adults: 4, quoted: null, language: 'ar', email: null }),
    req(1003, 'Luca Bianchi', 'bungalow-room', 5, 9, { adults: 3, quoted: 20000 }),
    req(1002, 'Sara Khaled', 'building-sea-view', 2, 5, { adults: 5, rooms: 2, quoted: 27000, language: 'ar', note: 'محتاجين غرفتين جنب بعض لو ممكن.' }),
    req(1001, 'Tom Wilson', 'scuba-diving', 6, 6, { kind: 'trip', quoted: null }),
    req(1000, 'Maya Ali', 'bungalow-room', 0, 3, { status: 'confirmed' }),
    req(999, 'Alex Martin', 'bungalow', 1, 3, { status: 'declined' }),
  ],
  reservations: [
    res(2001, 'Nadine Farid', 'u3', -3, 0, { status: 'checked_in' }), res(2002, 'James Reed', 'u5', -1, 3, { status: 'checked_in' }), res(2003, 'Maya Ali', 'u1', 0, 3, { request_id: 'q1000' }),
    res(2004, 'Lina Kamal', 'u7', 0, 5, { adults: 4, total: 30000 }), res(2005, 'Dana Rashed', 'u4', -2, 2, { status: 'checked_in', adults: 3, total: 20000 }), res(2006, 'Mark Lewis', 'u2', -6, -2, { status: 'checked_out' }),
    res(2007, '', 'u6', 1, 4, { kind: 'block', note: 'Maintenance', phone: '', adults: 0, total: null }), res(2008, 'Ahmed Mostafa', 'u8', 6, 9),
  ],
}
let next = 2009
const clash = (r: { unit_id: string; check_in: string; check_out: string; status: Reservation['status']; id?: string }) => {
  if (live(r as Reservation) && data.reservations.some((x) => x.id !== r.id && x.unit_id === r.unit_id && live(x) && overlaps(x, r.check_in, r.check_out))) throw new AdminError('errClash')
}
const me = { name: 'Camp Admin', role: 'owner' as const }
export const demoApi: Api = {
  staff: async () => me, signIn: async () => me, signOut: async () => {}, load: async () => structuredClone(data),
  async confirmStay(id, units, total) {
    const r = data.requests.find((x) => x.id === id)!
    if (r.status !== 'new') throw new AdminError('errHandled')
    const free = freeUnits(data, r.from, r.to).map((u) => u.id)
    if (new Set(units).size !== r.rooms || units.some((u) => !free.includes(u))) throw new AdminError('errUnits')
    units.forEach((u, i) => data.reservations.push({ ...res(next++, r.name, u, 0, 1), request_id: id, check_in: r.from, check_out: r.to, phone: r.phone, email: r.email, note: r.note, meal_plan: r.meal,
      adults: Math.floor(r.adults / r.rooms) + (i < r.adults % r.rooms ? 1 : 0), total: total == null ? null : Math.round(total / r.rooms) }))
    r.status = 'confirmed'
  },
  async setRequest(_, id, status) { data.requests.find((x) => x.id === id)!.status = status },
  async saveReservation(r) {
    clash(r)
    if (r.id) data.reservations = data.reservations.map((x) => (x.id === r.id ? { ...x, ...r, id: x.id } : x))
    else data.reservations.push({ ...r, id: 'r' + next, number: next++, request_id: null })
  },
  async saveUnit(u) {
    if (data.units.some((x) => x.id !== u.id && x.name === u.name)) throw new AdminError('errUnitName')
    if (u.id) data.units = data.units.map((x) => (x.id === u.id ? { ...x, ...u, id: x.id } : x)); else data.units.push({ ...u, id: 'u' + Date.now() })
  },
  async saveType(slug, p) { data.types = data.types.map((x) => (x.slug === slug ? { ...x, ...p } : x)) },
}
