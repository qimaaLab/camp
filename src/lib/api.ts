import { site } from '../content/site'
import type { RoomEdit } from './roomEdit'

const headers = { apikey: site.supabaseKey, 'Content-Type': 'application/json' }

/** Remaining rooms per type. null = the owner has not entered an inventory count yet. */
export async function checkAvailability(checkIn: string, checkOut: string, signal?: AbortSignal): Promise<Record<string, number | null>> {
  const r = await fetch(`${site.supabaseUrl}/rest/v1/rpc/check_availability`, {
    method: 'POST', headers, signal, body: JSON.stringify({ p_check_in: checkIn, p_check_out: checkOut }),
  })
  if (!r.ok) throw new Error(`availability ${r.status}`)
  const rows: { slug: string; remaining: number | null }[] = await r.json()
  return Object.fromEntries(rows.map((x) => [x.slug, x.remaining]))
}

export interface BookingRequest {
  room_slug: string; check_in: string; check_out: string; rooms: number
  guests: number; adults: number; children: number; child_ages: number[] | null
  meal_plan: string | null; quoted_total: number | null; email: string | null
  guest_name: string; phone: string; note: string | null; language: string
}
export async function sendBookingRequest(b: BookingRequest) {
  const r = await fetch(`${site.supabaseUrl}/rest/v1/booking_requests`, {
    // keepalive: the request still arrives when WhatsApp takes over the screen
    method: 'POST', keepalive: true, headers: { ...headers, Prefer: 'return=minimal' }, body: JSON.stringify(b),
  })
  if (!r.ok) throw new Error(`booking ${r.status}`)
}

/** Trip requests are kept apart from stay requests. The database refuses trips that are not active. */
export interface TripRequest {
  experience_slug: string; trip_date: string; departure_time: string | null; adults: number; children: number
  trip_type: 'shared' | 'private' | null; quoted_total: number | null
  guest_name: string; phone: string; email: string | null; note: string | null; language: string
}
export async function sendTripRequest(b: TripRequest) {
  const r = await fetch(`${site.supabaseUrl}/rest/v1/experience_requests`, {
    // keepalive: the request still arrives when WhatsApp takes over the screen
    method: 'POST', keepalive: true, headers: { ...headers, Prefer: 'return=minimal' }, body: JSON.stringify(b),
  })
  if (!r.ok) throw new Error(`trip ${r.status}`)
}

export interface PublishedRoom { slug: string; active: boolean; published: Partial<RoomEdit> | null }
export async function getPublishedRooms(): Promise<PublishedRoom[]> {
  const r = await fetch(`${site.supabaseUrl}/rest/v1/room_types?select=slug,active,published`, { headers })
  if (!r.ok) throw new Error(`rooms ${r.status}`)
  return r.json()
}
