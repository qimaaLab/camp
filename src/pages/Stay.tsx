import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Utensils } from 'lucide-react'
import { BookingWidget } from '../components/BookingWidget'
import { Icon, Img } from '../components/ui'
import { bookingText } from '../content/bookingText'
import type { ImageKey } from '../content/media'
import { mealNames } from '../content/pricing'
import type { Room } from '../content/rooms'
import { useBooking } from '../lib/booking'
import { guestsOf, roomsNeeded } from '../lib/dates'
import { count, describe, egp, num } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { fromRate } from '../lib/quote'
import { useRooms } from '../lib/rooms'
import { useAvailability, useStay } from '../lib/useStay'
import { Page } from './inner'

function Listing({ room, left }: { room: Room; left: Record<string, number | null> }) {
  const { lang, to } = useI18n()
  const b = bookingText[lang]
  const { search: s, update } = useBooking()
  const stay = useStay(room, left)
  const low = fromRate(stay.rates), q = stay.quote, d = describe(s, lang)
  const href = to(`/stay/${room.slug}`)
  const facts = [{ icon: 'guests', text: room.capacity ? `${b.sleeps} ${num(room.capacity, lang)}` : b.askCap }, { icon: 'stay', text: room.beds[lang] }, { icon: 'beachfront', text: room.subtitle[lang] }]
  return (
    <article className="grid overflow-hidden rounded-[22px] bg-paper shadow-[0_10px_28px_-16px_rgb(11_41_46/.35)] md:grid-cols-[270px_1fr] xl:grid-cols-[380px_1fr]">
      <Link to={href} tabIndex={-1} aria-hidden className="group block overflow-hidden"><Img k={(room.cardImage ?? room.image) as ImageKey} decorative sizes="(max-width: 767px) 92vw, 380px" className={`aspect-[16/10] size-full object-cover max-md:aspect-[2/1] transition-transform duration-700 group-hover:scale-105 md:aspect-auto md:min-h-[300px] ${room.focus ?? ''}`} /></Link>
      <div className="grid gap-5 p-5 max-md:gap-3 max-md:p-4 md:p-6 xl:grid-cols-[1fr_210px] xl:gap-8 xl:p-7">
        <div><h3 className="text-[32px] max-md:text-[26px] rtl:max-md:text-[21px] leading-none"><Link to={href} className="hover:text-rust">{room.name[lang]}</Link></h3>
          <ul className="mt-4 max-md:mt-2.5 max-md:gap-y-1.5 max-md:text-[14px] grid gap-2 text-[15px] font-semibold max-md:flex max-md:flex-wrap max-md:gap-x-5 max-md:[&>li:nth-child(2)]:order-last">{facts.map((f) => <li key={f.icon} className="flex items-center gap-3"><Icon name={f.icon} className="size-[22px] max-md:size-[18px] text-amber" />{f.text}</li>)}</ul>
          <ul aria-label={b.amenities} className="mt-4 max-md:mt-2.5 flex flex-wrap gap-2 max-md:gap-1.5">{room.amenities.map((a) => <li key={a.text.en} className="flex items-center gap-2 rounded-full bg-ivory px-3 py-1.5 max-md:px-2.5 max-md:py-1 max-md:text-[12.5px] text-[13px] font-semibold"><Icon name={a.icon} className="size-4 text-amber" />{a.text[lang]}</li>)}</ul>
          <p className="mt-4 max-md:mt-2.5 flex items-start gap-2.5 text-[14px]"><Utensils size={17} className="mt-0.5 shrink-0 text-amber" aria-hidden />{stay.codes.length ? stay.codes.map((c) => mealNames[c].name[lang]).join(lang === 'ar' ? '، ' : ', ') : b.mealsShort}</p></div>
        <div className="flex flex-col justify-end gap-3 border-ocean/12 max-md:flex-row max-md:flex-wrap max-md:items-center max-md:justify-between max-md:gap-x-3 max-md:gap-y-2 max-md:!pt-3 max-xl:border-t max-xl:pt-5 xl:border-s xl:ps-7">
          <p className="max-md:min-w-0 max-md:flex-1"><strong className="block text-[21px] max-md:text-[19px] leading-tight">{q ? egp(q.total, lang) : low != null ? `${b.from} ${egp(low, lang)}` : b.onRequest}</strong>
            <span className="text-[13px]">{q ? `${b.total}: ${d.nightsText}, ${d.rooms}` : low != null ? `${b.perNight} ${stay.rates.includedAdults === 2 ? b.forAdults : ''}` : ''}</span>
            {d.nights > 0 && stay.fits && <span className={`mt-1 block text-[14px] font-semibold ${stay.soldOut ? 'text-[#9a2f16]' : 'text-palm'}`}>{stay.availability}</span>}</p>
          {!stay.fits && <p className="text-[14px] font-semibold text-[#9a2f16] max-md:order-first max-md:w-full">{b.needRooms} {count(stay.need, b.r1, b.rn, lang)}.
            {stay.need <= 10 && <button type="button" onClick={() => update({ rooms: stay.need })} className="block min-h-11 text-start font-bold text-ocean underline decoration-amber decoration-2 underline-offset-4">{b.useRooms} {count(stay.need, b.r1, b.rn, lang)}</button>}</p>}
          <Link to={href} className="btn-sea max-md:!min-h-11 max-md:px-4.5 max-md:text-[14px]" aria-label={`${b.view}: ${room.name[lang]}`}>{b.view}<ArrowRight size={18} className="flip" aria-hidden /></Link>
        </div>
      </div>
    </article>
  )
}

export function Stay() {
  const { t, lang } = useI18n()
  const b = bookingText[lang]
  const { search: s } = useBooking()
  const { rooms } = useRooms()
  const left = useAvailability(s)
  const results = useRef<HTMLHeadingElement>(null)
  const fits = (r: Room) => roomsNeeded(guestsOf(s), r.capacity) <= s.rooms
  const good = rooms.filter(fits), more = rooms.filter((r) => !fits(r)), d = describe(s, lang)
  const list = (rs: Room[]) => <ul className="mt-5 grid gap-6 max-md:mt-4 max-md:gap-4">{rs.map((r) => <li key={r.slug}><Listing room={r} left={left} /></li>)}</ul>
  return (
    <Page title={t.stayTitle} text={t.stayText}>
      <BookingWidget onSearch={() => { results.current?.focus({ preventScroll: true }); results.current?.scrollIntoView() }} />
      <section className="pt-6 md:pt-10">
        <h2 ref={results} tabIndex={-1} className="scroll-mt-28 max-md:scroll-mt-20 max-md:text-[28px] rtl:max-md:text-[23px] text-[36px] leading-none outline-none">{good.length ? b.fits : b.noFit}</h2>
        <p role="status" className="mt-2 text-[15px]">{[d.dates, d.nightsText, d.party, d.rooms].filter(Boolean).join(' • ')}{!d.nights && <> • {b.anyDates}</>}</p>
        {list(good)}
        {more.length > 0 && <><h2 className="mt-12 max-md:mt-8 max-md:text-[26px] text-[30px] leading-none">{b.moreRooms}</h2>{list(more)}</>}
      </section>
    </Page>
  )
}
