import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, Search as SearchIcon } from 'lucide-react'
import { useI18n } from '../lib/i18n'
import { useBooking } from '../lib/booking'
import { addDays, today, validateSearch, type SearchError } from '../lib/dates'
import { Icon } from './ui'

export const fmtDate = (d: string, lang: string) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(d))

/** Native control stretched invisibly over the styled value: real pickers, real keyboard support. */
function Cell({ icon, label, value, children, className = '' }: { icon: string; label: string; value: string; children: ReactNode; className?: string }) {
  return (
    <label className={`relative flex min-w-0 items-center gap-3 rounded-2xl px-2 py-3 transition-colors hover:bg-ivory has-focus-visible:outline-3 has-focus-visible:outline-amber md:gap-4 md:px-4 ${className}`}>
      <Icon name={icon} className="size-6 md:size-7" />
      <span className="min-w-0"><span className="block text-[14px] font-bold">{label}</span>
        <span aria-hidden className="mt-0.5 flex items-center gap-1.5 text-[14px] whitespace-nowrap">{value}<ChevronDown size={15} /></span></span>
      {children}
    </label>
  )
}
const over = 'absolute inset-0 size-full cursor-pointer opacity-0'

export function BookingWidget({ onSearch }: { onSearch?: () => void }) {
  const { t, lang, to } = useI18n()
  const { search: s, update } = useBooking()
  const nav = useNavigate()
  const [now, setNow] = useState('')
  const [error, setError] = useState<SearchError | null>(null)
  const refs = { checkIn: useRef<HTMLInputElement>(null), checkOut: useRef<HTMLInputElement>(null), guests: useRef<HTMLSelectElement>(null), rooms: useRef<HTMLSelectElement>(null) }
  useEffect(() => setNow(today()), [])
  const n = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  const count = (v: number, one: string, many: string) => `${n.format(v)} ${v === 1 || (lang === 'ar' && v > 10) ? one : many}`
  const pick = (e: React.MouseEvent<HTMLInputElement>) => { try { e.currentTarget.showPicker() } catch { /* native fallback */ } }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const bad = validateSearch(s, today())
    setError(bad?.error ?? null)
    if (bad) return refs[bad.field].current?.focus()
    onSearch ? onSearch() : nav(to('/book'))
  }
  const change = (p: Parameters<typeof update>[0]) => { setError(null); update(p) }
  const divide = 'xl:before:absolute xl:before:inset-y-3 xl:before:-start-1 xl:before:w-px xl:before:bg-ocean/15'

  return (
    <form onSubmit={submit} noValidate className="rounded-[22px] bg-paper p-3 text-ocean shadow-[0_14px_34px_-10px_rgb(11_41_46/.38)] md:p-4">
      <div className="grid grid-cols-2 items-center gap-x-2 md:grid-cols-4 xl:grid-cols-[1fr_1fr_1fr_1fr_auto]">
        <Cell icon="booking" label={t.checkIn} value={s.checkIn ? fmtDate(s.checkIn, lang) : t.selectDate}>
          <input ref={refs.checkIn} type="date" className={over} value={s.checkIn} min={now} onClick={pick} onChange={(e) => change({ checkIn: e.target.value })} aria-invalid={error === 'errIn' || error === 'errPast'} aria-describedby="bw-err" /></Cell>
        <Cell icon="booking" label={t.checkOut} value={s.checkOut ? fmtDate(s.checkOut, lang) : t.selectDate} className={divide}>
          <input ref={refs.checkOut} type="date" className={over} value={s.checkOut} min={addDays(s.checkIn || now || '2026-01-01', 1)} onClick={pick} onChange={(e) => change({ checkOut: e.target.value })} aria-invalid={error === 'errOut' || error === 'errOrder'} aria-describedby="bw-err" /></Cell>
        <Cell icon="guests" label={t.guests} value={count(s.guests, t.g1, t.gn)} className={`max-md:border-t max-md:border-ocean/12 max-md:rounded-none ${divide}`}>
          <select ref={refs.guests} className={over} value={s.guests} onChange={(e) => change({ guests: +e.target.value })}>{Array.from({ length: 20 }, (_, k) => <option key={k} value={k + 1}>{count(k + 1, t.g1, t.gn)}</option>)}</select></Cell>
        <Cell icon="stay" label={t.rooms} value={count(s.rooms, t.r1, t.rn)} className={`max-md:border-t max-md:border-ocean/12 max-md:rounded-none ${divide}`}>
          <select ref={refs.rooms} className={over} value={s.rooms} onChange={(e) => change({ rooms: +e.target.value })} aria-invalid={error === 'errFit'} aria-describedby="bw-err">{Array.from({ length: 10 }, (_, k) => <option key={k} value={k + 1}>{count(k + 1, t.r1, t.rn)}</option>)}</select></Cell>
        <button className="btn-sea col-span-2 mt-2 !min-h-14 md:col-span-4 xl:col-span-1 xl:mt-0 xl:px-8"><SearchIcon size={20} aria-hidden />{t.check}</button>
      </div>
      <p id="bw-err" role="alert" className={error ? 'px-3 pt-2 text-[14px] font-semibold text-[#9a2f16]' : 'sr-only'}>{error && t[error]}</p>
    </form>
  )
}
