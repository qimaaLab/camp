import { createContext, useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { CalendarDays, X } from 'lucide-react'
import { Calendar } from '../components/Calendar'
import { allTrips } from '../content/trips'
import { rooms as builtInRooms } from '../content/rooms'
import { fmtDate } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { mergeRooms } from '../lib/rooms'
import type { Api, Data, Staff } from './data'
import { adminText, type T } from './text'

export type PageId = 'dashboard' | 'requests' | 'reservations' | 'calendar' | 'accommodation' | 'rates'
export interface Nav { page: PageId; /** Request or room to open, or a list filter. */ open?: string; tab?: string }
interface Store {
  api: Api; demo: boolean; data: Data; staff: Staff; nav: Nav; go: (n: Nav) => void
  /** Runs a change, reloads, and shows the outcome. true = it worked. */
  act: (f: () => Promise<void>, ok?: keyof T) => Promise<boolean>
  /** Opens the reservation form, new or existing. */
  openRes: (r: Partial<import('./data').ReservationInput> & { number?: number }) => void
}
export const StoreCtx = createContext<Store>(null!)
export const useStore = () => useContext(StoreCtx)
export function useT() { const { lang } = useI18n(); return { x: adminText[lang], lang } }

/** Names of rooms and trips, with published admin changes applied. */
export function useNames() {
  const { data } = useStore()
  const { lang } = useT()
  const merged = mergeRooms(data.types.map((t) => ({ ...t, active: true })))
  return { ...merged, name: (slug: string) => (merged.rooms.find((r) => r.slug === slug) ?? allTrips.find((r) => r.slug === slug))?.name[lang] ?? slug, unit: (id: string) => data.units.find((u) => u.id === id)?.name ?? '' }
}
export const roomSlugs = builtInRooms.map((r) => r.slug)

const kinds = { main: 'bg-sea text-white hover:bg-[#1a4a52]', gold: 'bg-sun text-ocean hover:bg-[#f4d29f]', line: 'border border-ocean/25 bg-paper hover:bg-white', bad: 'border border-[#b3261e]/60 bg-paper text-[#b3261e] hover:bg-[#b3261e]/6' }
export function Btn({ kind = 'line', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: keyof typeof kinds }) {
  return <button type="button" {...p} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-4 text-[15px] font-bold transition-colors disabled:cursor-default disabled:opacity-45 ${kinds[kind]} ${className}`} />
}
const tones: Record<string, string> = { new: 'bg-[#f8dfab] text-[#5b3a05]', confirmed: 'bg-[#cfe6bd] text-[#1f4a16]', checked_in: 'bg-[#bfe0dc] text-[#0d4640]', declined: 'bg-[#fbd3d0] text-[#8c1d18]', block: 'bg-ocean/14 text-ocean' }
export const Badge = ({ status }: { status: string }) => { const { x } = useT(); return <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-bold whitespace-nowrap ${tones[status] ?? 'bg-ocean/10 text-ocean'}`}>{x.st[status as keyof T['st']]}</span> }
export const Demo = () => { const { demo } = useStore(); const { x } = useT(); return demo ? <span className="rounded-[8px] bg-sun/80 px-3 py-1 text-[13px] font-bold whitespace-nowrap">{x.demo}</span> : null }
export const card = 'rounded-[14px] border border-ocean/12 bg-paper'
export const Title = ({ children, sub, end }: { children: string; sub?: string; end?: ReactNode }) => (
  <div className="mb-5 flex flex-wrap items-start justify-between gap-3"><div><div className="flex flex-wrap items-center gap-3"><h1 className="!font-sans text-[27px] leading-tight !font-extrabold !tracking-normal md:text-[32px]">{children}</h1><Demo /></div>{sub && <p className="mt-1 max-w-[70ch] text-[15px]">{sub}</p>}</div>{end}</div>)
export const H2 = ({ children }: { children: ReactNode }) => <h2 className="!font-sans text-[19px] !font-bold !tracking-normal">{children}</h2>
export const input = 'min-h-11 w-full rounded-[10px] border border-ocean/28 bg-white px-3 text-[15px] aria-invalid:border-[#b3261e]'
export const Field = ({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) => <label className="block text-[14px] font-bold">{label}<span className="mt-1.5 block font-normal">{children}</span>{hint && <span className="mt-1 block text-[13px] font-normal">{hint}</span>}</label>
export const Tabs = ({ items, value, set }: { items: [string, string][]; value: string; set: (v: string) => void }) => (
  <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">{items.map(([k, l]) => <button key={k} type="button" aria-pressed={k === value} onClick={() => set(k)} className="min-h-11 shrink-0 rounded-[10px] border border-ocean/18 bg-paper px-4 text-[15px] font-bold hover:bg-white aria-pressed:border-[#8f5427] aria-pressed:bg-[#8f5427] aria-pressed:text-white">{l}</button>)}</div>)
export const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
  <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className="flex min-h-11 items-center gap-3 text-start text-[15px]"><span aria-hidden className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${on ? 'justify-end bg-sea' : 'justify-start bg-ocean/35'}`}><span className="size-5 rounded-full bg-white" /></span>{label}</button>)

export function DateField({ label, value, set }: { label: string; value: string; set: (d: string) => void }) {
  const { x, lang } = useT()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <div className="text-[14px] font-bold">{label}
      <button ref={ref} type="button" aria-haspopup="dialog" aria-label={`${label}: ${value ? fmtDate(value, lang) : x.pick}`} onClick={() => setOpen(true)} className={`${input} mt-1.5 flex items-center gap-2.5 text-start font-normal`}><CalendarDays size={18} aria-hidden />{value ? fmtDate(value, lang) : x.pick}</button>
      {open && <Calendar phase="checkIn" anchor={ref.current} setPhase={(p) => { if (!p) { setOpen(false); ref.current?.focus() } }} single={{ date: value, title: label, pick: set }} />}
    </div>)
}

export function Modal({ title, close, children, wide }: { title: string; close: () => void; children: ReactNode; wide?: boolean }) {
  const { x } = useT()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const el = ref.current!; el.showModal(); return () => el.close() }, [])
  return (
    <dialog ref={ref} aria-label={title} onCancel={(e) => { if (e.target === ref.current) { e.preventDefault(); close() } }} onMouseDown={(e) => { if (e.target === ref.current) close() }}
      className={`fixed inset-0 m-auto h-fit max-h-[94dvh] w-full overflow-y-auto bg-paper p-5 text-ocean backdrop:bg-ocean/55 max-md:mb-0 max-md:rounded-t-[20px] md:rounded-[18px] md:p-7 ${wide ? 'max-w-[760px]' : 'max-w-[560px]'}`}>
      <div className="mb-4 flex items-center justify-between gap-4"><H2>{title}</H2><button type="button" onClick={close} aria-label={x.cancel} className="grid size-11 place-items-center rounded-full hover:bg-ivory"><X size={21} /></button></div>
      {children}</dialog>)
}
export function useWide(q = '(min-width: 1280px)') {
  const [w, set] = useState(() => matchMedia(q).matches)
  useEffect(() => { const m = matchMedia(q), f = () => set(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [q])
  return w
}
