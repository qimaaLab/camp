import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, MapPin, Phone, Play, Star } from 'lucide-react'
import { bookingText } from '../content/bookingText'
import { galleryHome, home } from '../content/home'
import { aboutFeatures, beachFeatures, reviews, reviewSummary, site, type Feature, type Review } from '../content/site'
import { asset, useI18n } from '../lib/i18n'
import { useRooms } from '../lib/rooms'
import { Gallery } from './Gallery'
import { AccommodationCard } from './RoomCard'
import { Logo } from './Header'
import { Heading, Icon, Img, Reveal } from './ui'

/** Homepage link to a section's own page. `about` names the section for screen readers. */
export function SeeMore({ to, about, dark, light, className = 'mb-1' }: { to: string; about: string; dark?: boolean; light?: boolean; className?: string }) {
  const { to: path, t } = useI18n()
  return <Link to={path(to)} className={`group ${className} inline-flex min-h-11 shrink-0 items-center gap-2 text-[15px] font-bold ${dark ? 'btn-line' : light ? 'hover:text-sun' : 'hover:text-rust'}`}>{t.seeMore}<span className="sr-only">: {about}</span><span className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"><ArrowRight size={18} className="flip" /></span></Link>
}

/** Phones keep the link beside the heading. Wider screens show it under the text. */
function HeadRow({ more, children }: { more: ReactNode; children: ReactNode }) {
  return <div className="max-md:flex max-md:items-end max-md:justify-between max-md:gap-x-3">{children}{more && <span className="contents md:hidden">{more}</span>}</div>
}

function Features({ items, className }: { items: Feature[]; className: string }) {
  const { lang } = useI18n()
  return <ul className={className}>{items.filter((f) => f.confirmed).map((f) => (
    <li key={f.label.en} className="flex flex-col items-center gap-2 px-1 text-center text-[14px] leading-snug font-bold max-md:gap-1.5 max-md:text-[13px]">{f.art ? <img src={asset(`assets/icons-3d/${f.art}.webp`)} width={360} height={340} alt="" loading="lazy" decoding="async" className="h-auto w-full max-w-[136px] max-md:max-w-[70px] transition-transform duration-500 hover:-translate-y-1" /> : <Icon name={f.icon} className="size-11 text-amber" />}{f.label[lang]}</li>))}</ul>
}

export function AboutSection({ top }: { top?: boolean }) {
  const { t } = useI18n()
  return (
    <section id="about" aria-labelledby="about-h" className={`wrap py-9 md:py-20 ${top ? 'max-md:!pt-[80px] md:pt-[148px]' : ''}`}>
      <Reveal className="grid items-center gap-10 max-md:gap-5 md:grid-cols-[5fr_6fr] xl:grid-cols-[5fr_7fr] xl:gap-16">
        <div>
          <div className={top ? '' : 'max-md:[&_h2]:text-[clamp(22px,7.1vw,30px)] rtl:max-md:[&_h2]:text-[24px]'}><HeadRow more={!top && <SeeMore to="/about" about={t.about} />}><Heading eye={t.aboutEye} title={t.aboutTitle} id="about-h" top={top} /></HeadRow></div>
          <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed max-md:mt-2.5 max-md:text-[16px]">{t.aboutText}</p>
          <Features items={top ? aboutFeatures : home.about} className="mt-7 max-md:mt-5 grid max-w-[500px] grid-cols-3 gap-y-6 divide-x divide-ocean/12" />
          {!top && <SeeMore to="/about" about={t.about} className="mt-6 max-md:hidden" />}
        </div>
        <div className="relative overflow-hidden rounded-[22px]">
          <Img k="about/room-sea-view" sizes="(max-width: 767px) 150vw, 1000px" className="aspect-[2/1] w-full object-cover object-[44%_50%] md:aspect-square xl:aspect-[16/9]" />
          {site.video.tour && <a href={asset(site.video.tour)} className="btn-line on-dark absolute end-5 bottom-5"><Play size={17} fill="currentColor" aria-hidden />{t.tour}</a>}
        </div>
      </Reveal>
    </section>
  )
}

export function AccommodationSection() {
  const { rooms } = useRooms()
  const { t } = useI18n()
  return (
    <section id="stay" aria-labelledby="stay-h" className="wrap pb-9 md:pb-20">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 max-md:mb-4 max-md:flex-nowrap max-md:gap-x-3"><Heading eye={t.accEye} title={t.accTitle} id="stay-h" line /><SeeMore to="/stay" about={t.accTitle} /></div>
        <ul className="swipe grid gap-4 md:grid-cols-2 xl:grid-cols-4">{home.rooms.flatMap((h) => rooms.find((r) => r.slug === h.slug) ?? []).map((r) => <li key={r.slug}><AccommodationCard room={r} /></li>)}</ul>
      </Reveal>
    </section>
  )
}

export function BeachExperience({ full }: { full?: boolean }) {
  const { t } = useI18n()
  return (
    <section aria-labelledby="beach-h" className="bg-paper py-9 md:py-20">
      <Reveal className="wrap grid items-center gap-10 max-md:gap-5 md:grid-cols-2 xl:gap-16">
        <div>
          <HeadRow more={!full && <SeeMore to="/experiences" about={t.beachTitle} />}><Heading eye={t.beachEye} title={t.beachTitle} id="beach-h" /></HeadRow>
          <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed max-md:mt-2.5 max-md:text-[16px]">{t.beachText}</p>
          <Features items={full ? beachFeatures : home.beach} className="mt-8 max-md:mt-5 grid grid-cols-4 gap-x-2 gap-y-6" />
          {!full && <SeeMore to="/experiences" about={t.beachTitle} className="mt-6 max-md:hidden" />}
        </div>
        <div className="overflow-hidden rounded-[22px]"><Img k="accommodation/bungalow-double-triple/terrace" sizes="(max-width: 767px) 92vw, 620px" className="aspect-[9/4] w-full object-cover object-[55%_60%] md:aspect-[16/10] md:object-[55%_50%]" /></div>
      </Reveal>
    </section>
  )
}

function Stars({ value }: { value: number }) {
  const { t } = useI18n()
  return <span role="img" aria-label={`${value} ${t.outOf}`} className="flex gap-1 text-amber">{[1, 2, 3, 4, 5].map((n) => (
    <span key={n} className="relative"><Star size={20} className="opacity-35" /><span className="absolute inset-y-0 start-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, value - n + 1)) * 100}%` }}><Star size={20} fill="currentColor" /></span></span>))}</span>
}

export function GallerySection() {
  const { t } = useI18n()
  return (
    <section aria-labelledby="gal-h" className="wrap py-9 md:py-20">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 max-md:mb-4 max-md:flex-nowrap max-md:gap-x-3"><Heading eye={t.galEye} title={t.galTitle} id="gal-h" /><SeeMore to="/gallery" about={t.galTitle} /></div>
        <Gallery images={galleryHome} />
      </Reveal>
    </section>
  )
}

/** Reviews with their original source. Property-level ones are labelled as such on room pages. */
export function ReviewList({ room, more, only }: { room?: string; /** Link to all reviews. */ more?: boolean; /** Fixed selection. */ only?: Review[] }) {
  const { t, lang } = useI18n()
  const b = bookingText[lang]
  const own = room ? reviews.filter((r) => r.room === room) : []
  const shown = only ?? (own.length ? own : reviews.filter((r) => !room || !r.room))
  const card = 'flex flex-col rounded-[18px] bg-paper p-6 max-md:p-4 shadow-[0_6px_22px_-10px_rgb(11_41_46/.25)]'
  const link = 'inline-flex min-h-11 items-center gap-1.5 text-[14px] font-bold underline decoration-amber decoration-2 underline-offset-4 hover:text-rust'
  return (
    <>
      {room && !own.length && <p className="mt-3 text-[16px]">{b.propertyReviews}</p>}
      <div className="mt-7 grid gap-5 max-md:mt-4 max-md:gap-3.5 md:grid-cols-2 xl:grid-cols-3">
        <div className={`${card} max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-center max-md:gap-x-4 max-md:!py-2.5 md:max-xl:col-span-2 max-md:[&>[role=img]]:order-2 max-md:[&>[role=img]]:self-end`}>
          <Stars value={reviewSummary.rating} />
          <p className="mt-3 font-serif text-[64px] leading-none font-bold max-md:row-span-3 max-md:mt-0 max-md:text-[50px]">{reviewSummary.rating}</p>
          <p className="mt-2 grow text-[16px] max-md:order-3 max-md:mt-1 max-md:text-[14px]">{reviewSummary.count} {t.revOn} {reviewSummary.source}</p>
          <a href={reviewSummary.url} target="_blank" rel="noopener" className={`${link} max-md:order-4`}>{t.readOn} {reviewSummary.source}<ExternalLink size={14} aria-hidden /></a>
        </div>
        <div className="swipe md:contents max-md:[--card:min(80vw,340px)]">{shown.map((r) => (
          <figure key={r.url} className={card}>
            {r.rating && <Stars value={r.rating} />}
            <blockquote className="grow text-[17px] leading-relaxed max-md:text-[16px]">“{r.quote[lang]}”</blockquote>
            <figcaption className="mt-5 max-md:mt-3 text-[14px]"><span className="block text-[15px] font-bold">{r.name[lang]}</span>{r.date}{r.translated === lang && ` • ${t.translated}`}<br />
              <a href={r.url} target="_blank" rel="noopener" className={link}>{t.readOn} {r.source}<ExternalLink size={14} aria-hidden /></a></figcaption>
          </figure>))}</div>
      </div>
      {more && <SeeMore to="/reviews" about={b.reviewsTitle} className={`mt-5 ${only ? 'max-md:hidden' : 'max-md:mt-3'}`} />}
    </>
  )
}

export function Reviews() {
  const { t } = useI18n()
  return <section aria-labelledby="rev-h" className="wrap pb-9 md:pb-24"><Reveal><HeadRow more={<SeeMore to="/reviews" about={t.revTitle} />}><Heading eye={t.revEye} title={t.revTitle} id="rev-h" /></HeadRow><ReviewList more only={home.reviews} /></Reveal></section>
}

export function LocationSection({ top }: { top?: boolean }) {
  const { t, lang } = useI18n()
  const [map, setMap] = useState(false)
  const { lat, lng } = site.coords
  return (
    <section id="contact" aria-labelledby="loc-h" className={`bg-paper py-9 md:py-20 ${top ? 'max-md:!pt-[80px] md:pt-[148px]' : ''}`}>
      <Reveal className="wrap grid items-center gap-10 max-md:gap-6 md:grid-cols-2 xl:gap-16">
        <div>
          <Heading eye={t.locEye} title={t.locTitle} id="loc-h" top={top} />
          <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed max-md:mt-2.5 max-md:text-[16px]">{t.locText}</p>
          <ul className="mt-5 grid gap-2 text-[16px] max-md:mt-3">
            <li className="flex gap-3"><MapPin size={20} className="mt-0.5 shrink-0 text-amber" aria-hidden />{site.address[lang]}</li>
            <li className="flex gap-3"><Phone size={20} className="mt-0.5 shrink-0 text-amber" aria-hidden /><a href={`tel:${site.phone.tel}`} dir="ltr" className="font-semibold hover:text-rust max-xl:-my-2.5 max-xl:inline-flex max-xl:min-h-11 max-xl:items-center">{site.phone.display}</a></li>
          </ul>
          <a href={site.directionsUrl} target="_blank" rel="noopener" className="btn-sea mt-7 max-md:mt-4"><MapPin size={18} aria-hidden />{t.directions}</a>
          {!top && <SeeMore to="/contact" about={t.contact} className="mt-7 ms-6 max-md:mt-4" />}
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-[#cfe0dd] max-md:aspect-auto max-md:h-[205px]">
          {/* The map (and Google's cookies) loads only when the visitor asks for it */}
          {map ? <iframe title={t.mapTitle} className="size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${lat},${lng}&t=k&z=15&hl=${lang}&output=embed`} />
            : <button type="button" onClick={() => setMap(true)} className="group relative block size-full">
              <CoastMap />
              <span className="absolute start-1/2 top-[58%] md:top-[50%] flex -translate-x-1/2 -translate-y-full flex-col items-center rtl:translate-x-1/2">
                <span className="rounded-xl bg-paper px-5 py-2.5 text-[16px] leading-tight font-bold shadow-lg">{lang === 'ar' ? 'سي ڤيو كامب' : 'Sea View Camp'}<span className="block text-[13px] font-semibold text-rust" dir="ltr">{lat.toFixed(4)}, {lng.toFixed(4)}</span></span>
                <Icon name="location" className="mt-2 size-11 text-rust" />
              </span>
              <span className="btn absolute bottom-3 start-1/2 md:bottom-5 -translate-x-1/2 bg-sea text-white group-hover:bg-ocean rtl:translate-x-1/2">{lang === 'ar' ? 'اعرض الخريطة' : 'Show satellite map'}</span>
            </button>}
        </div>
      </Reveal>
    </section>
  )
}

/** Simple coastline drawing behind the map button. Not to scale: sea to the east, mountains to the west. */
function CoastMap() {
  return (
    <svg aria-hidden viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <rect width="640" height="400" fill="#2f7f86" />
      <path d="M0 0h410c-8 40-40 70-44 120s-34 60-38 100 22 60 12 100-40 40-36 80H0Z" fill="#8cc5c0" opacity=".55" transform="translate(26 0)" />
      <path d="M0 0h410c-8 40-40 70-44 120s-34 60-38 100 22 60 12 100-40 40-36 80H0Z" fill="#ead5b0" />
      <path d="M250 0c20 60-10 110-4 170s-20 90-6 140 0 60 4 90" fill="none" stroke="#fbf8f2" strokeWidth="5" />
      <g fill="none" stroke="#b98d5a" strokeWidth="1.6" opacity=".7">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${10 + i * 32} -10c${30 - i * 6} 70 ${-40 + i * 6} 110 ${8 + i * 2} 190s${-30 + i * 4} 130 ${6} 240`} />)}</g>
    </svg>
  )
}

export function BookingCTA() {
  const { t, to } = useI18n()
  return (
    <section aria-labelledby="cta-h" className="on-dark relative overflow-hidden bg-ocean py-12 text-center text-white md:py-32">
      <Img k="experiences/sinai-sunset" decorative sizes="(max-width: 767px) 300vw, 120vw" className="absolute inset-0 size-full object-cover object-[60%_30%]" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-ocean/25 via-ocean/45 to-ocean/75" />
      <Reveal className="wrap relative">
        <h2 id="cta-h" className="h2 xl:!text-[60px]">{t.ctaTitle}</h2>
        <p className="mx-auto mt-3 max-w-[62ch] text-balance text-[17px] leading-relaxed">{t.ctaText}</p>
        <Link to={to('/stay')} className="btn-sun mt-7 !min-h-14 max-md:mt-5 max-md:!min-h-12 px-8"><Icon name="booking" className="size-5" />{t.bookStay}</Link>
      </Reveal>
    </section>
  )
}

export function Footer() {
  const { t, to, lang } = useI18n()
  const col = 'grid content-start gap-1 max-xl:gap-0 text-[15px]'
  const a = 'inline-flex min-h-9 max-xl:min-h-11 items-center text-white/85 hover:text-sun'
  const socials = Object.entries(site.social).filter(([, u]) => u)
  return (
    <footer className="on-dark bg-ocean text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 max-md:gap-y-5 max-md:py-7 md:grid-cols-4 xl:grid-cols-[1.2fr_1fr_1fr_1.8fr_1fr]">
        <Link to={to('/')} aria-label="Sea View Camp" className="max-xl:col-span-full"><Logo className="h-auto w-[230px] max-md:w-[170px] xl:w-[220px]" /></Link>
        <nav aria-label={t.quick} className={col}><h3 className="mb-1 !font-sans text-[16px] !font-bold !tracking-normal">{t.quick}</h3>
          {([['home', '/'], ['stay', '/stay'], ['experiences', '/experiences'], ['gallery', '/gallery']] as const).map(([k, h]) => <Link key={k} to={to(h)} className={a}>{t[k]}</Link>)}</nav>
        <nav aria-label={t.about} className={col}><h3 className="mb-1 !font-sans text-[16px] !font-bold !tracking-normal">{t.about}</h3>
          <Link to={to('/about')} className={a}>{t.aboutUs}</Link><Link to={to('/reviews')} className={a}>{t.revEye}</Link><Link to={to('/contact')} className={a}>{t.location}</Link><Link to={to('/stay')} className={a}>{t.bookStay}</Link></nav>
        <div className={`${col} max-md:col-span-2`}><h3 className="mb-1 !font-sans text-[16px] !font-bold !tracking-normal">{t.contactUs}</h3>
          <a href={`tel:${site.phone.tel}`} className={`${a} gap-3`}><Phone size={17} aria-hidden /><span dir="ltr">{site.phone.display}</span></a>
          {site.email && <a href={`mailto:${site.email}`} className={a}>{site.email}</a>}
          <a href={site.mapsUrl} target="_blank" rel="noopener" className={`${a} gap-3`}><MapPin size={17} className="shrink-0" aria-hidden />{site.address[lang]}</a></div>
        <div className={col}><h3 className="mb-1 !font-sans text-[16px] !font-bold !tracking-normal">{t.follow}</h3>
          <div className="flex flex-wrap gap-4">{socials.map(([k, u]) => <a key={k} href={u} target="_blank" rel="noopener" className={`${a} gap-2 capitalize`}>{k === 'facebook' && <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.600.400-1 1-1Z" /></svg>}{k}</a>)}</div></div>
      </div>
      <div className="border-t border-white/12"><div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4 text-[14px] text-white/80">
        <p>© 2026 Sea View Camp Nuweiba. {t.rights}</p>
        <p className="flex gap-6"><Link to={to('/privacy')} className={a}>{t.privacy}</Link><Link to={to('/terms')} className={a}>{t.terms}</Link></p></div></div>
    </footer>
  )
}
