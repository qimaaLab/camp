import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { addDays, type Search } from './dates'

const KEY = 'svc-search'
const initial: Search = { checkIn: '', checkOut: '', guests: 2, rooms: 1 }
const Ctx = createContext<{ search: Search; update: (p: Partial<Search>) => void }>({ search: initial, update: () => {} })
const iso = (v: unknown) => (typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? v : '')
const int = (v: unknown, max: number, d: number) => { const n = Number(v); return Number.isInteger(n) && n >= 1 && n <= max ? n : d }

/** Keeps the search while the visitor moves between pages. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [search, set] = useState(initial)
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
      if (s) set({ checkIn: iso(s.checkIn), checkOut: iso(s.checkOut), guests: int(s.guests, 20, 2), rooms: int(s.rooms, 10, 1) })
    } catch { /* storage unavailable */ }
  }, [])
  const update = (p: Partial<Search>) => set((old) => {
    const n = { ...old, ...p }
    if (p.checkIn && n.checkOut && n.checkOut <= p.checkIn) n.checkOut = addDays(p.checkIn, 1)
    try { sessionStorage.setItem(KEY, JSON.stringify(n)) } catch { /* storage unavailable */ }
    return n
  })
  return <Ctx.Provider value={{ search, update }}>{children}</Ctx.Provider>
}
export const useBooking = () => useContext(Ctx)
