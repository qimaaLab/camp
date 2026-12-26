import { useState } from 'react'
import { Ban, BedDouble, Check, ChevronLeft, ChevronRight, ClipboardCheck, Clock, Compass, LogOut, Luggage, Mail, Plus } from 'lucide-react'
import { addDays, today } from '../lib/dates'
import { fmtDate, num } from '../lib/format'
import { live, overlaps } from './data'
import { useWhen } from './Requests'
import { isArrival, isDeparture, isStaying } from './Reservations'
import { Btn, card, H2, Title, useNames, useStore, useT, useWide } from './ui'

/** Rows are physical rooms. A stay runs from the middle of its first day to the middle of its last, so same-day changes are visible. */
function Grid({ days, tools }: { days: number; tools?: boolean }) {
  const { data, openRes, go } = useStore()
  const { x, lang } = useT()
  const names = useNames(), now = today()
  const [start, setStart] = useState(() => addDays(now, -1))
  const end = addDays(start, days), list = Array.from({ length: days }, (_, i) => addDays(start, i))
  const loc = lang === 'ar' ? 'ar-EG' : 'en-GB', wd = (d: string) => new Intl.DateTimeFormat(loc, { weekday: 'short', timeZone: 'UTC' }).format(new Date(d))
  const span = (a: string, b: string) => { const p = (d: string) => Math.max(0, Math.min(days, (Date.parse(d) - Date.parse(start)) / 864e5 + 0.5)); return { insetInlineStart: `calc(${(p(a) / days) * 100}% + 2px)`, width: `calc(${((p(b) - p(a)) / days) * 100}% - 4px)` } }
  const units = data.units.filter((u) => u.active), wait = data.requests.filter((r) => r.kind === 'stay' && r.status === 'new' && overlaps({ check_in: r.from, check_out: r.to }, addDays(start, -1), end))
  const cols = { gridTemplateColumns: `repeat(${days}, minmax(0, 1fr))` }
  const bar = 'absolute inset-y-1 flex items-center gap-1.5 overflow-hidden rounded-[7px] px-2 text-start text-[13px] font-bold whitespace-nowrap hover:brightness-95'
  const step = 'grid size-11 place-items-center rounded-[10px] border border-ocean/18 hover:bg-ivory'
  const head = 'sticky start-0 z-10 flex w-[132px] shrink-0 items-center border-e border-ocean/12 bg-paper px-3 text-[14px] font-bold md:w-[158px]'
  return (
    <section className={`${card} min-w-0 overflow-hidden`}>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4"><span className="flex items-center gap-3"><BedDouble size={23} aria-hidden className="text-palm" /><H2>{x.roomCal}</H2></span>
        <div className="flex items-center gap-2"><span className="text-[14px] font-semibold max-md:hidden">{fmtDate(start, lang, false)} – {fmtDate(addDays(end, -1), lang)}</span><Btn onClick={() => setStart(addDays(now, -1))}>{x.todayBtn}</Btn><button type="button" aria-label={x.prev} onClick={() => setStart(addDays(start, -7))} className={step}><ChevronLeft size={19} className="flip" /></button><button type="button" aria-label={x.next} onClick={() => setStart(addDays(start, 7))} className={step}><ChevronRight size={19} className="flip" /></button>{tools && <Btn kind="main" onClick={() => openRes({})}><Plus size={18} aria-hidden />{x.newRes}</Btn>}</div></div>
      {!units.length ? <p className="border-t border-ocean/10 p-8 text-center text-[16px]">{x.needUnits}<br /><Btn kind="main" className="mt-4" onClick={() => go({ page: 'accommodation' })}>{x.addUnits}</Btn></p> : (
        <div className="overflow-x-auto"><div style={{ minWidth: 158 + days * 74 }}>
          <div className="flex border-y border-ocean/12"><span className={head}>{x.roomUnit}</span><div className="grid grow text-center" style={cols}>{list.map((d) => <span key={d} className={`py-2 text-[13px] leading-tight ${d === now ? 'bg-sun/50' : ''}`}><strong className="block">{wd(d)}</strong>{fmtDate(d, lang, false)}</span>)}</div></div>
          {units.map((u) => (
            <div key={u.id} className="flex h-11 border-b border-ocean/8"><span className={head}><span className="truncate">{u.name}</span></span>
              <div className="relative grid grow" style={cols}>{list.map((d) => <button key={d} type="button" tabIndex={-1} aria-label={`${x.newRes}: ${u.name}, ${fmtDate(d, lang)}`} disabled={d < now} onClick={() => openRes({ unit_id: u.id, check_in: d, check_out: addDays(d, 1) })} className={`border-e border-ocean/8 enabled:hover:bg-sand/25 ${d === now ? 'bg-sun/15' : ''}`} />)}
                {data.reservations.filter((r) => r.unit_id === u.id && live(r) && r.check_in < end && r.check_out >= start).map((r) => { const I = r.kind === 'block' ? Ban : Check, label = r.kind === 'block' ? r.note || x.st.block : r.guest_name; return <button key={r.id} type="button" title={label} onClick={() => openRes(r)} style={span(r.check_in, r.check_out)} className={`${bar} ${r.kind === 'block' ? 'bg-[#d5d7d5]' : r.status === 'checked_in' ? 'bg-[#a9d6d0]' : r.status === 'checked_out' ? 'bg-[#e3ead9]' : 'bg-[#b9dda3]'}`}><I size={14} aria-hidden className="shrink-0" /><span className="truncate">{label}</span></button> })}</div></div>))}
          {wait.map((r) => <div key={r.id} className="flex h-11 border-b border-ocean/8"><span className={`${head} !font-normal`}><span className="truncate">{names.name(r.slug)}</span></span><div className="relative grow bg-sun/8"><button type="button" onClick={() => go({ page: 'requests', open: r.id })} title={r.name} style={span(r.from, r.to)} className={`${bar} border border-dashed border-[#a8781f] bg-[#fbe6b3]`}><Clock size={14} aria-hidden className="shrink-0" /><span className="truncate">{r.name}</span></button></div></div>)}
        </div></div>)}
      {units.length > 0 && <ul className="flex flex-wrap gap-x-5 gap-y-2 p-4 text-[13px]">{[['bg-[#b9dda3]', x.confirmedL], ['bg-[#a9d6d0]', x.st.checked_in], ['border border-dashed border-[#a8781f] bg-[#fbe6b3]', x.needsRoom], ['bg-[#d5d7d5]', x.blockedL]].map(([c, l]) => <li key={l} className="flex items-center gap-2"><span aria-hidden className={`h-3.5 w-7 rounded ${c}`} />{l}</li>)}</ul>}
    </section>)
}
export const CalendarPage = () => { const { x } = useT(); return <><Title>{x.calendar}</Title><Grid days={14} tools /></> }

export function Dashboard() {
  const { data, go, openRes } = useStore()
  const { x, lang } = useT()
  const names = useNames(), when = useWhen(), now = today(), phone = !useWide('(min-width: 768px)')
  const wait = data.requests.filter((r) => r.status === 'new'), arr = data.reservations.filter((r) => isArrival(r, now)).length, dep = data.reservations.filter((r) => isDeparture(r, now)).length
  const units = data.units.filter((u) => u.active), full = units.filter((u) => data.reservations.some((r) => r.unit_id === u.id && isStaying(r, now))).length
  const cards = [
    { I: Mail, k: x.pendingReq, v: num(wait.length, lang), go: () => go({ page: 'requests' }) }, { I: Luggage, k: x.arrivals, v: num(arr, lang), go: () => go({ page: 'reservations', tab: 'arr' }) }, { I: LogOut, k: x.departures, v: num(dep, lang), go: () => go({ page: 'reservations', tab: 'dep' }) },
    { I: BedDouble, k: x.occupancy, v: units.length ? `${num(Math.round((full / units.length) * 100), lang)}${lang === 'ar' ? '٪' : '%'}` : '–', sub: units.length ? `${num(full, lang)} / ${num(units.length, lang)} ${x.units}` : x.noUnits, go: () => go({ page: 'calendar' }) }]
  const steps = [{ t: x.p1, n: wait.length, go: cards[0].go }, { t: x.p2, n: arr, go: cards[1].go }, { t: x.p3, n: dep, go: cards[2].go }, { t: x.p4, n: null, go: cards[3].go }]
  return (
    <>
      <Title end={<Btn kind="main" onClick={() => openRes({})}><Plus size={18} aria-hidden />{x.newRes}</Btn>}>{x.dashboard}</Title>
      <ul className="mb-5 grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">{cards.map((c, i) => <li key={c.k}><button type="button" onClick={c.go} className={`${card} flex h-full w-full items-start gap-3 p-4 text-start hover:bg-white md:gap-4 md:p-5 ${i === 3 ? '!bg-[#eef5e6]' : ''}`}><c.I size={28} strokeWidth={1.6} aria-hidden className={`shrink-0 max-md:hidden ${i === 3 ? 'text-palm' : 'text-rust'}`} /><span className="grow"><span className="block text-[14px] md:text-[15px]">{c.k}</span><span className="flex flex-wrap items-baseline gap-x-3"><strong className="text-[30px] leading-tight">{c.v}</strong>{c.sub && <span className="text-[13px]">{c.sub}</span>}</span></span></button></li>)}</ul>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <Grid days={phone ? 5 : 7} />
        <section className={`${card} p-4`}><div className="mb-2 flex items-center justify-between gap-3"><H2>{x.recent}</H2><button type="button" onClick={() => go({ page: 'requests', tab: 'all' })} className="min-h-11 text-[14px] font-bold underline decoration-amber decoration-2 underline-offset-4">{x.viewAll}</button></div>
          {!wait.length ? <p className="py-6 text-center text-[15px]">{x.noPending}</p> : <ul className="divide-y divide-ocean/10">{wait.slice(0, 5).map((r) => { const I = r.kind === 'stay' ? BedDouble : Compass; return <li key={r.id} className="flex items-center gap-3 py-3"><div className="min-w-0 grow"><p className="truncate text-[15px] font-bold">{r.name}</p><p className="text-[14px]">{when(r.from, r.to)}</p><p className="flex items-center gap-1.5 text-[14px]"><I size={15} aria-hidden /><span className="truncate">{names.name(r.slug)}</span></p></div><Btn kind="main" aria-label={`${x.review}: ${r.name}`} onClick={() => go({ page: 'requests', open: r.id })}>{x.review}</Btn></li> })}</ul>}</section>
      </div>
      <section className={`${card} mt-5 p-4 md:p-5`}><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-3"><ClipboardCheck size={23} aria-hidden className="text-rust" /><H2>{x.priorities}</H2></span><span className="text-[14px] font-semibold">{fmtDate(now, lang)}</span></div>
        <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{steps.map((s, i) => <li key={s.t}><button type="button" onClick={s.go} className={`flex h-full w-full items-center gap-3 rounded-[12px] border border-ocean/12 p-4 text-start text-[15px] font-bold hover:bg-white ${s.n ? 'bg-sun/35' : ''}`}><span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun">{num(i + 1, lang)}</span><span className="grow">{s.t}{s.n != null && ` (${num(s.n, lang)})`}</span><ChevronRight size={18} aria-hidden className="flip" /></button></li>)}</ol></section>
    </>)
}
