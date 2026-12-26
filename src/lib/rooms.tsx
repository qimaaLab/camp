import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import manifest from '../content/images.json'
import { rates as builtInRates, type RoomRates } from '../content/pricing'
import { rooms as builtInRooms, type Room } from '../content/rooms'
import { getPublishedRooms, type PublishedRoom } from './api'
import { applyEdit, applyRates } from './roomEdit'

interface Rooms { rooms: Room[]; rates: Record<string, RoomRates> }
const builtIn: Rooms = { rooms: builtInRooms, rates: builtInRates }
const Ctx = createContext<Rooms>(builtIn)
export const photoExists = (k: string) => k in manifest

export function mergeRooms(list: PublishedRoom[]): Rooms {
  const by = Object.fromEntries(list.map((x) => [x.slug, x]))
  return {
    rooms: builtInRooms.filter((r) => by[r.slug]?.active !== false).map((r) => applyEdit(r, by[r.slug]?.published, photoExists)),
    rates: Object.fromEntries(builtInRooms.map((r) => [r.slug, applyRates(builtInRates[r.slug], by[r.slug]?.published)])),
  }
}
/** The built-in rooms show first and stay if the database can't be reached. Published admin changes replace them. */
export function RoomsProvider({ children }: { children: ReactNode }) {
  const [v, set] = useState(builtIn)
  useEffect(() => { getPublishedRooms().then((x) => { if (x.some((r) => r.published || !r.active)) set(mergeRooms(x)) }, () => { /* keep built-in content */ }) }, [])
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>
}
export const useRooms = () => useContext(Ctx)
