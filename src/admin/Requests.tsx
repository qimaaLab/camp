import { useState } from 'react'
import { BedDouble, Check, ChevronRight, Compass, Mail, MessageCircle, Phone, X } from 'lucide-react'
import { mealNames, policy } from '../content/pricing'
import { allTrips } from '../content/trips'
import { bookingText } from '../content/bookingText'
import { nightsBetween } from '../lib/dates'
import { count, egp, fmtDate, num } from '../lib/format'
import { quote } from '../lib/quote'
import { freeUnits, reqCode, type Req } from './data'
import { Badge, Btn, card, Demo, Field, H2, input, Modal, roomSlugs, Tabs, Title, useNames, useStore, useT, useWide } from './ui'

const useParty = () => { const { lang } = useT(); const b = bookingText[lang]; return (r: { adults: number; children: number }) => [count(r.adults, b.a1, b.an, lang), r.children > 0 && count(r.children, b.c1, b.cn, lang)].filter(Boolean).join(lang === 'ar' ? '، ' : ', ') }
export function useWhen() {
  const { lang } = useT(); const b = bookingText[lang]
  return (from: string, to: string) => (from === to ? fmtDate(from, lang) : `${fmtDate(from, lang, false)} – ${fmtDate(to, lang)} (${count(nightsBetween(from, to), b.n1, b.nn, lang)})`)
}
/** Local Egyptian numbers get the country code WhatsApp needs. */
export const waNumber = (p: string) => { const d = p.replace(/\D/g, ''); return p.trim().startsWith('+') ? d : d.startsWith('00') ? d.slice(2) : d.startsWith('0') ? '20' + d.slice(1) : d }

export function Requests() {
  const { data, nav, go } = useStore()
  const { x, lang } = useT()
  const names = useNames(), party = useParty(), when = useWhen(), wide = useWide()
  const [tab, setTab] = useState(nav.tab ?? 'new')
  const [slug, setSlug] = useState('')
  const [open, setOpen] = useState<string | null>(nav.open ?? null)
  const of = (s: string) => data.requests.filter((r) => s === 'all' || r.status === s)
  const list = of(tab).filter((r) => !slug || r.slug === slug)
  const cur = data.requests.find((r) => r.id === open)
  const pick = (kind: 'stay' | 'trip', label: string, all: string, opts: string[]) => <Field label={label}><select value={opts.includes(slug) ? slug : ''} onChange={(e) => setSlug(e.target.value)} className={input} data-k={kind}><option value="">{all}</option>{opts.map((s) => <option key={s} value={s}>{names.name(s)}</option>)}</select></Field>
  return (
    <div className={cur && wide ? 'grid grid-cols-[minmax(0,1fr)_430px] items-start gap-5' : ''}>
      <div className="min-w-0">
        <Title sub={x.reqSub}>{x.reqTitle}</Title>
        <Tabs value={tab} set={setTab} items={(['new', 'confirmed', 'declined', 'all'] as const).map((s) => [s, `${s === 'all' ? x.all : x.st[s]} (${num(of(s).length, lang)})`])} />
        <div className="mb-4 grid grid-cols-2 items-end gap-3 md:grid-cols-[1fr_1fr_auto]">{pick('stay', x.roomF, x.allRooms, roomSlugs)}{pick('trip', x.tripF, x.allTrips, allTrips.map((t) => t.slug))}<Btn disabled={!slug} onClick={() => setSlug('')} className="max-md:col-span-2">{x.clear}</Btn></div>
        {!list.length ? <p className={`${card} p-8 text-center text-[16px]`}>{x.empty}</p> : (
          <ul className={`${card} divide-y divide-ocean/10 overflow-hidden`}>
            <li aria-hidden className="hidden grid-cols-[92px_1.1fr_1.5fr_88px_1fr_104px_20px] gap-3 px-4 py-3 text-[14px] font-bold md:grid">{[x.id, x.guest, x.dates, x.type, x.guests, x.status, ''].map((h, i) => <span key={i}>{h}</span>)}</li>
            {list.map((r) => { const I = r.kind === 'stay' ? BedDouble : Compass; return (
              <li key={r.id}><button type="button" aria-pressed={open === r.id} onClick={() => setOpen(r.id)} className="grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-3 text-start text-[15px] hover:bg-ivory aria-pressed:bg-sun/35 md:grid-cols-[92px_1.1fr_1.5fr_88px_1fr_104px_20px]">
                <strong className="max-md:order-3 max-md:col-span-2 max-md:text-[13px]">{reqCode(r)}</strong><span className="font-semibold">{r.name}</span><span className="max-md:order-2 max-md:col-span-2">{when(r.from, r.to)}</span>
                <span className="flex items-center gap-2 max-md:hidden"><I size={17} aria-hidden />{x[r.kind]}</span><span className="max-md:hidden">{party(r)}</span><span><Badge status={r.status} /></span><ChevronRight size={18} aria-hidden className="flip max-md:hidden" /></button></li>) })}
          </ul>)}
      </div>
      {cur && (wide ? <aside className={`${card} sticky top-[84px] max-h-[calc(100dvh-100px)] overflow-y-auto p-5`}><div className="mb-3 flex items-center justify-between"><span className="flex items-center gap-3"><H2>{x.reqOne}</H2><Demo /></span><button type="button" aria-label={x.cancel} onClick={() => setOpen(null)} className="grid size-11 place-items-center rounded-full hover:bg-ivory"><X size={20} /></button></div><Detail key={cur.id + cur.status} r={cur} /></aside>
        : <Modal title={x.reqOne} close={() => { setOpen(null); if (nav.open) go({ page: 'requests', tab }) }}><Detail key={cur.id + cur.status} r={cur} /></Modal>)}
    </div>)
}

function Detail({ r }: { r: Req }) {
  const { data, act, api, go, staff } = useStore()
  const { x, lang } = useT()
  const names = useNames(), party = useParty(), when = useWhen()
  const stay = r.kind === 'stay', pending = r.status === 'new'
  const free = stay ? freeUnits(data, r.from, r.to) : []
  const [units, setUnits] = useState<string[]>(() => { const own = free.filter((u) => u.room_slug === r.slug); return Array.from({ length: r.rooms }, (_, i) => own[i]?.id ?? '') })
  const [total, setTotal] = useState(r.quoted == null ? '' : String(r.quoted))
  const [ask, setAsk] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)
  const run = async (f: () => Promise<void>) => { setBusy(true); if (!(await act(f))) setBusy(false) }
  // The price lines show only when they still add up to what the guest saw.
  const q = stay ? quote(names.rates[r.slug], { checkIn: r.from, checkOut: r.to, adults: r.adults, children: r.children, childAges: [], rooms: r.rooms }, r.meal, policy.fees) : null
  const lines = q && q.total === r.quoted ? ([[x.roomLine, q.roomTotal], [x.extraLine, q.extraTotal], [x.mealLine, q.mealTotal], ...q.fees.map((f) => [f.label[lang], f.amount])] as [string, number][]).filter(([, v]) => v > 0) : []
  const rows = [[stay ? x.stayDates : x.tripDate, when(r.from, r.to)], [stay ? x.room : x.trip, names.name(r.slug)], ...(r.time ? [[x.time, r.time]] : []), [x.guests, party(r)], ...(stay ? [[x.rooms, num(r.rooms, lang)]] : []), ...(r.meal ? [[x.meal, mealNames[r.meal].name[lang]]] : []), ...(r.tripType ? [[x.tripType, x[r.tripType]]] : []),
    [x.received, new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Cairo' }).format(new Date(r.created))]]
  const amount = total.trim() === '' ? null : Number(total), badTotal = amount != null && !(amount >= 0)
  const ready = units.every(Boolean) && new Set(units).size === units.length && !badTotal
  const link = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-ocean/25 px-3 text-[14px] font-bold hover:bg-white'
  const mine = data.reservations.filter((v) => v.request_id === r.id)
  return (
    <div className="grid gap-4 text-[15px]">
      <div className="flex items-center justify-between"><strong className="text-[20px]">{reqCode(r)}</strong><Badge status={r.status} /></div>
      <div className="rounded-[12px] bg-ivory p-4"><p className="text-[19px] font-bold">{r.name}</p><p dir="ltr" className="rtl:text-end">{r.phone}</p>{r.email && <p dir="ltr" className="break-all rtl:text-end">{r.email}</p>}
        <div className="mt-3 flex flex-wrap gap-2"><a href={`tel:${r.phone.replace(/[^+\d]/g, '')}`} className={link}><Phone size={16} aria-hidden />{x.call}</a><a href={`https://wa.me/${waNumber(r.phone)}`} target="_blank" rel="noopener" className={link}><MessageCircle size={16} aria-hidden />{x.whatsapp}</a>{r.email && <a href={`mailto:${r.email}?subject=${encodeURIComponent('Sea View Camp ' + reqCode(r))}`} className={link}><Mail size={16} aria-hidden />{x.email}</a>}</div></div>
      <dl className="grid gap-2.5">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-5"><dt>{k}</dt><dd className="text-end font-bold">{v}</dd></div>)}</dl>
      <div className="overflow-hidden rounded-[12px] border border-ocean/14"><p className="bg-ivory px-4 py-2.5 font-bold">{x.quote}</p>{r.quoted == null ? <p className="px-4 py-3">{x.noQuote}</p> : <dl>{lines.map(([k, v]) => <div key={k} className="flex justify-between px-4 py-2"><dt>{k}</dt><dd>{egp(v, lang)}</dd></div>)}<div className="flex justify-between bg-sun/45 px-4 py-2.5 text-[17px] font-bold"><dt>{x.total}</dt><dd>{egp(r.quoted, lang)}</dd></div></dl>}</div>
      {r.note && <div><p className="font-bold">{x.notes}</p><p dir="auto" className="mt-1.5 rounded-[12px] bg-ivory p-4 leading-relaxed whitespace-pre-wrap">{r.note}</p></div>}
      {mine.length > 0 && <p className="font-bold">{mine.map((v) => `RES-${v.number}: ${names.unit(v.unit_id)}`).join(' • ')}</p>}
      {pending && stay && (!data.units.some((u) => u.active) ? <div className="rounded-[12px] bg-sun/35 p-4"><p className="font-semibold">{x.needUnits}</p>{staff.role === 'owner' && <Btn kind="main" className="mt-3" onClick={() => go({ page: 'accommodation', open: r.slug, tab: 'units' })}>{x.addUnits}</Btn>}</div>
        : <fieldset className="grid gap-3"><legend className="mb-2 font-bold">{x.assign}</legend>{units.map((u, i) => (
          <select key={i} aria-label={`${x.roomN} ${num(i + 1, lang)}`} value={u} aria-invalid={err && !u} onChange={(e) => setUnits(units.map((v, k) => (k === i ? e.target.value : v)))} className={input}><option value="">{x.choose}</option>
            {[...free].sort((a, b) => +(b.room_slug === r.slug) - +(a.room_slug === r.slug)).filter((f) => f.id === u || !units.includes(f.id)).map((f) => <option key={f.id} value={f.id}>{f.name}{f.room_slug !== r.slug ? ` (${x.otherType})` : ''}</option>)}</select>))}
          {free.length < r.rooms && <p role="alert" className="font-semibold text-[#b3261e]">{x.noFree}</p>}
          <Field label={x.agreed}><input inputMode="decimal" dir="ltr" value={total} aria-invalid={badTotal} onChange={(e) => setTotal(e.target.value)} className={input} /></Field></fieldset>)}
      {err && !ready && <p role="alert" className="font-semibold text-[#b3261e]">{badTotal ? x.errFields : x.errUnits}</p>}
      {pending && (ask ? <div className="rounded-[12px] border border-[#b3261e]/40 p-4"><p className="font-bold">{x.declineAsk}</p><div className="mt-3 flex gap-2"><Btn kind="bad" disabled={busy} onClick={() => run(() => api.setRequest(r.kind, r.id, 'declined'))}>{x.yesDecline}</Btn><Btn onClick={() => setAsk(false)}>{x.back}</Btn></div></div>
        : <div className="grid grid-cols-[1.6fr_1fr] gap-2"><Btn kind="main" className="!min-h-12" disabled={busy || (stay && !data.units.some((u) => u.active))} onClick={() => { if (stay && !ready) return setErr(true); run(() => (stay ? api.confirmStay(r.id, units, amount) : api.setRequest('trip', r.id, 'confirmed'))) }}><Check size={18} aria-hidden />{stay ? x.confirm : x.confirmTrip}</Btn><Btn kind="bad" className="!min-h-12" disabled={busy} onClick={() => setAsk(true)}><X size={18} aria-hidden />{x.decline}</Btn></div>)}
      {(r.status === 'declined' || (r.status === 'confirmed' && !stay)) && <Btn disabled={busy} onClick={() => run(() => api.setRequest(r.kind, r.id, 'new'))}>{x.reopen}</Btn>}
      <p className="text-[13px]">{x.tellGuest}</p>
    </div>)
}
