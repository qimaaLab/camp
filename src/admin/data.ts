import type { MealCode } from '../content/pricing'
import type { RoomEdit } from '../lib/roomEdit'
import type { T } from './text'

export type ReqStatus = 'new' | 'confirmed' | 'declined' | 'cancelled'
export type ResStatus = 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled' | 'no_show'
export interface Req {
  id: string; kind: 'stay' | 'trip'; number: number; name: string; phone: string; email: string | null; note: string | null; language: 'en' | 'ar'; status: ReqStatus; created: string
  slug: string; from: string; to: string; time: string | null; adults: number; children: number; rooms: number; meal: MealCode | null; tripType: 'shared' | 'private' | null; quoted: number | null
}
export interface Reservation {
  id: string; number: number; request_id: string | null; unit_id: string; kind: 'guest' | 'block'; status: ResStatus; check_in: string; check_out: string
  guest_name: string; phone: string; email: string | null; adults: number; children: number; meal_plan: MealCode | null; total: number | null; note: string | null
}
export type ReservationInput = Omit<Reservation, 'id' | 'number' | 'request_id'> & { id?: string }
export interface Unit { id: string; room_slug: string; name: string; active: boolean }
export interface RoomType { slug: string; active: boolean; draft: RoomEdit | null; published: RoomEdit | null }
export interface Data { requests: Req[]; reservations: Reservation[]; units: Unit[]; types: RoomType[] }
export interface Staff { name: string; role: 'owner' | 'reception' }

/** The panel talks only to this. Supabase and the demo both provide it, so another backend can too. */
export interface Api {
  staff(): Promise<Staff | null>
  signIn(email: string, password: string): Promise<Staff>
  signOut(): Promise<void>
  load(): Promise<Data>
  confirmStay(id: string, units: string[], total: number | null): Promise<void>
  setRequest(kind: Req['kind'], id: string, status: ReqStatus): Promise<void>
  saveReservation(r: ReservationInput): Promise<void>
  saveUnit(u: { id?: string; room_slug: string; name: string; active: boolean }): Promise<void>
  saveType(slug: string, p: Partial<Omit<RoomType, 'slug'>>): Promise<void>
}
/** Carries the key of a message in text.ts. */
export class AdminError extends Error { constructor(public key: keyof T) { super(key) } }

export const live = (r: Reservation) => r.status !== 'cancelled' && r.status !== 'no_show'
export const overlaps = (r: Pick<Reservation, 'check_in' | 'check_out'>, from: string, to: string) => r.check_in < to && r.check_out > from
export const reqCode = (r: Req) => `${r.kind === 'stay' ? 'REQ' : 'TRIP'}-${r.number}`
export const resCode = (r: Pick<Reservation, 'number'>) => `RES-${r.number}`
/** Units in use with nothing booked or blocked between the two dates. */
export const freeUnits = (d: Data, from: string, to: string, except?: string) =>
  d.units.filter((u) => u.active && !d.reservations.some((r) => r.unit_id === u.id && r.id !== except && live(r) && overlaps(r, from, to)))
