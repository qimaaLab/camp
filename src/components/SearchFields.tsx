import { useEffect, useId, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react'
import { ChevronDown } from 'lucide-react'
import { bookingText } from '../content/bookingText'
import { policy } from '../content/pricing'
import { useBooking } from '../lib/booking'
import { addDays, MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS, today, validateSearch, type Search, type SearchError, type SearchField } from '../lib/dates'
import { count, fmtDate, num } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { Icon } from './ui'

const over = 'absolute inset-0 size-full cursor-pointer opacity-0'
export interface FieldsHandle { check: () => boolean }

/** Native control stretched invisibly over the styled value: real pickers, real keyboard support. */
function Cell({ icon, label, value, children, className }: { icon: string; label: string; value: string; children: ReactNode; className: string }) {
  return (
    <label className={`relative flex min-w-0 items-center gap-3 transition-colors hover:bg-ivory has-focus-visible:outline-3 has-focus-visible:outline-amber ${className}`}>
      <Icon name={icon} className="size-6" />
      <span className="min-w-0"><span className="block text-[14px] font-bold">{label}</span>
        <span aria-hidden className="mt-0.5 flex items-center gap-1 text-[14px] whitespace-nowrap">{value}<ChevronDown size={15} /></span></span>
      {children}
    </label>
  )
}

/** The one set of search inputs. `bar` is the wide search strip, `panel` the booking sidebar. */
export function SearchFields({ variant, action, ref }: { variant: 'bar' | 'panel'; action?: ReactNode; ref?: Ref<FieldsHandle> }) {
  const { t, lang } = useI18n()
  const b = bookingText[lang]
  const { search: s, update } = useBooking()
  const [now, setNow] = useState('')
  const [error, setError] = useState<SearchError | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const id = useId()
  useEffect(() => setNow(today()), [])
  useImperativeHandle(ref, () => ({
    check() {
      const bad = validateSearch(s, today(), policy.askChildAges)
      setError(bad?.error ?? null)
      if (bad) box.current?.querySelector<HTMLElement>(`[data-f="${bad.error === 'errAges' ? 'age' : bad.field}"]`)?.focus()
      return !bad
    },
  }))
  const change = (p: Partial<Search>) => { setError(null); update(p) }
  const pick = (e: React.MouseEvent<HTMLInputElement>) => { try { e.currentTarget.showPicker() } catch { /* native fallback */ } }
  const bar = variant === 'bar'
  const cell = bar ? 'rounded-xl px-2 py-3 md:px-3' : 'rounded-xl border border-ocean/18 px-3 py-2.5'
  const a11y = { 'aria-describedby': `${id}-err` }
  const invalid = (...e: SearchError[]) => !!error && e.includes(error)
  const list = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)
  const sel = (f: SearchField, value: number, set: (n: number) => void, opts: [number, string][], bad: boolean) =>
    <select data-f={f} className={over} value={value} onChange={(e) => set(+e.target.value)} aria-invalid={bad} {...a11y}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
  const kids = (n: number) => (n ? count(n, b.c1, b.cn, lang) : b.none)
  const msg = error && (error in b ? b[error as keyof typeof b] : t[error as keyof typeof t])

  return (
    <div ref={box}>
      <div className={bar ? 'grid grid-cols-2 items-center gap-x-1 md:grid-cols-5 xl:grid-cols-[1.15fr_1.15fr_1fr_1fr_1fr_auto]' : 'grid grid-cols-2 gap-2.5'}>
        <Cell className={cell} icon="booking" label={t.checkIn} value={s.checkIn ? fmtDate(s.checkIn, lang) : t.selectDate}>
          <input data-f="checkIn" type="date" className={over} value={s.checkIn} min={now} onClick={pick} onChange={(e) => change({ checkIn: e.target.value })} aria-invalid={invalid('errIn', 'errPast')} {...a11y} /></Cell>
        <Cell className={cell} icon="booking" label={t.checkOut} value={s.checkOut ? fmtDate(s.checkOut, lang) : t.selectDate}>
          <input data-f="checkOut" type="date" className={over} value={s.checkOut} min={addDays(s.checkIn || now || '2026-01-01', 1)} onClick={pick} onChange={(e) => change({ checkOut: e.target.value })} aria-invalid={invalid('errOut', 'errOrder', 'errLong')} {...a11y} /></Cell>
        <Cell className={cell} icon="guests" label={b.adults} value={count(s.adults, b.a1, b.an, lang)}>{sel('adults', s.adults, (n) => change({ adults: n }), list(1, MAX_ADULTS).map((n) => [n, count(n, b.a1, b.an, lang)]), invalid('errAdults', 'errParty'))}</Cell>
        <Cell className={cell} icon="guests" label={b.children} value={kids(s.children)}>{sel('children', s.children, (n) => change({ children: n }), list(0, MAX_CHILDREN).map((n) => [n, kids(n)]), false)}</Cell>
        <Cell className={`${cell} ${bar ? 'max-md:col-span-2' : 'col-span-2'}`} icon="stay" label={b.rooms} value={count(s.rooms, b.r1, b.rn, lang)}>{sel('rooms', s.rooms, (n) => change({ rooms: n }), list(1, MAX_ROOMS).map((n) => [n, count(n, b.r1, b.rn, lang)]), invalid('errFit'))}</Cell>
        {action}
      </div>
      {policy.askChildAges && s.children > 0 && (
        <fieldset className={bar ? 'mt-3 border-t border-ocean/12 px-3 pt-3' : 'mt-3'}>
          <legend className="text-[14px] font-bold">{b.agesTitle}</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">{s.childAges.map((a, i) => (
            <select key={i} data-f="age" aria-label={`${b.childAge} ${num(i + 1, lang)}`} value={a} aria-invalid={error === 'errAges' && a < 0} className="min-h-11 rounded-xl border border-ocean/30 bg-white px-3 text-[15px] aria-invalid:border-[#9a2f16]"
              onChange={(e) => change({ childAges: s.childAges.map((x, k) => (k === i ? +e.target.value : x)) })}>
              <option value={-1} disabled>{b.pickAge}</option>{list(0, 17).map((n) => <option key={n} value={n}>{n ? num(n, lang) : b.under1}</option>)}</select>))}</div>
        </fieldset>)}
      <p id={`${id}-err`} role="alert" className={error ? `pt-2 text-[14px] font-semibold text-[#9a2f16] ${bar ? 'px-3' : ''}` : 'sr-only'}>{msg}</p>
    </div>
  )
}
