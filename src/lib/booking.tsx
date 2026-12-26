import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { policy, type MealCode } from '../content/pricing'
import { addDays, maxAdults, MAX_CHILDREN, MAX_ROOMS, type Search } from './dates'

export interface Contact { name: string; phone: string; email: string; note: string }
interface State { search: Search; meals: Record<string, MealCode>; contact: Contact }

const KEY = 'svc-booking'
const initial: State = {
  search: { checkIn: '', checkOut: '', adults: 2, children: 0, childAges: [], rooms: 1 },
  meals: {}, contact: { name: '', phone: '', email: '', note: '' },
}
interface Booking extends State {
  update: (p: Partial<Search>) => void
  setMeal: (slug: string, m: MealCode) => void
  setContact: (p: Partial<Contact>) => void
}
const Ctx = createContext<Booking>({ ...initial, update: () => {}, setMeal: () => {}, setContact: () => {} })
const iso = (v: unknown) => (typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? v : '')
const int = (v: unknown, min: number, max: number, d: number) => { const n = Number(v); return v != null && Number.isInteger(n) && n >= min && n <= max ? n : d }
const save = (s: State) => { try { sessionStorage.setItem(KEY, JSON.stringify(s)) } catch { /* storage unavailable */ } }

/** One booking state for the whole visit. It survives navigation and reloads, and is cleared with the tab. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, set] = useState(initial)
  useEffect(() => {
    try {
      const p = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
      if (!p?.search) return
      const s = p.search, kids = policy.showChildren ? int(s.children, 0, MAX_CHILDREN, 0) : 0, rooms = int(s.rooms, 1, MAX_ROOMS, 1)
      set({
        search: { checkIn: iso(s.checkIn), checkOut: iso(s.checkOut), adults: int(s.adults, 1, maxAdults(rooms), 2), children: kids, childAges: Array.from({ length: kids }, (_, i) => int(s.childAges?.[i], 0, 17, -1)), rooms },
        meals: p.meals ?? {}, contact: { ...initial.contact, ...p.contact },
      })
    } catch { /* storage unavailable */ }
  }, [])
  const change = (f: (s: State) => State) => set((old) => { const n = f(old); save(n); return n })
  const update = (p: Partial<Search>) => change((old) => {
    const n = { ...old.search, ...p }
    if (p.checkIn && n.checkOut && n.checkOut <= p.checkIn) n.checkOut = addDays(p.checkIn, 1)
    n.adults = Math.min(n.adults, maxAdults(n.rooms))
    if (p.children != null) n.childAges = Array.from({ length: p.children }, (_, i) => old.search.childAges[i] ?? -1)
    return { ...old, search: n }
  })
  return <Ctx.Provider value={{ ...state, update,
    setMeal: (slug, m) => change((o) => ({ ...o, meals: { ...o.meals, [slug]: m } })),
    setContact: (p) => change((o) => ({ ...o, contact: { ...o.contact, ...p } })) }}>{children}</Ctx.Provider>
}
export const useBooking = () => useContext(Ctx)
