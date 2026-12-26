import { useEffect, useState } from 'react'
import { bookingText } from '../content/bookingText'
import { policy } from '../content/pricing'
import type { Room } from '../content/rooms'
import { checkAvailability } from './api'
import { useBooking } from './booking'
import { guestsOf, roomsNeeded, today, validateSearch, type Search } from './dates'
import { useI18n } from './i18n'
import { useRooms } from './rooms'
import { defaultMeal, mealCodes, quote } from './quote'

/** Availability comes through this one hook, so a PMS can replace the source without touching the pages. */
export function useAvailability(s: Search) {
  const [left, setLeft] = useState<Record<string, number | null>>({})
  useEffect(() => {
    setLeft({})
    if (validateSearch(s, today())) return
    const c = new AbortController()
    const id = setTimeout(() => checkAvailability(s.checkIn, s.checkOut, c.signal).then(setLeft, () => { /* unknown: shown as "on request" */ }), 300)
    return () => { clearTimeout(id); c.abort() }
  }, [s.checkIn, s.checkOut])
  return left
}

export function useStay(room: Room, left: Record<string, number | null>) {
  const { lang } = useI18n()
  const b = bookingText[lang]
  const { search: s, meals } = useBooking()
  const { rates } = useRooms()
  const r = rates[room.slug]
  const codes = mealCodes(r)
  const chosen = meals[room.slug]
  const meal = chosen && codes.includes(chosen) ? chosen : defaultMeal(r)
  const need = roomsNeeded(guestsOf(s), room.capacity)
  const n = left[room.slug]
  const soldOut = n != null && n < s.rooms
  return { rates: r, codes, meal, need, fits: need <= s.rooms, soldOut, availability: n == null ? b.availRequest : n === 0 ? b.soldOut : soldOut ? b.tooFew : `${n} ${b.availLeft}`, quote: quote(r, s, meal, policy.fees) }
}
