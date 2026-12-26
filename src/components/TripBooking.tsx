import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CalendarDays, Check, ChevronDown, Lock, MessageCircle, Minus, Plus, Users, X } from 'lucide-react'
import { bookingText } from '../content/bookingText'
import { site } from '../content/site'
import { showDrafts, type Trip, type TripType } from '../content/trips'
import { tripText } from '../content/tripText'
import { sendTripRequest } from '../lib/api'
import { useBooking } from '../lib/booking'
import { today } from '../lib/dates'
import { count, egp, fmtDate, num } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { fromTripRate, MAX_TRIP_CHILDREN, MAX_TRIP_PARTY, tripTotal, validateTrip, type TripError, type TripSearch } from '../lib/trip'
import { waLink, waMessage } from '../lib/whatsapp'
import { SendFailed, SentSteps } from './BookingPanel'
import { Calendar } from './Calendar'

const KEY = 'svc-trips' // separate from the stay search in 'svc-booking'
const bad = 'text-[14px] font-semibold text-[#9a2f16]'
const box = 'rounded-xl border border-ocean/30 bg-white/60'
const read = (): Record<string, TripSearch> => { try { return JSON.parse(sessionStorage.getItem(KEY) ?? '{}') ?? {} } catch { return {} } }

/** Shared and private are both offered in a preview, until the owner says which ones exist. */
const typesOf = (t: Trip): TripType[] => (t.types.length || t.status === 'confirmed' || !showDrafts ? t.types : ['shared', 'private'])

/** One request per trip, kept until the tab closes. */
function useTripSearch(trip: Trip) {
  const [s, set] = useState<TripSearch>({ date: '', time: '', adults: 1, children: 0, type: typesOf(trip)[0] ?? null, note: '' })
  useEffect(() => { const old = read()[trip.slug]; if (old) set((x) => ({ ...x, ...old })) }, [trip.slug])
  const update = (p: Partial<TripSearch>) => { const n = { ...s, ...p }; set(n); try { sessionStorage.setItem(KEY, JSON.stringify({ ...read(), [trip.slug]: n })) } catch { /* storage unavailable */ } }
  return [s, update] as const
}
type Update = (p: Partial<TripSearch>) => void

function Stepper({ label, value, min, max, set }: { label: string; value: number; min: number; max: number; set: (n: number) => void }) {
  const { lang } = useI18n()
  const x = tripText[lang]
  const btn = 'grid h-12 w-11 place-items-center rounded-xl hover:bg-sand/40 disabled:opacity-30'
  return (
    <div role="group" aria-label={label}><p className="mb-1.5 text-[15px] font-bold">{label}</p>
      <div className={`flex items-center justify-between ${box}`}>
        <button type="button" className={btn} disabled={value <= min} onClick={() => set(value - 1)} aria-label={`${x.fewer}: ${label}`}><Minus size={17} /></button>
        <span aria-live="polite" className="text-[16px] font-semibold">{num(value, lang)}</span>
        <button type="button" className={btn} disabled={value >= max} onClick={() => set(value + 1)} aria-label={`${x.more}: ${label}`}><Plus size={17} /></button></div></div>
  )
}

function Panel({ trip, s, update, onRequest }: { trip: Trip; s: TripSearch; update: Update; onRequest: () => void }) {
  const { lang } = useI18n()
  const x = tripText[lang]
  const [cal, setCal] = useState(false)
  const [error, setError] = useState<TripError | null>(null)
  const date = useRef<HTMLButtonElement>(null), time = useRef<HTMLSelectElement>(null)
  const types = typesOf(trip), total = tripTotal(trip.rates, s), rate = trip.rates[s.type ?? 'shared'], low = fromTripRate(trip.rates)
  const max = trip.groupSize?.max ?? MAX_TRIP_PARTY
  const change = (p: Partial<TripSearch>) => { setError(null); update(p) }
  function go() {
    const e = validateTrip(s, trip, today())
    setError(e)
    if (!e) return onRequest()
    if (e === 'errTime') time.current?.focus(); else if (e !== 'errParty') date.current?.focus()
  }
  return (
    <div className="grid gap-5">
      <div><h2 className="pe-10 text-[32px] leading-tight lg:pe-0 rtl:text-[25px]">{x.panel}</h2><span aria-hidden className="mt-3 block h-[3px] w-16 bg-amber" />
        {rate?.group != null ? <p className="mt-4 text-[20px] font-semibold">{egp(rate.group, lang)} <span className="text-[14px] font-normal">{x.perGroup}</span></p>
          : rate?.adult != null ? <p className="mt-4 text-[20px] font-semibold">{egp(rate.adult, lang)} <span className="text-[14px] font-normal">{x.perAdult}</span>{rate.child != null && <span className="block text-[15px]">{egp(rate.child, lang)} <span className="font-normal">{x.perChild}</span></span>}</p>
            : <p className="mt-4 text-[20px] font-semibold">{low ? `${x.from} ${egp(low.amount, lang)}` : x.priceAsk}</p>}</div>
      <div><p className="mb-1.5 text-[15px] font-bold">{x.date}</p>
        <button ref={date} type="button" aria-haspopup="dialog" aria-label={`${x.date}: ${s.date ? fmtDate(s.date, lang) : x.pickDate}`} aria-describedby="trip-err" onClick={() => { setError(null); setCal(true) }} className={`flex min-h-12 w-full items-center gap-3 px-4 text-start text-[15px] hover:bg-white ${box} ${error === 'errDate' || error === 'errPast' ? '!border-[#9a2f16]' : ''}`}>
          <CalendarDays size={21} strokeWidth={1.6} aria-hidden /><span className={`grow ${s.date ? 'font-semibold' : 'text-ocean/75'}`}>{s.date ? fmtDate(s.date, lang) : x.pickDate}</span><ChevronDown size={18} aria-hidden /></button></div>
      {trip.departures.length > 0 && <label className="block text-[15px] font-bold">{x.time}
        <select ref={time} value={s.time} onChange={(e) => change({ time: e.target.value })} aria-invalid={error === 'errTime'} aria-describedby="trip-err" className={`mt-1.5 min-h-12 w-full px-4 font-normal aria-invalid:border-[#9a2f16] ${box}`}><option value="" disabled>{x.pickTime}</option>{trip.departures.map((d) => <option key={d}>{d}</option>)}</select></label>}
      <div className="grid grid-cols-2 gap-5">
        <Stepper label={x.adults} value={s.adults} min={1} max={max - s.children} set={(adults) => change({ adults })} />
        <Stepper label={x.children} value={s.children} min={0} max={Math.min(MAX_TRIP_CHILDREN, max - s.adults)} set={(children) => change({ children })} /></div>
      {types.length > 0 && <fieldset><legend className="mb-1.5 text-[15px] font-bold">{x.type}</legend>
        <div className="grid grid-cols-2 gap-3">{types.map((k) => { const I = k === 'shared' ? Users : Lock; return (
          <button key={k} type="button" aria-pressed={s.type === k} onClick={() => change({ type: k })} className={`flex min-h-12 items-center justify-center gap-2.5 text-[15px] font-semibold transition-colors ${s.type === k ? 'rounded-xl border border-sea bg-sea text-white' : `${box} hover:bg-white`}`}><I size={19} strokeWidth={1.8} aria-hidden />{x[k]}</button>) })}</div></fieldset>}
      {total != null && <p className="flex justify-between border-t border-ocean/12 pt-4 text-[19px] font-bold"><span>{x.total}</span><span>{egp(total, lang)}</span></p>}
      <div><p id="trip-err" role="alert" className={error ? `mb-2 ${bad}` : 'sr-only'}>{error && x[error]}</p>
        <button type="button" onClick={go} className="btn-sea !min-h-14 w-full !rounded-xl !text-[17px]">{x.request}</button>
        <p className="mt-3 text-center text-[14px]">{x.subject}</p></div>
      {cal && <Calendar phase="checkIn" anchor={date.current} setPhase={(p) => { if (!p) { setCal(false); date.current?.focus() } }} single={{ date: s.date, title: x.calTitle, pick: (d) => change({ date: d }) }} />}
    </div>
  )
}

function RequestForm({ trip, s, update, close }: { trip: Trip; s: TripSearch; update: Update; close: () => void }) {
  const { t, lang } = useI18n()
  const b = bookingText[lang], x = tripText[lang]
  const { contact: c, setContact } = useBooking() // contact details carry over between stay and trip requests
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'fail'>('idle')
  const [err, setErr] = useState<{ name?: boolean; phone?: boolean; email?: boolean }>({})
  const form = useRef<HTMLFormElement>(null), done = useRef<HTMLHeadingElement>(null)
  const [wa, setWa] = useState<string | null>(null)
  const open = trip.status === 'confirmed', total = tripTotal(trip.rates, s)
  useEffect(() => { if (state === 'sent') done.current?.focus() }, [state])

  async function submit(e: React.SyntheticEvent) {
    e.preventDefault()
    if (state === 'busy' || !open) return
    const name = c.name.trim(), email = c.email.trim(), phone = c.phone.trim().replace(/[٠-٩]/g, (n) => String(n.charCodeAt(0) - 0x660))
    const v = { name: name.length < 2, phone: !/^[+0-9][0-9 ()-]{6,24}$/.test(phone), email: !!email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) }
    setErr(v)
    const first = (['name', 'phone', 'email'] as const).find((k) => v[k])
    if (first) return (form.current!.elements.namedItem(first) as HTMLElement).focus()
    if (site.whatsapp) {
      const url = waLink(site.whatsapp, waMessage(b.waTrip, [
        [x.trip, trip.name[lang]], [x.date, fmtDate(s.date, lang)], [x.time, s.time], [x.type, s.type && x[s.type]], [b.adults, num(s.adults, lang)], [b.children, s.children ? num(s.children, lang) : null],
        total == null ? [x.price, x.priceAsk] : [x.total, egp(total, lang)], [b.name, name], [b.phone, phone], [b.email, email], [b.note, s.note.trim()],
      ], b.waEnd))
      setWa(url)
      window.open(url, '_blank', 'noopener') // inside the tap itself, or phones block it
    }
    setState('busy')
    try {
      await sendTripRequest({
        experience_slug: trip.slug, trip_date: s.date, departure_time: s.time || null, adults: s.adults, children: s.children, trip_type: s.type,
        quoted_total: total, guest_name: name, phone, email: email || null, note: s.note.trim() || null, language: lang,
      })
      update({ note: '' }); setState('sent')
    } catch { setState('fail') }
  }
  const party = [count(s.adults, b.a1, b.an, lang), s.children > 0 && count(s.children, b.c1, b.cn, lang)].filter(Boolean).join(lang === 'ar' ? '، ' : ', ')
  const rows: [string, string][] = [[x.trip, trip.name[lang]], [x.date, s.date && fmtDate(s.date, lang)], ...(s.time ? [[x.time, s.time] as [string, string]] : []), [x.guests, party],
    ...(s.type ? [[x.type, x[s.type]] as [string, string]] : []), [total == null ? x.price : x.total, total == null ? x.priceAsk : egp(total, lang)]]
  const summary = (
    <section aria-labelledby="ts-h" className="rounded-[18px] bg-ivory p-5"><h3 id="ts-h" className="!font-sans text-[17px] !font-bold !tracking-normal">{x.summary}</h3>
      <dl className="mt-4 grid gap-2.5 text-[15px]">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-5"><dt>{k}</dt><dd className="text-end font-bold">{v}</dd></div>)}</dl>
      {state !== 'sent' && <button type="button" onClick={close} className="mt-3 min-h-11 text-[14px] font-bold underline decoration-amber decoration-2 underline-offset-4">{b.edit}</button>}</section>)

  if (state === 'sent') return (
    <div className="grid gap-6 md:grid-cols-2">
      <div><span className="grid size-14 place-items-center rounded-full bg-palm text-white"><Check aria-hidden /></span>
        <h2 ref={done} tabIndex={-1} id="trip-req-h" className="mt-4 text-[40px] leading-none outline-none">{b.sent}</h2>
        <SentSteps wa={wa} text={x.sentText} />
        <button type="button" onClick={close} className="btn mt-4 border border-sea">{b.done}</button></div>
      {summary}</div>)

  const field = (k: 'name' | 'phone' | 'email', label: string, msg: string, props: object, opt = false) => (
    <label className="block text-[15px] font-bold">{label}{opt && <span className="font-normal"> ({b.optional})</span>}
      <input name={k} value={c[k]} onKeyDown={(e) => { if (e.key === 'Enter') submit(e) }} onChange={(e) => { setContact({ [k]: e.target.value }); setErr({ ...err, [k]: false }) }} aria-invalid={!!err[k]} aria-describedby={`t-${k}`} className="field mt-1.5 font-normal aria-invalid:border-[#9a2f16]" {...props} />
      <span id={`t-${k}`} role="alert" className={err[k] ? `mt-1 block ${bad}` : 'sr-only'}>{err[k] && msg}</span></label>)
  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:gap-8">
      <div className="grid content-start gap-4"><h2 id="trip-req-h" className="pe-12 text-[36px] max-md:text-[29px] leading-none">{x.formTitle}</h2>
        {field('name', b.name, t.errName, { autoComplete: 'name', maxLength: 120, required: true })}
        {field('phone', b.phone, t.errPhone, { type: 'tel', dir: 'ltr', autoComplete: 'tel', maxLength: 25, required: true })}
        {field('email', b.email, b.errEmail, { type: 'email', dir: 'ltr', autoComplete: 'email', maxLength: 200 }, true)}
        <label className="block text-[15px] font-bold">{b.note}<span className="font-normal"> ({b.optional})</span><textarea rows={3} maxLength={1000} value={s.note} placeholder={x.noteHint} onChange={(e) => update({ note: e.target.value })} className="field mt-1.5 font-normal placeholder:text-ocean/65" /></label></div>
      <div className="grid content-start gap-4">{summary}
        {state === 'fail' && <SendFailed wa={wa} />}
        {!open && <p className="rounded-xl bg-sand/40 p-3.5 text-[14px] font-semibold">{x.draftSend}</p>}
        <button type="button" onClick={submit} disabled={state === 'busy' || !open} className="btn-sea !min-h-14 disabled:opacity-45">{site.whatsapp && <MessageCircle size={20} aria-hidden />}{state === 'busy' ? t.sending : site.whatsapp ? b.waSend : b.send}</button>
        <p className="text-[13px] leading-relaxed">{site.whatsapp && `${b.waNote} `}{x.sendNote} {t.privacyNote}</p></div>
    </form>
  )
}

/** Sticky panel on wide screens; a bottom bar that opens the same panel on small ones. */
export function TripBooking({ trip }: { trip: Trip }) {
  const { lang } = useI18n()
  const x = tripText[lang], b = bookingText[lang]
  const [s, update] = useTripSearch(trip)
  const sheet = useRef<HTMLDialogElement>(null), form = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(0)
  const request = () => { sheet.current?.close(); setOpen((n) => n + 1); form.current?.showModal(); requestAnimationFrame(() => form.current?.scrollTo(0, 0)) }
  const total = tripTotal(trip.rates, s), low = fromTripRate(trip.rates)
  const modal = (ref: typeof sheet, props: object, className: string, children: ReactNode) => (
    <dialog ref={ref} {...props} onClick={(e) => { if (e.target === ref.current) ref.current?.close() }} className={`fixed overflow-y-auto bg-paper p-5 text-ocean backdrop:bg-ocean/60 ${className}`}>
      <button type="button" onClick={() => ref.current?.close()} aria-label={b.close} className="absolute end-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-ivory hover:bg-sand/50"><X size={20} /></button>{children}</dialog>)
  return (
    <>
      <aside aria-label={x.panel} className="hidden lg:block"><div className="sticky top-[96px] max-h-[calc(100dvh-112px)] overflow-y-auto rounded-[18px] border border-amber/70 bg-paper p-6 shadow-[0_14px_34px_-18px_rgb(11_41_46/.4)] xl:p-7"><Panel trip={trip} s={s} update={update} onRequest={request} /></div></aside>
      <div className="room-bar fixed inset-x-0 bottom-0 z-30 border-t border-ocean/12 bg-paper/97 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(11_41_46/.35)] lg:hidden">
        <div className="wrap flex items-center justify-between gap-4 py-3"><p className="min-w-0 text-[13px] leading-snug"><strong className="block text-[16px]">{total != null ? egp(total, lang) : low ? `${x.from} ${egp(low.amount, lang)}` : x.priceAsk}</strong><span className="block truncate">{s.date ? fmtDate(s.date, lang) : trip.name[lang]}</span></p>
          <button type="button" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()} className="btn-sea shrink-0 !rounded-xl max-[379px]:px-4"><CalendarDays size={18} aria-hidden className="max-[379px]:hidden" />{x.request}</button></div></div>
      {modal(sheet, { 'aria-label': x.panel }, 'inset-x-0 top-auto bottom-0 max-h-[92dvh] w-full rounded-t-[24px] pb-[calc(2rem+env(safe-area-inset-bottom))] md:mx-auto md:max-w-[560px] lg:hidden', <Panel trip={trip} s={s} update={update} onRequest={request} />)}
      {modal(form, { 'aria-labelledby': 'trip-req-h' }, 'inset-0 m-auto h-fit max-h-[94dvh] w-full max-w-[940px] max-md:mb-0 max-md:rounded-t-[24px] max-md:pb-[calc(2rem+env(safe-area-inset-bottom))] md:rounded-[24px] md:p-9', open > 0 && <RequestForm key={open} trip={trip} s={s} update={update} close={() => form.current?.close()} />)}
    </>
  )
}
