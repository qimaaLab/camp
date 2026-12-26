import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BedDouble, CalendarDays, CalendarRange, Compass, FileText, Home, Image, Layers, LogOut, Mail, Menu, Search, Settings, Star, TrendingUp, X } from 'lucide-react'
import { Logo } from '../components/Header'
import { useI18n } from '../lib/i18n'
import { AdminError, reqCode, resCode, type Api, type Data, type Staff } from './data'
import { Accommodation, Rates } from './Accommodation'
import { CalendarPage, Dashboard } from './Dashboard'
import { Requests } from './Requests'
import { ReservationForm, Reservations, type ResDraft } from './Reservations'
import { Badge, Btn, Field, input, StoreCtx, useStore, useT, type Nav, type PageId } from './ui'
import type { T } from './text'

const nav: [PageId, typeof Home][] = [['dashboard', Home], ['requests', Mail], ['reservations', CalendarDays], ['calendar', CalendarRange], ['accommodation', BedDouble], ['rates', Layers]]
const later = [['experiences', Compass], ['content', FileText], ['media', Image], ['reviews', Star], ['seo', TrendingUp], ['settings', Settings]] as const

function LangSwitch() {
  const { lang } = useI18n()
  const go = useNavigate()
  const set = (l: 'en' | 'ar') => { try { localStorage.setItem('svc-admin-lang', l) } catch { /* storage unavailable */ } go(l === 'ar' ? '/ar' : '/') }
  return <div role="group" aria-label="Language" className="flex rounded-[10px] border border-ocean/18 bg-paper p-0.5">{(['en', 'ar'] as const).map((l) => <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => set(l)} className="min-h-10 rounded-[8px] px-3.5 text-[14px] font-bold aria-pressed:bg-sun">{l === 'en' ? 'EN' : 'عربي'}</button>)}</div>
}

function Login({ api, done }: { api: Api; done: (s: Staff) => void }) {
  const { x } = useT()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<keyof T | null>(null)
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setBusy(true); setErr(null)
    try { done(await api.signIn(String(f.get('email')).trim(), String(f.get('password')))) } catch (e) { setErr(e instanceof AdminError ? e.key : 'loadFail'); setBusy(false) }
  }
  return (
    <main className="grid min-h-dvh place-items-center bg-sea p-5"><div className="w-full max-w-[420px]"><Logo className="mx-auto mb-8 h-auto w-[250px]" />
      <form onSubmit={submit} className="grid gap-4 rounded-[18px] bg-paper p-6 md:p-8"><h1 className="!font-sans text-[23px] !font-bold !tracking-normal">{x.loginTitle}</h1>
        <Field label={x.email}><input name="email" type="email" dir="ltr" autoComplete="username" required className={input} /></Field>
        <Field label={x.password}><input name="password" type="password" dir="ltr" autoComplete="current-password" required className={input} /></Field>
        {err && <p role="alert" className="text-[14px] font-semibold text-[#b3261e]">{x[err] as string}</p>}
        <Btn kind="main" type="submit" disabled={busy}>{busy ? x.signing : x.signIn}</Btn><div className="flex justify-center"><LangSwitch /></div></form></div></main>)
}

function SearchBox() {
  const { data, go, openRes } = useStore()
  const { x } = useT()
  const [q, setQ] = useState('')
  const s = q.trim().toLowerCase(), digits = s.replace(/\D/g, '')
  const hit = (...v: (string | null)[]) => v.some((t) => t?.toLowerCase().includes(s))
  const phone = (p: string) => digits.length > 3 && p.replace(/\D/g, '').includes(digits)
  const reqs = s.length < 2 ? [] : data.requests.filter((r) => hit(r.name, r.email, reqCode(r)) || phone(r.phone)).slice(0, 5)
  const res = s.length < 2 ? [] : data.reservations.filter((r) => hit(r.guest_name, r.email, resCode(r), r.kind === 'block' ? r.note : null) || phone(r.phone)).slice(0, 5)
  const row = 'flex min-h-11 w-full items-center gap-3 px-4 py-2 text-start text-[15px] hover:bg-ivory'
  return (
    <div className="relative min-w-0 grow md:max-w-[620px]" onKeyDown={(e) => { if (e.key === 'Escape') setQ('') }}>
      <Search size={19} aria-hidden className="absolute start-3.5 top-3" />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={x.search} aria-label={x.search} className={`${input} ps-11 placeholder:text-ocean/70`} />
      {s.length > 1 && <div className="absolute inset-x-0 top-[50px] z-40 overflow-hidden rounded-[12px] border border-ocean/12 bg-paper py-1 shadow-[0_18px_40px_-14px_rgb(11_41_46/.45)]">
        {reqs.map((r) => <button key={r.id} type="button" className={row} onClick={() => { setQ(''); go({ page: 'requests', open: r.id, tab: 'all' }) }}><Mail size={17} aria-hidden /><strong>{reqCode(r)}</strong><span className="grow truncate">{r.name}</span><Badge status={r.status} /></button>)}
        {res.map((r) => <button key={r.id} type="button" className={row} onClick={() => { setQ(''); openRes(r) }}><BedDouble size={17} aria-hidden /><strong>{resCode(r)}</strong><span className="grow truncate">{r.guest_name || r.note}</span><Badge status={r.kind === 'block' && r.status === 'confirmed' ? 'block' : r.status} /></button>)}
        {!reqs.length && !res.length && <p className="px-4 py-3 text-[15px]">{x.noResults}</p>}</div>}
    </div>)
}

export function Admin({ api, demo }: { api: Api; demo: boolean }) {
  const { x, lang } = useT()
  const [staff, setStaff] = useState<Staff | null | undefined>()
  const [data, setData] = useState<Data | null>(null)
  const [fail, setFail] = useState(false)
  const [at, setAt] = useState<Nav>({ page: 'dashboard' })
  const [draft, setDraft] = useState<ResDraft | null>(null)
  const [msg, setMsg] = useState<{ key: keyof T; bad: boolean; n: number } | null>(null)
  const menu = useRef<HTMLDialogElement>(null)
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  useEffect(() => { api.staff().then(setStaff, () => { setStaff(null) }) }, [api])
  const load = useCallback(() => api.load().then((d) => { setData(d); setFail(false) }, () => setFail(true)), [api])
  // New requests appear on their own: every minute, and when the tab is opened again.
  useEffect(() => {
    if (!staff) return
    load()
    const id = setInterval(load, 60_000), f = () => { if (!document.hidden) load() }
    document.addEventListener('visibilitychange', f)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', f) }
  }, [staff, load])
  const waiting = data?.requests.filter((r) => r.status === 'new').length ?? 0
  useEffect(() => { document.title = `${waiting ? `(${waiting}) ` : ''}Sea View Camp Admin` }, [waiting])
  useEffect(() => { if (!msg) return; const id = setTimeout(() => setMsg(null), msg.bad ? 7000 : 3500); return () => clearTimeout(id) }, [msg])

  if (staff === undefined) return <p className="p-10 text-center">{x.loading}</p>
  if (!staff) return <Login api={api} done={setStaff} />
  if (!data) return <div className="grid min-h-dvh place-items-center p-6 text-center"><div>{fail ? <><p className="mb-4">{x.loadFail}</p><Btn kind="main" onClick={load}>{x.retry}</Btn></> : <p>{x.loading}</p>}</div></div>

  const act = async (f: () => Promise<void>, ok: keyof T = 'done') => {
    try { await f() } catch (e) { setMsg({ key: e instanceof AdminError ? e.key : 'errSave', bad: true, n: Date.now() }); if (e instanceof AdminError && e.key === 'errHandled') load(); return false }
    await load(); setMsg({ key: demo ? 'demoDone' : ok, bad: false, n: Date.now() }); return true
  }
  const go = (n: Nav) => { setAt(n); menu.current?.close(); scrollTo(0, 0) }
  const out = async () => { await api.signOut(); setStaff(null); setData(null) }
  const side = (
    <><button type="button" onClick={() => go({ page: 'dashboard' })} aria-label={x.dashboard} className="mx-auto mb-7 block"><Logo className="h-auto w-[186px]" /></button>
      <nav aria-label={x.menu} className="grid gap-1">
        {nav.filter(([k]) => staff.role === 'owner' || (k !== 'accommodation' && k !== 'rates')).map(([k, I]) => <button key={k} type="button" aria-current={at.page === k ? 'page' : undefined} onClick={() => go({ page: k })} className="flex min-h-12 items-center gap-3.5 rounded-[10px] px-3.5 text-start text-[16px] font-semibold hover:bg-white/10 aria-[current]:bg-sun aria-[current]:text-ocean"><I size={21} strokeWidth={1.8} aria-hidden /><span className="grow">{x[k]}</span>{k === 'requests' && waiting > 0 && <span className={`grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-[14px] font-bold ${at.page === k ? 'bg-ocean text-white' : 'bg-sun text-ocean'}`}>{waiting}</span>}</button>)}
        {staff.role === 'owner' && <ul className="mt-3 grid gap-1 border-t border-white/15 pt-3">{later.map(([k, I]) => <li key={k} className="flex min-h-10 items-center gap-3.5 px-3.5 text-[15px] text-white/70"><I size={19} strokeWidth={1.7} aria-hidden /><span className="grow">{x[k]}</span><span className="text-[12px]">{x.soon}</span></li>)}</ul>}
      </nav></>)
  return (
    <StoreCtx.Provider value={{ api, demo, data, staff, nav: at, go, act, openRes: setDraft }}>
      <div className="min-h-dvh lg:grid lg:grid-cols-[236px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="on-dark hidden bg-sea text-white lg:block"><div className="sticky top-0 max-h-dvh overflow-y-auto px-3 py-6">{side}</div></aside>
        <div className="min-w-0">
          <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-ocean/12 bg-ivory/97 px-4 py-2.5 md:px-6">
            <button type="button" onClick={() => menu.current?.showModal()} aria-label={x.menu} className="grid size-11 shrink-0 place-items-center lg:hidden"><Menu /></button>
            <SearchBox /><div className="ms-auto max-md:hidden"><LangSwitch /></div>
            <div className="flex items-center gap-1 border-ocean/15 md:border-s md:ps-4"><p className="text-[14px] leading-tight max-md:hidden"><strong className="block text-[15px]">{staff.name}</strong>{x[staff.role]}</p>
              {!demo && <button type="button" onClick={out} aria-label={x.signOut} title={x.signOut} className="grid size-11 place-items-center rounded-full hover:bg-sand/40"><LogOut size={19} className="flip" /></button>}</div>
          </header>
          <main className="p-4 pb-16 md:p-6">
            {fail && <p role="alert" className="mb-4 rounded-[10px] bg-[#fbd3d0] px-4 py-3 text-[15px] font-semibold text-[#8c1d18]">{x.loadFail}</p>}
            {at.page === 'dashboard' && <Dashboard />}{at.page === 'requests' && <Requests key={`${at.open}${at.tab}`} />}{at.page === 'reservations' && <Reservations key={at.tab} />}{at.page === 'calendar' && <CalendarPage />}{at.page === 'accommodation' && <Accommodation key={at.open} />}{at.page === 'rates' && <Rates />}
          </main>
        </div>
      </div>
      <dialog ref={menu} aria-label={x.menu} onMouseDown={(e) => { if (e.target === menu.current) menu.current?.close() }} className="on-dark fixed inset-y-0 start-0 h-dvh w-[280px] overflow-y-auto bg-sea px-3 py-5 text-white backdrop:bg-ocean/55">
        <button type="button" onClick={() => menu.current?.close()} aria-label={x.cancel} className="ms-auto mb-2 grid size-11 place-items-center"><X /></button>{side}<div className="mt-5 flex justify-center text-ocean md:hidden"><LangSwitch /></div></dialog>
      {draft && <ReservationForm key={draft.id ?? 'new'} draft={draft} close={() => setDraft(null)} />}
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">{msg && !document.querySelector('dialog[open]') && <p key={msg.n} className={`rise rounded-[12px] px-5 py-3 text-[15px] font-bold text-white shadow-lg ${msg.bad ? 'bg-[#8c1d18]' : 'bg-palm'}`}>{x[msg.key] as string}</p>}</div>
    </StoreCtx.Provider>)
}
