import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Backpack, BadgeCheck, Bus, CalendarDays, Check, Clock, MapPin, MountainSnow, ShieldCheck, Undo2, UserCheck, Users, Utensils, X, type LucideIcon } from 'lucide-react'
import { Gallery } from '../components/Gallery'
import { BeachExperience, BookingCTA } from '../components/sections'
import { TripBooking } from '../components/TripBooking'
import { Img, Reveal } from '../components/ui'
import type { L } from '../content/site'
import { trips, type Trip, type TripCategory } from '../content/trips'
import { tripText } from '../content/tripText'
import { egp, num } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { fromTripRate, missingFields, type TripField } from '../lib/trip'
import { CampExperiences, NotFound } from './inner'
import '../components/trips.css'

const tag = 'rounded-full bg-sun px-3 py-1 text-[13px] font-bold text-ocean'

function TripHero() {
  const { lang } = useI18n()
  const x = tripText[lang]
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const draw = () => { id = 0; const el = ref.current; if (el && scrollY < el.offsetHeight + 100) el.style.setProperty('--p', String(Math.min(1, scrollY / el.offsetHeight))) }
    const on = () => { id ||= requestAnimationFrame(draw) }
    addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(id) }
  }, [])
  return (
    <section ref={ref} className="trip-hero on-dark relative isolate mt-14 md:mt-[76px] flex h-[215px] items-center overflow-hidden bg-ocean text-white md:h-[400px] xl:h-[440px]">
      {/* `sizes` follows the photo's 3:1 shape: on narrow screens it is far wider than the hero that crops it. */}
      <div aria-hidden className="trip-hero-photo -z-10"><Img k="experiences/experiences-hero" eager decorative sizes="(max-width: 767px) max(100vw, 1260px), (max-width: 1279px) 1440px, max(100vw, 1560px)" className="size-full object-cover object-[70%_30%] md:object-[64%_30%] lg:object-[100%_30%]" /></div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-ocean/65 via-ocean/20 via-45% to-transparent to-75% rtl:bg-linear-to-l" />
      <div className="wrap rise [text-shadow:0_1px_20px_rgb(6_26_30/.55)]"><h1 className="text-[40px] leading-none md:text-[76px] rtl:max-md:text-[31px]">{x.title}</h1><p className="mt-3 max-md:mt-2 max-md:text-[16px] text-[18px] md:text-[23px]">{x.sub}</p></div>
    </section>
  )
}

export function TripCard({ trip, i = 0 }: { trip: Trip; i?: number }) {
  const { lang, to } = useI18n()
  const x = tripText[lang], low = fromTripRate(trip.rates)
  return (
    <li className="trip-in" style={{ '--i': i } as CSSProperties}>
      <article className="trip-card relative flex h-full flex-col overflow-hidden rounded-[14px] bg-paper shadow-[0_6px_20px_-12px_rgb(11_41_46/.35)] has-focus-visible:outline-3 has-focus-visible:outline-amber">
        <div className="relative aspect-[2.2/1] overflow-hidden bg-sand/40 md:aspect-[2/1]">
          <Img k={trip.photos[0] ?? trip.stock[0]} decorative sizes="(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 410px" className="size-full object-cover" />
          {trip.status === 'proposed' && <span className={`absolute start-3 top-3 ${tag}`}>{x.draft}</span>}
        </div>
        <div className="flex grow flex-col p-5 max-md:p-4">
          <div className="flex items-start justify-between gap-3"><h2 className="text-[28px] max-md:text-[25px] leading-[1.05] rtl:text-[21px]"><Link to={to(`/experiences/${trip.slug}`)} className="outline-none after:absolute after:inset-0">{trip.name[lang]}</Link></h2>
            <span aria-hidden className="mt-1 flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-rust">{x.explore}<ArrowRight size={17} className="flip" /></span></div>
          <p className="mt-1 text-[14px] font-semibold">{x.cat[trip.categories[0]]}</p>
          <p className="mt-2 max-md:mt-1.5 grow text-[15px] leading-relaxed">{trip.summary[lang]}</p>
          <p className="mt-4 max-md:mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-ocean/10 pt-3 text-[14px]"><span className="flex items-center gap-2"><Clock size={16} className="text-amber" aria-hidden /><span className="sr-only">{x.duration}: </span>{trip.duration?.[lang] ?? x.tbc}</span>
            <strong>{low ? `${x.from} ${egp(low.amount, lang)} ${low.unit === 'person' ? x.perPerson : x.perGroup}` : x.priceAsk}</strong></p>
        </div>
      </article>
    </li>
  )
}

export function TripsPage() {
  const { lang } = useI18n()
  const x = tripText[lang]
  const [cat, setCat] = useState<TripCategory | null>(null)
  if (!trips.length) return <CampExperiences />
  const cats = (['sea', 'mountain', 'desert', 'culture'] as const).filter((c) => trips.some((t) => t.categories.includes(c)))
  const shown = trips.filter((t) => !cat || t.categories.includes(cat))
  return (
    <>
      <TripHero />
      <div className="wrap pt-1.5 pb-9 md:pt-5 md:pb-20">
        <div role="group" aria-label={x.filter} className="-mx-5 flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:gap-10 lg:justify-center xl:gap-14">{[null, ...cats].map((c) => (
          <button key={c ?? 'all'} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="relative min-h-12 shrink-0 px-1 text-[16px] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-center after:scale-x-0 after:bg-amber after:transition-transform hover:after:scale-x-100 aria-pressed:font-bold aria-pressed:after:scale-x-100">{c ? x.cats[c] : x.all}</button>))}</div>
        {trips.some((t) => t.status === 'proposed') && <p className="mt-6 rounded-xl border border-amber/50 bg-sand/30 px-4 py-3 text-[14px] font-semibold">{x.draftAll}</p>}
        <ul key={cat ?? 'all'} className="mt-6 max-md:mt-4 max-md:gap-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{shown.map((t, i) => <TripCard key={t.slug} trip={t} i={i} />)}</ul>
        {trips.some((t) => !t.photos.length) && <p className="mt-5 text-[13px]">{x.stockList}</p>}
      </div>
      <BeachExperience full />
      <BookingCTA />
    </>
  )
}

function fieldName(k: TripField, x: (typeof tripText)['en']) {
  return { ...x.need, duration: x.duration, schedule: x.schedule, groupSize: x.group, difficulty: x.difficulty, itinerary: x.itinerary, meetingPoint: x.meeting, transport: x.transport, included: x.included, excluded: x.excluded, food: x.food, equipment: x.equipment, age: x.age, safety: x.safety, cancellation: x.cancellation, operator: x.operator }[k]
}

export function TripPage() {
  const { slug } = useParams()
  const trip = trips.find((t) => t.slug === slug)
  return trip ? <Detail key={trip.slug} trip={trip} /> : <NotFound />
}

function Detail({ trip }: { trip: Trip }) {
  const { t, lang, to } = useI18n()
  const x = tripText[lang]
  const h = 'text-[34px] max-md:text-[27px] rtl:max-md:!text-[22px] leading-none md:text-[38px] rtl:text-[27px]'
  const g = trip.groupSize
  const facts: [LucideIcon, string, string | undefined][] = [
    [Clock, x.duration, trip.duration?.[lang]],
    [Users, x.group, g ? (g.min ? `${num(g.min, lang)}–${num(g.max, lang)} ${x.people}` : `${x.upTo} ${num(g.max, lang)}`) : undefined],
    [MountainSnow, x.difficulty, trip.difficulty ? x.level[trip.difficulty] : undefined],
  ]
  const text = (v: L | null) => v?.[lang]
  const before: [LucideIcon, string, ReactNode][] = [
    [CalendarDays, x.schedule, text(trip.schedule)], [MapPin, x.meeting, text(trip.meetingPoint)], [Bus, x.transport, text(trip.transport)], [Utensils, x.food, text(trip.food)], [Backpack, x.equipment, text(trip.equipment)],
    [UserCheck, x.age, text(trip.age)], [ShieldCheck, x.safety, trip.safety.length > 0 && <ul>{trip.safety.map((s) => <li key={s.en}>{s[lang]}</li>)}</ul>], [Undo2, x.cancellation, text(trip.cancellation)], [BadgeCheck, x.operator, text(trip.operator)],
  ]
  const none = <p className="mt-4 flex items-center gap-3 text-[16px]"><span aria-hidden className="size-2.5 rounded-full bg-amber" />{x.tbcLong}</p>
  const list = (items: L[], I: LucideIcon) => (items.length ? <ul className="mt-4 grid gap-2.5 text-[16px]">{items.map((i) => <li key={i.en} className="flex gap-3"><I size={19} className="mt-0.5 shrink-0 text-amber" aria-hidden />{i[lang]}</li>)}</ul> : none)
  const missing = trip.status === 'proposed' ? missingFields(trip) : []
  return (
    <div className="relative isolate">
      <div aria-hidden className="trip-ridge mt-14 md:mt-[76px]"><Img k="experiences/area/ridge" decorative sizes="900px" className="size-full object-cover object-top" /></div>
      <div className="wrap pt-[60px] pb-9 md:pt-[96px] md:pb-20">
        <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-x-3 text-[14px]">{([['/', t.home], ['/experiences', t.experiences]] as const).map(([p, n]) => <li key={p} className="flex items-center gap-3"><Link to={to(p)} className="py-2 hover:text-rust hover:underline max-xl:-mx-1.5 max-xl:inline-flex max-xl:min-h-11 max-xl:min-w-11 max-xl:items-center max-xl:justify-center max-xl:px-1.5">{n}</Link><span aria-hidden>/</span></li>)}<li aria-current="page" className="font-semibold">{trip.name[lang]}</li></ol></nav>
        <div className="mt-3 flex flex-wrap items-center gap-4"><p className="eyebrow">{x.cats[trip.categories[0]]}</p>{trip.status === 'proposed' && <span className={tag}>{x.draft}</span>}</div>
        <h1 className="mt-1 text-[37px] leading-[1.05] md:text-[68px] rtl:text-[29px] md:rtl:text-[50px]">{trip.name[lang]}</h1>
        <span aria-hidden className="mt-3 max-md:mt-2 block h-1 w-20 max-md:w-14 bg-amber" />
        <div className="mt-6 max-md:mt-4 grid gap-7 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="grid min-w-0 content-start gap-10 max-md:gap-7">
            <div><Gallery trip images={trip.photos.length ? trip.photos : trip.stock} priority />
              {!trip.photos.length && <p className="mt-2.5 text-[14px]">{x.stockPhotos}</p>}
              {missing.length > 0 && <details className="mt-5 rounded-xl border border-amber/50 bg-sand/30 px-4 py-3 text-[14px]"><summary className="font-semibold">{x.draftNote}</summary><p className="mt-2 leading-relaxed"><strong>{x.draftList}:</strong> {missing.map((k) => fieldName(k, x)).join(lang === 'ar' ? '، ' : ', ')}.</p></details>}
            </div>
            <section><h2 className={h}>{x.about}</h2><p className="mt-3 max-w-[70ch] text-[17px] leading-relaxed">{trip.about[lang]}</p>
              <dl className="mt-6 max-md:mt-4 grid gap-5 max-md:gap-3 max-md:p-4 rounded-[14px] bg-sand/28 p-5 md:grid-cols-3 md:gap-0 md:divide-x md:divide-amber/50 rtl:md:divide-x-reverse">{facts.map(([I, k, v]) => (
                <div key={k} className="flex items-center gap-4 md:px-5 md:first:ps-1"><I size={36} strokeWidth={1.4} className="shrink-0 text-amber max-md:size-7" aria-hidden /><div><dt className="text-[13px] font-bold tracking-[0.06em] uppercase">{k}</dt><dd className="text-[16px]">{v ?? x.tbc}</dd></div></div>))}</dl></section>
            <div className="grid gap-10 max-md:gap-7 md:grid-cols-2 md:gap-0 md:divide-x md:divide-amber/50 rtl:md:divide-x-reverse">
              <section className="md:pe-8"><h2 className={h}>{x.itinerary}</h2>
                {trip.itinerary.length ? <Reveal className="relative mt-5"><span aria-hidden className="trip-line" /><ol className="grid gap-5">{trip.itinerary.map((s) => (
                  <li key={s.title.en} className="relative ps-8"><span aria-hidden className="absolute start-0 top-1.5 size-3 rounded-full bg-amber ring-4 ring-ivory" />{s.time && <span className="block text-[13px] font-bold text-rust">{s.time}</span>}<strong className="text-[16px]">{s.title[lang]}</strong>{s.text && <p className="text-[15px] leading-relaxed">{s.text[lang]}</p>}</li>))}</ol></Reveal> : none}</section>
              <section className="md:ps-8"><h2 className={h}>{x.included}</h2>{list(trip.included, Check)}
                <h3 className="mt-7 text-[25px] leading-none rtl:text-[20px]">{x.excluded}</h3>{list(trip.excluded, X)}</section></div>
            <section><h2 className={h}>{x.before}</h2>
              <dl className="mt-5 grid gap-x-10 md:grid-cols-2">{before.map(([I, k, v]) => <div key={k} className="flex gap-4 border-t border-ocean/12 py-4 max-md:py-3"><I size={25} strokeWidth={1.5} className="shrink-0 text-amber" aria-hidden /><div><dt className="text-[15px] font-bold">{k}</dt><dd className="text-[15px] leading-relaxed">{v || x.tbc}</dd></div></div>)}</dl></section>
            {trip.reviews.length > 0 && <section><h2 className={h}>{x.reviews}</h2><div className="mt-5 grid gap-5 md:grid-cols-2">{trip.reviews.map((r) => <figure key={r.url} className="rounded-[14px] bg-paper p-6"><blockquote className="text-[16px] leading-relaxed">“{r.quote[lang]}”</blockquote><figcaption className="mt-4 text-[14px]"><strong>{r.name[lang]}</strong>, {r.date} • <a href={r.url} target="_blank" rel="noopener" className="font-bold underline decoration-amber decoration-2 underline-offset-4">{t.readOn} {r.source}</a></figcaption></figure>)}</div></section>}
          </div>
          <TripBooking trip={trip} />
        </div>
        {trips.length > 1 && <section className="mt-9 md:mt-16"><h2 className="text-[40px] max-md:text-[28px] leading-none rtl:text-[30px]">{x.others}</h2><ul className="swipe mt-6 max-md:mt-3 max-md:[--card:min(78vw,320px)] grid gap-5 md:grid-cols-2 xl:grid-cols-3">{[...trips.slice(trips.indexOf(trip) + 1), ...trips.slice(0, trips.indexOf(trip))].slice(0, 3).map((o, i) => <TripCard key={o.slug} trip={o} i={i} />)}</ul></section>}
      </div>
    </div>
  )
}
