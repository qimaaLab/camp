import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Phone } from 'lucide-react'
import { BookingWidget, fmtDate } from '../components/BookingWidget'
import { Icon, Img } from '../components/ui'
import type { ImageKey } from '../content/media'
import { rooms, type Room } from '../content/rooms'
import { site } from '../content/site'
import { checkAvailability, sendBookingRequest } from '../lib/api'
import { useBooking } from '../lib/booking'
import { nightsBetween, today, validateSearch } from '../lib/dates'
import { useI18n } from '../lib/i18n'
import { Page } from './inner'

type Avail = { state: 'loading' | 'error' } | { state: 'ok'; left: Record<string, number | null> }
const Call = () => <a href={`tel:${site.phone.tel}`} dir="ltr" className="font-bold whitespace-nowrap underline decoration-amber decoration-2 underline-offset-4">{site.phone.display}</a>

export default function Book() {
  const { t, lang } = useI18n()
  const { search: s } = useBooking()
  const [params] = useSearchParams()
  const [room, setRoom] = useState('')
  const [avail, setAvail] = useState<Avail>({ state: 'loading' })
  const [now, setNow] = useState('')
  const [tries, setTries] = useState(0)
  const results = useRef<HTMLElement>(null)
  const form = useRef<HTMLElement>(null)
  useEffect(() => { setNow(today()); setRoom(params.get('room') ?? '') }, [params])
  const ready = !!now && !validateSearch(s, now)
  useEffect(() => {
    if (!ready) return
    const c = new AbortController()
    setAvail({ state: 'loading' })
    checkAvailability(s.checkIn, s.checkOut, c.signal).then((left) => setAvail({ state: 'ok', left }), () => { if (!c.signal.aborted) setAvail({ state: 'error' }) })
    return () => c.abort()
  }, [ready, s.checkIn, s.checkOut, tries])

  /** A room can be requested unless we know it is too small or sold out. */
  const status = (r: Room): { text: string; ok: boolean } => {
    const need = r.capacity ? Math.ceil(s.guests / r.capacity) : 0
    if (need > s.rooms) return { text: `${t.needs} ${need} ${t.roomsOf}`, ok: false }
    const left = avail.state === 'ok' ? avail.left[r.slug] : null
    if (left === 0) return { text: t.full, ok: false }
    if (left != null && left < s.rooms) return { text: t.tooFew, ok: false }
    if (left != null) return { text: `${left} ${t.left}`, ok: true }
    return { text: r.capacity ? t.onRequest : `${t.onRequest}. ${t.askFit}`, ok: true }
  }
  const picked = rooms.find((r) => r.slug === room)
  const n = ready ? nightsBetween(s.checkIn, s.checkOut) : 0

  return (
    <Page title={t.bookTitle} text={t.bookText}>
      <BookingWidget onSearch={() => { setTries(tries + 1); results.current?.scrollIntoView({ block: 'start' }) }} />
      <section ref={results} aria-label={t.accTitle} className="scroll-mt-24 pt-12">
        {!ready ? <p className="text-[17px]">{t.bookPrompt}</p> : <>
          <h2 className="text-[40px] leading-none">{t.accTitle}</h2>
          <p className="mt-2 text-[16px]">{fmtDate(s.checkIn, lang)} – {fmtDate(s.checkOut, lang)} • {n} {n === 1 ? t.night : t.nights}</p>
          <p role="status" className="mt-2 min-h-6 text-[15px] font-semibold text-rust">{avail.state === 'loading' ? t.checking : avail.state === 'error' ? <>{t.apiDown} <Call /></> : ''}</p>
          <ul className="mt-4 grid gap-4 xl:grid-cols-2">{rooms.map((r) => {
            const st = status(r); const on = room === r.slug && st.ok
            return (
              <li key={r.slug} className={`grid grid-cols-[110px_1fr] overflow-hidden rounded-[18px] border-2 bg-paper md:grid-cols-[210px_1fr] ${on ? 'border-sea' : 'border-transparent'}`}>
                <Img k={(r.cardImage ?? r.image) as ImageKey} decorative sizes="260px" className={`size-full min-h-[170px] object-cover ${r.focus ?? ''}`} />
                <div className="flex flex-col p-4 md:p-5"><h3 className="!font-sans text-[18px] leading-tight !font-bold !tracking-normal">{r.name[lang]} <span className="block text-[15px] font-medium">{r.subtitle[lang]}</span></h3>
                  <p className="mt-2 flex items-center gap-2 text-[14px]"><Icon name={r.line2.icon} className="size-[18px] text-amber" />{r.line2.text[lang]}</p>
                  <p className={`mt-1.5 grow text-[14px] font-semibold ${st.ok ? 'text-palm' : 'text-[#9a2f16]'}`}>{avail.state === 'loading' ? '…' : st.text}</p>
                  <button type="button" disabled={!st.ok} aria-pressed={on} onClick={() => { setRoom(r.slug); setTimeout(() => form.current?.scrollIntoView({ block: 'start' })) }}
                    className={`mt-3 self-start ${on ? 'btn-sea' : 'btn border-[1.5px] border-sea hover:bg-sea hover:text-white'} !min-h-11 disabled:pointer-events-none disabled:opacity-40`}>{on && <Check size={17} aria-hidden />}{on ? t.chosen : t.choose}</button></div>
              </li>)
          })}</ul>
          {picked && status(picked).ok && <section ref={form} className="scroll-mt-24 pt-12"><RequestForm key={picked.slug} room={picked} /></section>}
        </>}
      </section>
    </Page>
  )
}

function RequestForm({ room }: { room: Room }) {
  const { t, lang } = useI18n()
  const { search: s } = useBooking()
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'fail'>('idle')
  const [err, setErr] = useState<{ name?: boolean; phone?: boolean }>({})
  const done = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (state === 'sent') done.current?.focus() }, [state])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'busy') return
    const el = e.currentTarget; const d = new FormData(el)
    const name = String(d.get('name')).trim()
    const phone = String(d.get('phone')).trim().replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x660))
    const bad = { name: name.length < 2, phone: !/^[+0-9][0-9 ()-]{6,24}$/.test(phone) }
    setErr(bad)
    if (bad.name || bad.phone) return (el.elements.namedItem(bad.name ? 'name' : 'phone') as HTMLElement).focus()
    setState('busy')
    try {
      await sendBookingRequest({ room_slug: room.slug, check_in: s.checkIn, check_out: s.checkOut, guests: s.guests, rooms: s.rooms, guest_name: name, phone, note: String(d.get('note')).trim() || null, language: lang })
      setState('sent')
    } catch { setState('fail') }
  }
  if (state === 'sent') return (
    <div className="rounded-[22px] bg-sea p-8 text-white on-dark"><h2 ref={done} tabIndex={-1} className="text-[40px] leading-none outline-none">{t.sentTitle}</h2>
      <p className="mt-3 text-[17px] leading-relaxed">{room.name[lang]} • {fmtDate(s.checkIn, lang)} – {fmtDate(s.checkOut, lang)}<br />{t.sentText} <Call /></p>
      <div className="mt-6 flex flex-wrap gap-3"><a href={`tel:${site.phone.tel}`} className="btn-sun"><Phone size={18} aria-hidden />{t.call}</a><button type="button" onClick={() => setState('idle')} className="btn-line">{t.another}</button></div></div>
  )
  const E = ({ id, msg }: { id: string; msg: string }) => <span id={id} role="alert" className="mt-1 block text-[14px] font-semibold text-[#9a2f16]">{msg}</span>
  return (
    <form onSubmit={submit} noValidate className="rounded-[22px] bg-paper p-6 md:p-9">
      <h2 className="text-[36px] leading-none">{t.yourDetails}</h2>
      <p className="mt-2 text-[16px]">{room.name[lang]} • {room.subtitle[lang]}</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className="font-bold">{t.name}<input name="name" autoComplete="name" maxLength={120} required className="field mt-1.5 font-normal" aria-invalid={err.name} aria-describedby="e-name" />{err.name && <E id="e-name" msg={t.errName} />}</label>
        <label className="font-bold">{t.phone}<input name="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={25} required className="field mt-1.5 font-normal rtl:text-end" aria-invalid={err.phone} aria-describedby="e-phone" />{err.phone && <E id="e-phone" msg={t.errPhone} />}</label>
        <label className="font-bold md:col-span-2">{t.note}<textarea name="note" rows={3} maxLength={1000} className="field mt-1.5 font-normal" /></label>
      </div>
      {state === 'fail' && <p role="alert" className="mt-4 font-semibold text-[#9a2f16]">{t.sendFail} <Call /></p>}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><button disabled={state === 'busy'} className="btn-sea !min-h-14 px-8 disabled:opacity-60">{state === 'busy' ? t.sending : t.send}</button><p className="text-[14px]">{t.privacyNote}</p></div>
    </form>
  )
}
