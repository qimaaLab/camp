import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { bookingText } from '../content/bookingText'
import { useBooking } from '../lib/booking'
import { addDays, nightsBetween, today } from '../lib/dates'
import { useI18n } from '../lib/i18n'

export type Phase = 'checkIn' | 'checkOut'
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect
const month = (d: string, n = 0) => { const x = new Date(d.slice(0, 7) + '-01T00:00:00Z'); x.setUTCMonth(x.getUTCMonth() + n); return x.toISOString().slice(0, 10) }

/** The site's own calendar. Browser date pickers are blocked in embedded pages and look different everywhere. */
export function Calendar({ phase, setPhase, anchor, single }: { phase: Phase; setPhase: (p: Phase | null) => void; anchor: HTMLElement | null
  /** Pick one date instead of a stay. */ single?: { date: string; title: string; pick: (d: string) => void } }) {
  const { t, lang } = useI18n()
  const b = bookingText[lang]
  const { search, update } = useBooking()
  const s = single ? { checkIn: single.date, checkOut: '' } : search
  const title = single ? single.title : phase === 'checkIn' ? b.pickIn : b.pickOut
  const now = today()
  const [cur, setCur] = useState(() => (phase === 'checkOut' ? s.checkOut || (s.checkIn && addDays(s.checkIn, 1)) : s.checkIn) || now)
  const [view, setView] = useState(() => month(cur))
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  const [moved, setMoved] = useState(false)
  const dlg = useRef<HTMLDialogElement>(null)
  const ar = lang === 'ar', loc = ar ? 'ar-EG' : 'en-GB', first = ar ? 6 : 1 // weeks start on Saturday / Monday
  const fmt = (d: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, { ...o, timeZone: 'UTC' }).format(new Date(d))

  useIso(() => {
    const el = dlg.current!
    el.showModal()
    if (innerWidth >= 768 && anchor) {
      const r = anchor.getBoundingClientRect(), h = el.offsetHeight, w = el.offsetWidth
      setPos({ top: Math.max(12, Math.min(r.bottom + 8, innerHeight - h - 12)), left: Math.max(12, Math.min(ar ? r.right - w : r.left, innerWidth - w - 12)) })
    }
    return () => el.close()
  }, [])
  useEffect(() => { if (moved) dlg.current?.querySelector<HTMLElement>(`[data-d="${cur}"]`)?.focus() }, [cur, moved, view])

  const off = (d: string) => d < now || (phase === 'checkOut' && !!s.checkIn && nightsBetween(s.checkIn, d) > 60)
  function pick(d: string) {
    if (single) { single.pick(d); return setPhase(null) }
    if (phase === 'checkIn' || !s.checkIn || d <= s.checkIn) {
      update({ checkIn: d, ...(s.checkOut <= d && { checkOut: '' }) }); setPhase('checkOut')
    } else { update({ checkOut: d }); setPhase(null) }
  }
  function key(e: React.KeyboardEvent) {
    const side = ar ? -1 : 1
    const step = { ArrowRight: side, ArrowLeft: -side, ArrowDown: 7, ArrowUp: -7 }[e.key]
    const next = step ? addDays(cur, step) : e.key === 'PageDown' ? month(cur, 1) : e.key === 'PageUp' ? month(cur, -1) : null
    if (!next) return
    e.preventDefault()
    const d = next < now ? now : next
    setCur(d); setMoved(true)
    if (d < view) setView(month(d))
    else if (d >= month(view, innerWidth >= 768 ? 2 : 1)) setView(month(d, innerWidth >= 768 ? -1 : 0))
  }
  const grid = (m: string, extra: string) => {
    const lead = (new Date(m).getUTCDay() - first + 7) % 7, days = nightsBetween(m, month(m, 1))
    return (
      <div key={m} className={extra}>
        <p className="mb-2 text-center text-[16px] font-bold" aria-live="polite">{fmt(m, { month: 'long', year: 'numeric' })}</p>
        <div className="grid grid-cols-7 text-center">
          {Array.from({ length: 7 }, (_, i) => <span key={i} aria-hidden className="pb-1.5 text-[12px] font-semibold">{fmt(`2027-08-0${1 + ((i + first) % 7)}`, { weekday: ar ? 'narrow' : 'short' })}</span>)}
          {Array.from({ length: lead }, (_, i) => <span key={'x' + i} />)}
          {Array.from({ length: days }, (_, i) => {
            const d = addDays(m, i), end = d === s.checkIn || d === s.checkOut, mid = !!s.checkOut && d > s.checkIn && d < s.checkOut
            return <button key={d} type="button" data-d={d} disabled={off(d)} tabIndex={d === cur ? 0 : -1} aria-pressed={end} aria-label={fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} onClick={() => pick(d)} onFocus={() => setCur(d)}
              className={`h-11 text-[15px] font-semibold transition-colors disabled:text-ocean/30 disabled:line-through ${end ? 'rounded-xl bg-sea text-white' : mid ? 'bg-sand/45' : 'rounded-xl enabled:hover:bg-sand/60'}`}>{fmt(d, { day: 'numeric' })}</button>
          })}
        </div>
      </div>)
  }
  const nav = 'absolute top-0 grid size-11 place-items-center rounded-full hover:bg-ivory disabled:opacity-25'
  return (
    <dialog ref={dlg} aria-label={title} onCancel={(e) => { e.preventDefault(); setPhase(null) }} onClick={(e) => { if (e.target === dlg.current) setPhase(null) }}
      style={pos ?? undefined} className="fixed m-0 text-ocean backdrop:bg-ocean/35 max-md:inset-x-0 max-md:top-auto max-md:bottom-0 max-md:w-full">
      <div onKeyDown={key} className="rounded-t-[24px] bg-paper p-5 pb-7 max-md:pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-[0_24px_60px_-18px_rgb(11_41_46/.6)] md:w-[680px] md:rounded-[24px] md:p-6">
        <div className="mb-4 flex items-center justify-between gap-4"><p role="status" className="text-[18px] font-bold">{title}</p>
          <button type="button" onClick={() => setPhase(null)} aria-label={t.close} className="grid size-11 place-items-center rounded-full bg-ivory hover:bg-sand/50"><X size={20} /></button></div>
        <div className="relative grid gap-8 md:grid-cols-2">
          <button type="button" aria-label={b.prevMonth} disabled={view <= month(now)} onClick={() => setView(month(view, -1))} className={`${nav} start-0 -translate-y-2.5`}><ChevronLeft className="flip" /></button>
          <button type="button" aria-label={b.nextMonth} onClick={() => setView(month(view, 1))} className={`${nav} end-0 -translate-y-2.5`}><ChevronRight className="flip" /></button>
          {grid(view, '')}{grid(month(view, 1), 'max-md:hidden')}
        </div>
      </div>
    </dialog>
  )
}
