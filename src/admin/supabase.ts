import { createClient, type PostgrestError } from '@supabase/supabase-js'
import { site } from '../content/site'
import { addDays, today } from '../lib/dates'
import { AdminError, type Api, type Data, type Req, type Staff } from './data'

const db = createClient(site.supabaseUrl, site.supabaseKey)
function ok<T>(r: { data: T; error: PostgrestError | null }): NonNullable<T> {
  const e = r.error
  if (!e) return r.data as NonNullable<T>
  if (e.code === '23P01') throw new AdminError('errClash')
  if (e.code === '23505') throw new AdminError('errUnitName')
  if (e.code === '42501') throw new AdminError('errRole')
  if (e.message.includes('already_handled')) throw new AdminError('errHandled')
  if (e.message.includes('wrong_units')) throw new AdminError('errUnits')
  throw new AdminError('errSave')
}
/** An update that matches no row was refused by the access rules. */
const one = (rows: unknown[]) => { if (!rows.length) throw new AdminError('errRole') }
async function staff(): Promise<Staff | null> {
  const { data: { session } } = await db.auth.getSession()
  if (!session) return null
  return ok(await db.from('staff').select('name, role').eq('user_id', session.user.id).eq('active', true).limit(1))[0] as Staff ?? null
}

export const supabaseApi: Api = {
  staff,
  async signIn(email, password) {
    const { error } = await db.auth.signInWithPassword({ email, password })
    if (error) throw new AdminError(error.status === 400 ? 'badLogin' : 'loadFail')
    const s = await staff()
    if (!s) { await db.auth.signOut(); throw new AdminError('noStaff') }
    return s
  },
  async signOut() { await db.auth.signOut() },
  async load(): Promise<Data> {
    const [stays, trips, res, units, types] = await Promise.all([
      db.from('booking_requests').select('*').order('created_at', { ascending: false }).limit(500),
      db.from('experience_requests').select('*').order('created_at', { ascending: false }).limit(500),
      db.from('reservations').select('*').gte('check_out', addDays(today(), -90)).order('check_in').limit(1000),
      db.from('units').select('id, room_slug, name, active').order('name'),
      db.from('room_types').select('slug, active, draft, published'),
    ])
    const base = (r: any) => ({ id: r.id, number: r.number, name: r.guest_name, phone: r.phone, email: r.email, note: r.note, language: r.language, status: r.status, created: r.created_at, adults: r.adults ?? r.guests, children: r.children, quoted: r.quoted_total })
    return {
      requests: [
        ...ok(stays).map((r): Req => ({ ...base(r), kind: 'stay', slug: r.room_slug, from: r.check_in, to: r.check_out, rooms: r.rooms, meal: r.meal_plan, time: null, tripType: null })),
        ...ok(trips).map((r): Req => ({ ...base(r), kind: 'trip', slug: r.experience_slug, from: r.trip_date, to: r.trip_date, rooms: 0, meal: null, time: r.departure_time, tripType: r.trip_type })),
      ].sort((a, b) => b.created.localeCompare(a.created)),
      reservations: ok(res), units: ok(units), types: ok(types),
    }
  },
  async confirmStay(id, units, total) { ok(await db.rpc('confirm_stay_request', { p_request: id, p_units: units, p_total: total })) },
  async setRequest(kind, id, status) { one(ok(await db.from(kind === 'stay' ? 'booking_requests' : 'experience_requests').update({ status }).eq('id', id).select('id'))) },
  async saveReservation({ id, kind, ...r }) {
    if (id) one(ok(await db.from('reservations').update(r).eq('id', id).select('id')))
    else ok(await db.from('reservations').insert({ ...r, kind }).select('id'))
  },
  async saveUnit({ id, ...u }) {
    if (id) one(ok(await db.from('units').update({ name: u.name, active: u.active }).eq('id', id).select('id')))
    else ok(await db.from('units').insert(u).select('id'))
  },
  async saveType(slug, p) { one(ok(await db.from('room_types').update({ ...p, updated_at: new Date().toISOString() }).eq('slug', slug).select('slug'))) },
}
