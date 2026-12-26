import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CalendarCheck, Check, MessageCircle, Phone, X } from 'lucide-react'
import { bookingText } from '../content/bookingText'
import { mealNames, policy, type MealCode, type MealOffer } from '../content/pricing'
import type { Room } from '../content/rooms'
import { site } from '../content/site'
import { sendBookingRequest } from '../lib/api'
import { useBooking } from '../lib/booking'
import { guestsOf, today, validateSearch } from '../lib/dates'
import { count, describe, egp, fmtDate, fmtNight, num } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { fromRate } from '../lib/quote'
import { useAvailability, useStay } from '../lib/useStay'
import { waLink, waMessage } from '../lib/whatsapp'
import { SearchFields, type FieldsHandle } from './SearchFields'

type Stay = ReturnType<typeof useStay>
const bad = 'text-[14px] font-semibold text-[#9a2f16]'

export function mealPrice(o: MealOffer | undefined, code: MealCode, lang: 'en' | 'ar') {
  const b = bookingText[lang]
  if (o?.included) return b.included
  if (code === 'RO') return ''
  if (o?.adult == null) return b.extraAsk
  return `${b.extra}: ${egp(o.adult, lang)} ${b.perAdult}${o.child != null ? ` • ${egp(o.child, lang)} ${b.perChild}` : ''}`
}

/** Totals appear only when every part of the price is configured. */
function Price({ stay, quiet }: { stay: Stay; quiet?: boolean }) {
  const { lang } = useI18n()
  const b = bookingText[lang]
  const { search: s } = useBooking()
  const q = stay.quote, d = describe(s, lang)
  if (!q) return <div className="border-t border-ocean/12 pt-4">{!quiet && <p className="mb-1 text-[19px] font-bold">{b.onRequest}</p>}<p className="text-[14px]">{b.onRequestNote}</p></div>
  const row = (l: ReactNode, v: number, strong = false) => <div className={`flex justify-between gap-4 ${strong ? 'border-t border-ocean/12 pt-3 text-[19px] font-bold' : ''}`}><dt>{l}</dt><dd className="whitespace-nowrap">{egp(v, lang)}</dd></div>
  return (
    <div className="border-t border-ocean/12 pt-4 text-[15px]">
      <details open={q.nights.length <= 4} className="mb-2.5"><summary className="font-bold">{b.nightly}</summary>
        <ul className="mt-2 grid max-h-44 gap-1 overflow-y-auto">{q.nights.map((n) => <li key={n.date} className="flex justify-between gap-4 text-[14px]"><span>{fmtNight(n.date, lang)}</span><span>{egp(n.rate, lang)}</span></li>)}</ul></details>
      <dl className="grid gap-2">
        {row(`${b.roomCost} (${d.nightsText} × ${d.rooms})`, q.roomTotal)}
        {q.extraAdults > 0 && row(`${q.extraAdults === 1 ? b.extraAdult : b.extraAdults} (${num(q.extraAdults, lang)} × ${d.nightsText})`, q.extraTotal)}
        {q.mealTotal > 0 && row(`${b.mealCost} (${mealNames[stay.meal!].name[lang]})`, q.mealTotal)}
        {q.fees.map((f) => <div key={f.label.en} className="contents">{row(f.label[lang], f.amount)}</div>)}
        {row(b.total, q.total, true)}
      </dl>
    </div>
  )
}

function CapacityNote({ room, stay }: { room: Room; stay: Stay }) {
  const { lang } = useI18n()
  const b = bookingText[lang]
  const { update } = useBooking()
  if (stay.fits) return null
  const rooms = count(stay.need, b.r1, b.rn, lang)
  return <div role="alert" className="rounded-xl bg-[#9a2f16]/8 p-3.5"><p className={bad}>{b.capErr} {num(room.capacity!, lang)} {b.perRoom}. {b.capNeed} {rooms}.</p>
    {stay.need <= 10 && <button type="button" onClick={() => update({ rooms: stay.need })} className="mt-1 min-h-11 text-[14px] font-bold underline decoration-2 underline-offset-4">{b.capFix} {rooms}</button>}</div>
}

function Panel({ room, stay, onRequest, title }: { room: Room; stay: Stay; onRequest: () => void; title: boolean }) {
  const { lang } = useI18n()
  const b = bookingText[lang]
  const { search: s, setMeal } = useBooking()
  const fields = useRef<FieldsHandle>(null)
  const d = describe(s, lang), low = fromRate(stay.rates)
  const ages = policy.askChildAges
  return (
    <div className="grid gap-4">
      <div>{title && <h2 className="!font-sans text-[15px] !font-bold !tracking-normal">{b.panel}</h2>}
        <p className="mt-0.5 font-serif text-[30px] leading-tight font-bold rtl:font-sans rtl:text-[24px]">{low != null ? <>{b.from} {egp(low, lang)}</> : b.onRequest}</p>
        {low != null && <p className="text-[14px]">{b.perNight}{stay.rates.includedAdults === 2 && ` ${b.forAdults}`}{stay.rates.extraAdult != null && <span className="block">+ {egp(stay.rates.extraAdult, lang)} {b.extraNote}</span>}</p>}</div>
      <SearchFields ref={fields} variant="panel" />
      <CapacityNote room={room} stay={stay} />
      {stay.codes.length > 0 && (
        <fieldset><legend className="text-[14px] font-bold">{b.meal}</legend>
          <div className="mt-2 grid gap-2">{stay.codes.map((c) => (
            <label key={c} className="flex cursor-pointer items-start gap-3 rounded-xl border border-ocean/18 px-3 py-2.5 has-checked:border-sea has-checked:bg-sea/6">
              <input type="radio" name={`meal-${title}`} checked={stay.meal === c} onChange={() => setMeal(room.slug, c)} className="mt-1 size-4 accent-sea" />
              <span><span className="block text-[15px] font-bold">{mealNames[c].name[lang]}</span><span className="block text-[13px]">{mealPrice(stay.rates.meals?.[c], c, lang)}</span></span></label>))}</div></fieldset>)}
      {d.nights > 0 ? <p className="text-[15px]"><strong>{d.nightsText}</strong> • {d.party} • {d.rooms}<span className={`mt-1 block text-[14px] font-semibold ${stay.soldOut ? 'text-[#9a2f16]' : 'text-palm'}`}>{stay.availability}</span></p> : <p className="text-[14px]">{b.noDates}</p>}
      <Price stay={stay} quiet={low == null} />
      <button type="button" disabled={stay.soldOut} onClick={() => { if (fields.current!.check() && stay.fits && !validateSearch(s, today(), ages)) onRequest() }} className="btn-sea !min-h-14 w-full disabled:opacity-45"><CalendarCheck size={20} aria-hidden />{b.request}</button>
      <p className="text-center text-[13px]">{b.sendNote}</p>
    </div>
  )
}

/** After sending: the WhatsApp step first, then the phone. */
export function SentSteps({ wa, text }: { wa: string | null; text: string }) {
  const { t, lang } = useI18n()
  const b = bookingText[lang]
  return wa ? (
    <><p className="mt-3 text-[16px] leading-relaxed">{b.waStep}</p>
      <a href={wa} target="_blank" rel="noopener" className="btn-sea mt-5"><MessageCircle size={19} aria-hidden />{b.waOpen}</a>
      <p className="mt-4 text-[15px]">{b.waOr} <Call /></p></>
  ) : (
    <><p className="mt-3 text-[16px] leading-relaxed">{text} <Call /></p>
      <a href={`tel:${site.phone.tel}`} className="btn-sea mt-6"><Phone size={18} aria-hidden />{t.call}</a></>)
}
export function SendFailed({ wa }: { wa: string | null }) {
  const { t, lang } = useI18n()
  const b = bookingText[lang]
  return <p role="alert" className={bad}>{wa ? <>{b.waFail} <a href={wa} target="_blank" rel="noopener" className="underline underline-offset-4">{b.waOpen}</a></> : <>{t.sendFail} <Call /></>}</p>
}

export const Call = () => <a href={`tel:${site.phone.tel}`} dir="ltr" className="font-bold whitespace-nowrap underline decoration-amber decoration-2 underline-offset-4">{site.phone.display}</a>

function RequestForm({ room, stay, close }: { room: Room; stay: Stay; close: () => void }) {
  const { t, lang } = useI18n()
  const b = bookingText[lang]
  const { search: s, contact: c, setContact } = useBooking()
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'fail'>('idle')
  const [err, setErr] = useState<{ name?: boolean; phone?: boolean; email?: boolean }>({})
  const done = useRef<HTMLHeadingElement>(null)
  const box = useRef<HTMLFormElement>(null)
  const [wa, setWa] = useState<string | null>(null)
  const d = describe(s, lang)
  useEffect(() => { if (state === 'sent') done.current?.focus() }, [state])

  async function submit(e: React.SyntheticEvent) {
    e.preventDefault()
    if (state === 'busy') return
    const form = box.current!
    const name = c.name.trim(), email = c.email.trim(), phone = c.phone.trim().replace(/[٠-٩]/g, (x) => String(x.charCodeAt(0) - 0x660))
    const v = { name: name.length < 2, phone: !/^[+0-9][0-9 ()-]{6,24}$/.test(phone), email: email ? !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) : policy.emailRequired }
    setErr(v)
    const first = (['name', 'phone', 'email'] as const).find((k) => v[k])
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus()
    if (site.whatsapp) {
      const url = waLink(site.whatsapp, waMessage(b.waStay, [
        [b.stay, `${room.name[lang]}, ${room.subtitle[lang]}`], [b.checkIn, fmtDate(s.checkIn, lang)], [b.checkOut, fmtDate(s.checkOut, lang)], [b.nights, num(d.nights, lang)],
        [b.adults, num(s.adults, lang)], [b.children, s.children ? num(s.children, lang) : null], [b.rooms, num(s.rooms, lang)], [b.meal, stay.meal && mealNames[stay.meal].name[lang]],
        stay.quote ? [b.total, egp(stay.quote.total, lang)] : [b.price, b.onRequest], [b.name, name], [b.phone, phone], [b.email, email], [b.note, c.note.trim()],
      ], b.waEnd))
      setWa(url)
      window.open(url, '_blank', 'noopener') // inside the tap itself, or phones block it
    }
    setState('busy')
    try {
      await sendBookingRequest({
        room_slug: room.slug, check_in: s.checkIn, check_out: s.checkOut, rooms: s.rooms, guests: guestsOf(s), adults: s.adults, children: s.children,
        child_ages: policy.askChildAges && s.children ? s.childAges : null, meal_plan: stay.meal, quoted_total: stay.quote?.total ?? null,
        guest_name: name, phone, email: email || null, note: c.note.trim() || null, language: lang,
      })
      setContact({ note: '' }); setState('sent')
    } catch { setState('fail') }
  }
  const rows: [string, string][] = [[b.stay, `${room.name[lang]}, ${room.subtitle[lang]}`], [b.dates, d.dates], [b.nights, num(d.nights, lang)], [b.party, d.party], [b.rooms, num(s.rooms, lang)],
    ...(stay.meal ? [[b.meal, `${mealNames[stay.meal].name[lang]}${mealPrice(stay.rates.meals?.[stay.meal], stay.meal, lang) ? ` (${stay.rates.meals?.[stay.meal]?.included ? b.included : b.extra})` : ''}`] as [string, string]] : [])]
  const summary = (
    <section aria-labelledby="sum-h" className="rounded-[18px] bg-ivory p-5"><h3 id="sum-h" className="!font-sans text-[17px] !font-bold !tracking-normal">{b.summary}</h3>
      <dl className="my-4 grid gap-2.5 text-[15px]">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-5"><dt>{k}</dt><dd className="text-end font-bold">{v}</dd></div>)}</dl>
      <Price stay={stay} />
      {state !== 'sent' && <button type="button" onClick={close} className="mt-3 min-h-11 text-[14px] font-bold underline decoration-amber decoration-2 underline-offset-4">{b.edit}</button>}</section>)

  if (state === 'sent') return (
    <div className="grid gap-6 md:grid-cols-2">
      <div><span className="grid size-14 place-items-center rounded-full bg-palm text-white"><Check aria-hidden /></span>
        <h2 ref={done} tabIndex={-1} id="req-h" className="mt-4 text-[40px] leading-none outline-none">{b.sent}</h2>
        <SentSteps wa={wa} text={b.sentText} />
        <button type="button" onClick={close} className="btn mt-4 border border-sea">{b.done}</button></div>
      {summary}</div>)

  const field = (k: 'name' | 'phone' | 'email', label: string, msg: string, props: object, opt = false) => (
    <label className="block text-[15px] font-bold">{label}{opt && <span className="font-normal"> ({b.optional})</span>}
      <input name={k} value={c[k]} onKeyDown={(e) => { if (e.key === 'Enter') submit(e) }} onChange={(e) => { setContact({ [k]: e.target.value }); setErr({ ...err, [k]: false }) }} aria-invalid={!!err[k]} aria-describedby={`e-${k}`} className="field mt-1.5 font-normal aria-invalid:border-[#9a2f16]" {...props} />
      <span id={`e-${k}`} role="alert" className={err[k] ? `mt-1 block ${bad}` : 'sr-only'}>{err[k] && msg}</span></label>)
  return (
    <form ref={box} onSubmit={submit} noValidate className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:gap-8">
      <div className="grid content-start gap-4"><h2 id="req-h" className="pe-12 text-[36px] max-md:text-[29px] leading-none">{b.formTitle}</h2>
        {field('name', b.name, t.errName, { autoComplete: 'name', maxLength: 120, required: true })}
        {field('phone', b.phone, t.errPhone, { type: 'tel', dir: 'ltr', autoComplete: 'tel', maxLength: 25, required: true })}
        {field('email', b.email, b.errEmail, { type: 'email', dir: 'ltr', autoComplete: 'email', maxLength: 200, required: policy.emailRequired }, !policy.emailRequired)}
        <label className="block text-[15px] font-bold">{b.note}<span className="font-normal"> ({b.optional})</span><textarea rows={3} maxLength={1000} value={c.note} placeholder={b.noteHint} onChange={(e) => setContact({ note: e.target.value })} className="field mt-1.5 font-normal placeholder:text-ocean/65" /></label></div>
      <div className="grid content-start gap-4">{summary}
        {state === 'fail' && <SendFailed wa={wa} />}
        <button type="button" onClick={submit} disabled={state === 'busy'} className="btn-sea !min-h-14 disabled:opacity-60">{site.whatsapp && <MessageCircle size={20} aria-hidden />}{state === 'busy' ? t.sending : site.whatsapp ? b.waSend : b.send}</button>
        <p className="text-[13px] leading-relaxed">{site.whatsapp && `${b.waNote} `}{b.sendNote} {t.privacyNote}</p></div>
    </form>
  )
}

/** Sticky sidebar on wide screens; a bottom bar that opens the same panel on small ones. */
export function RoomBooking({ room }: { room: Room }) {
  const { lang } = useI18n()
  const b = bookingText[lang]
  const { search: s } = useBooking()
  const stay = useStay(room, useAvailability(s))
  const sheet = useRef<HTMLDialogElement>(null)
  const form = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(0) // a new key gives each request a fresh form
  const request = () => { sheet.current?.close(); setOpen((n) => n + 1); form.current?.showModal(); requestAnimationFrame(() => form.current?.scrollTo(0, 0)) }
  const d = describe(s, lang), low = fromRate(stay.rates)
  const x = (ref: typeof sheet) => <button type="button" onClick={() => ref.current?.close()} aria-label={b.close} className="absolute end-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-ivory hover:bg-sand/50"><X size={20} /></button>
  const outside = (ref: typeof sheet) => (e: React.MouseEvent) => { if (e.target === ref.current) ref.current?.close() }
  return (
    <>
      <aside aria-label={b.panel} className="hidden lg:block"><div className="sticky top-[96px] max-h-[calc(100dvh-112px)] overflow-y-auto rounded-[22px] bg-paper p-6 shadow-[0_14px_34px_-14px_rgb(11_41_46/.35)]"><Panel room={room} stay={stay} onRequest={request} title /></div></aside>
      <div className="room-bar fixed inset-x-0 bottom-0 z-30 border-t border-ocean/12 bg-paper/97 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(11_41_46/.35)] lg:hidden">
        <div className="wrap flex items-center justify-between gap-4 py-3"><p className="min-w-0 text-[13px] leading-snug"><strong className="block text-[16px]">{stay.quote ? egp(stay.quote.total, lang) : low != null ? `${b.from} ${egp(low, lang)}` : b.onRequest}</strong><span className="block truncate">{d.nights ? `${d.nightsText} • ${d.party}` : d.party}</span></p>
          <button type="button" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()} className="btn-sea shrink-0 max-[379px]:px-4"><CalendarCheck size={18} aria-hidden className="max-[379px]:hidden" />{b.request}</button></div></div>
      <dialog ref={sheet} aria-label={b.panel} onClick={outside(sheet)} className="fixed inset-x-0 top-auto bottom-0 max-h-[92dvh] w-full overflow-y-auto rounded-t-[24px] bg-paper p-5 pb-[calc(2rem+env(safe-area-inset-bottom))] text-ocean backdrop:bg-ocean/60 md:mx-auto md:max-w-[560px] lg:hidden">{x(sheet)}<Panel room={room} stay={stay} onRequest={request} title={false} /></dialog>
      <dialog ref={form} aria-labelledby="req-h" onClick={outside(form)} className="fixed inset-0 m-auto h-fit max-h-[94dvh] w-full max-w-[940px] overflow-y-auto bg-paper p-5 text-ocean backdrop:bg-ocean/60 max-md:mb-0 max-md:rounded-t-[24px] max-md:pb-[calc(2rem+env(safe-area-inset-bottom))] md:rounded-[24px] md:p-9">{x(form)}{open > 0 && <RequestForm key={open} room={room} stay={stay} close={() => form.current?.close()} />}</dialog>
    </>
  )
}
