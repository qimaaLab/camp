import { useState } from 'react'
import { ChevronRight, MessageCircle, Phone, Plus } from 'lucide-react'
import { mealNames, policy, type MealCode } from '../content/pricing'
import { bookingText } from '../content/bookingText'
import { today } from '../lib/dates'
import { count, egp, num } from '../lib/format'
import { quote } from '../lib/quote'
import { freeUnits, live, resCode, type Reservation, type ReservationInput } from './data'
import { useWhen, waNumber } from './Requests'
import { Badge, Btn, card, DateField, Field, input, Modal, Tabs, Title, useNames, useStore, useT } from './ui'
import type { T } from './text'

export type ResDraft = Partial<ReservationInput> & { number?: number }
export const isArrival = (r: Reservation, d: string) => r.kind === 'guest' && live(r) && r.check_in === d
export const isDeparture = (r: Reservation, d: string) => r.kind === 'guest' && live(r) && r.check_out === d
export const isStaying = (r: Reservation, d: string) => r.kind === 'guest' && live(r) && r.status !== 'checked_out' && r.check_in <= d && r.check_out > d

export function Reservations() {
  const { data, nav, openRes } = useStore()
  const { x, lang } = useT()
  const b = bookingText[lang], names = useNames(), when = useWhen(), now = today()
  const [tab, setTab] = useState(nav.tab ?? 'upcoming')
  const tests: Record<string, (r: Reservation) => boolean> = {
    upcoming: (r) => r.kind === 'guest' && live(r) && r.check_out >= now, inHouse: (r) => isStaying(r, now), arr: (r) => isArrival(r, now), dep: (r) => isDeparture(r, now),
    past: (r) => r.kind === 'guest' && live(r) && r.check_out < now, blocks: (r) => r.kind === 'block' && live(r) && r.check_out >= now, cancelled: (r) => r.kind === 'guest' && !live(r),
  }
  const list = data.reservations.filter(tests[tab]).sort((p, q) => (tab === 'past' ? q.check_out.localeCompare(p.check_out) : p.check_in.localeCompare(q.check_in)))
  return (
    <>
      <Title sub={x.resSub} end={<Btn kind="main" onClick={() => openRes({})}><Plus size={18} aria-hidden />{x.newRes}</Btn>}>{x.resTitle}</Title>
      <Tabs value={tab} set={setTab} items={Object.keys(tests).map((k) => [k, `${x[k as keyof T]} (${num(data.reservations.filter(tests[k]).length, lang)})`])} />
      {!list.length ? <p className={`${card} p-8 text-center text-[16px]`}>{x.resEmpty}</p> : (
        <ul className={`${card} divide-y divide-ocean/10 overflow-hidden`}>{list.map((r) => (
          <li key={r.id}><button type="button" onClick={() => openRes(r)} className="grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-3.5 text-start text-[15px] hover:bg-ivory md:grid-cols-[86px_1.2fr_1.2fr_1.7fr_90px_110px_110px_20px]">
            <strong className="max-md:order-3 max-md:text-[13px]">{resCode(r)}</strong><span className="font-semibold">{r.kind === 'block' ? r.note || x.st.block : r.guest_name}</span><span className="max-md:order-3">{names.unit(r.unit_id)}</span><span className="max-md:order-2 max-md:col-span-2">{when(r.check_in, r.check_out)}</span>
            <span className="max-md:hidden">{r.kind === 'guest' && count(r.adults, b.a1, b.an, lang)}</span><span className="max-md:hidden">{r.total != null && egp(r.total, lang)}</span><span className="max-md:order-1"><Badge status={r.kind === 'block' ? 'block' : r.status} /></span><ChevronRight size={18} aria-hidden className="flip max-md:hidden" /></button></li>))}</ul>)}
    </>)
}

export function ReservationForm({ draft, close }: { draft: ResDraft; close: () => void }) {
  const { data, act, api, go, staff } = useStore()
  const { x, lang } = useT()
  const names = useNames()
  const [r, set] = useState<ReservationInput>({ kind: 'guest', status: 'confirmed', unit_id: '', check_in: '', check_out: '', guest_name: '', phone: '', email: null, adults: 2, children: 0, meal_plan: null, total: null, note: null, ...draft })
  const [total, setTotal] = useState(draft.total == null ? '' : String(draft.total))
  const [err, setErr] = useState<keyof T | null>(null)
  const [busy, setBusy] = useState(false)
  const up = (p: Partial<ReservationInput>) => { setErr(null); set({ ...r, ...p }) }
  const block = r.kind === 'block', dated = r.check_in && r.check_out > r.check_in
  const free = dated ? freeUnits(data, r.check_in, r.check_out, r.id) : data.units.filter((u) => u.active)
  const unit = data.units.find((u) => u.id === r.unit_id)
  const q = !block && unit && dated ? quote(names.rates[unit.room_slug], { checkIn: r.check_in, checkOut: r.check_out, adults: r.adults, children: 0, childAges: [], rooms: 1 }, null, policy.fees) : null
  async function save(p: Partial<ReservationInput> = {}) {
    const n = { ...r, ...p }, t = total.trim() === '' ? null : Number(total)
    if (!n.check_in || !n.check_out || !n.unit_id || (!block && n.guest_name.trim().length < 2) || (t != null && !(t >= 0))) return setErr('errFields')
    if (n.check_out <= n.check_in) return setErr('errDates')
    const alive = n.status !== 'cancelled' && n.status !== 'no_show'
    if (alive && !freeUnits(data, n.check_in, n.check_out, n.id).some((u) => u.id === n.unit_id) && data.units.find((u) => u.id === n.unit_id)?.active) return setErr('errClash')
    setBusy(true)
    const row: ReservationInput = { id: n.id, kind: n.kind, status: n.status, unit_id: n.unit_id, check_in: n.check_in, check_out: n.check_out, guest_name: block ? '' : n.guest_name.trim(), phone: block ? '' : n.phone.trim(), email: block ? null : n.email?.trim() || null, adults: block ? 0 : n.adults, children: block ? 0 : n.children, meal_plan: block ? null : n.meal_plan, total: block ? null : t, note: n.note?.trim() || null }
    let failed: unknown
    if (await act(() => api.saveReservation(row).catch((e) => { failed = e; throw e }))) close()
    else { setBusy(false); setErr((failed as { key?: keyof T })?.key ?? 'errSave') }
  }
  const nums = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)
  const link = 'inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-ocean/25 px-3 text-[14px] font-bold hover:bg-white'
  if (!data.units.some((u) => u.active)) return <Modal title={x.newRes} close={close}><p className="text-[16px]">{x.needUnits}</p>{staff.role === 'owner' && <Btn kind="main" className="mt-4" onClick={() => { close(); go({ page: 'accommodation' }) }}>{x.addUnits}</Btn>}</Modal>
  return (
    <Modal wide title={r.id ? `${block ? x.blockDates : x.resOne} RES-${draft.number}` : x.newRes} close={close}>
      <div className="grid gap-4">
        {!r.id && <Tabs value={r.kind} set={(k) => up({ kind: k as 'guest' | 'block' })} items={[['guest', x.guestStay], ['block', x.blockDates]]} />}
        <div className="grid gap-4 md:grid-cols-3"><DateField label={x.checkIn} value={r.check_in} set={(d) => up({ check_in: d })} /><DateField label={x.checkOut} value={r.check_out} set={(d) => up({ check_out: d })} />
          <Field label={x.roomUnit}><select value={r.unit_id} onChange={(e) => up({ unit_id: e.target.value })} aria-invalid={!!err && !r.unit_id} className={input}><option value="">{x.choose}</option>{[...(unit && !free.includes(unit) ? [unit] : []), ...free].map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select></Field></div>
        {!block && <>
          <div className="grid gap-4 md:grid-cols-3"><Field label={x.name}><input value={r.guest_name} maxLength={120} aria-invalid={!!err && r.guest_name.trim().length < 2} onChange={(e) => up({ guest_name: e.target.value })} className={input} /></Field><Field label={x.phone}><input type="tel" dir="ltr" maxLength={30} value={r.phone} onChange={(e) => up({ phone: e.target.value })} className={input} /></Field><Field label={x.email}><input type="email" dir="ltr" maxLength={200} value={r.email ?? ''} onChange={(e) => up({ email: e.target.value })} className={input} /></Field></div>
          {r.id && r.phone && <div className="flex gap-2"><a className={link} href={`tel:${r.phone.replace(/[^+\d]/g, '')}`}><Phone size={16} aria-hidden />{x.call}</a><a className={link} href={`https://wa.me/${waNumber(r.phone)}`} target="_blank" rel="noopener"><MessageCircle size={16} aria-hidden />{x.whatsapp}</a></div>}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4"><Field label={x.adults}><select value={r.adults} onChange={(e) => up({ adults: +e.target.value })} className={input}>{nums(1, Math.max(4, r.adults)).map((n) => <option key={n} value={n}>{num(n, lang)}</option>)}</select></Field><Field label={x.children}><select value={r.children} onChange={(e) => up({ children: +e.target.value })} className={input}>{nums(0, 6).map((n) => <option key={n} value={n}>{n ? num(n, lang) : x.none}</option>)}</select></Field>
            <Field label={x.meal}><select value={r.meal_plan ?? ''} onChange={(e) => up({ meal_plan: (e.target.value || null) as MealCode | null })} className={input}><option value="">{x.none}</option>{(Object.keys(mealNames) as MealCode[]).map((m) => <option key={m} value={m}>{mealNames[m].name[lang]}</option>)}</select></Field>
            <Field label={x.agreed}><input inputMode="decimal" dir="ltr" value={total} onChange={(e) => { setErr(null); setTotal(e.target.value) }} className={input} /></Field></div>
          {q && String(q.total) !== total && <p className="flex flex-wrap items-center gap-3 text-[14px]">{x.suggested}: <strong>{egp(q.total, lang)}</strong><button type="button" onClick={() => setTotal(String(q.total))} className="min-h-11 font-bold underline decoration-amber decoration-2 underline-offset-4">{x.use}</button></p>}
          {r.id && <Field label={x.status}><select value={r.status} onChange={(e) => up({ status: e.target.value as Reservation['status'] })} className={input}>{(['confirmed', 'checked_in', 'checked_out', 'no_show', 'cancelled'] as const).map((s) => <option key={s} value={s}>{x.st[s]}</option>)}</select></Field>}</>}
        <Field label={block ? x.reason : x.note}><textarea rows={2} maxLength={1000} placeholder={block ? x.reasonHint : ''} value={r.note ?? ''} onChange={(e) => up({ note: e.target.value })} className={`${input} py-2.5 placeholder:text-ocean/65`} /></Field>
        {err && <p role="alert" className="text-[15px] font-semibold text-[#b3261e]">{x[err] as string}</p>}
        <div className="flex flex-wrap gap-2"><Btn kind="main" disabled={busy} onClick={() => save()} className="min-w-[140px]">{busy ? x.saving : x.save}</Btn>{block && r.id && <Btn kind="bad" disabled={busy} onClick={() => save({ status: 'cancelled' })}>{x.unblock}</Btn>}<Btn onClick={close}>{x.cancel}</Btn></div>
      </div>
    </Modal>)
}
