import { useParams } from 'react-router-dom'
import { Car, Shirt, Umbrella, Utensils, Waves, Wifi } from 'lucide-react'
import { mealPrice, RoomBooking } from '../components/BookingPanel'
import { Gallery } from '../components/Gallery'
import { ReviewList } from '../components/sections'
import { AccommodationCard } from '../components/RoomCard'
import { Icon } from '../components/ui'
import { bookingText } from '../content/bookingText'
import type { ImageKey } from '../content/media'
import { mealNames, policy } from '../content/pricing'
import { facilities } from '../content/site'
import { num } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { useRooms } from '../lib/rooms'
import { mealCodes } from '../lib/quote'
import { NotFound, Page } from './inner'

const icons = { wifi: Wifi, parking: Car, restaurant: Utensils, beach: Umbrella, laundry: Shirt, pool: Waves }

export function RoomPage() {
  const { t, lang } = useI18n()
  const { slug } = useParams()
  const { rooms, rates } = useRooms()
  const room = rooms.find((r) => r.slug === slug)
  if (!room) return <NotFound />
  const b = bookingText[lang], r = rates[room.slug], codes = mealCodes(r)
  const h = 'text-[32px] leading-none max-md:text-[26px] rtl:max-md:text-[21px]', grid = 'mt-5 grid gap-x-8 gap-y-3.5 max-md:mt-3.5 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-3 md:grid-cols-2'
  const top = [{ icon: 'guests', k: b.guests, v: room.capacity ? `${b.sleeps} ${num(room.capacity, lang)}` : b.askCap }, { icon: 'stay', k: b.beds, v: room.beds[lang] }, { icon: 'beachfront', k: b.viewType, v: room.subtitle[lang] }]
  const info = [...b.infoItems, ...(policy.checkInTime ? [`${b.checkInFrom} ${policy.checkInTime}`] : []), ...(policy.checkOutTime ? [`${b.checkOutBy} ${policy.checkOutTime}`] : []), ...(policy.children ? [policy.children[lang]] : []), policy.cancellation ? policy.cancellation[lang] : b.infoAsk]
  return (
      <Page title={room.name[lang]} text={room.subtitle[lang]} crumbs={[['/stay', t.stay]]}>
        <Gallery room images={[room.image, ...room.more] as ImageKey[]} priority />
        <div className="mt-10 max-md:mt-5 grid gap-12 max-md:gap-8 lg:grid-cols-[1fr_380px] xl:gap-16">
          <div className="grid content-start gap-12 max-md:gap-7">
            <ul className="grid gap-4 border-b border-ocean/12 pb-8 max-md:gap-2.5 max-md:pb-5 md:grid-cols-3">{top.map((f) => <li key={f.k} className="flex items-center gap-4"><Icon name={f.icon} className="size-9 max-md:size-7 text-amber" /><span><span className="block text-[13px]">{f.k}</span><strong className="text-[16px]">{f.v}</strong></span></li>)}</ul>
            <section><h2 className={h}>{b.about}</h2><div className="mt-4 grid max-w-[66ch] gap-4 text-[17px] leading-relaxed max-md:mt-3 max-md:gap-3 max-md:text-[16px]"><p>{room.intro[lang]}</p><p>{room.details[lang]}</p></div></section>
            <section><h2 className={h}>{b.amenities}</h2><ul className={grid}>{[...room.amenities, ...(room.miniBar ? [{ icon: 'food', text: { en: 'Mini Bar', ar: 'ميني بار' } }] : [])].map((a) => <li key={a.text.en} className="flex items-center gap-3.5 text-[16px] font-semibold max-md:gap-2.5 max-md:text-[14.5px] max-md:leading-snug"><Icon name={a.icon} className="size-7 max-md:size-6 text-amber" />{a.text[lang]}</li>)}</ul></section>
            <section><h2 className={h}>{b.facilities}</h2><ul className={grid}>{facilities.filter((f) => f.confirmed).map((f) => { const I = icons[f.key]; return <li key={f.key} className="flex items-center gap-3.5 text-[16px] font-semibold max-md:gap-2.5 max-md:text-[14.5px] max-md:leading-snug"><I size={26} strokeWidth={1.6} className="text-amber" aria-hidden />{f.label[lang]}</li> })}</ul><p className="mt-4 text-[14px]">{b.facilitiesNote}</p></section>
            <section><h2 className={h}>{b.meals}</h2>
              {codes.length ? <ul className="mt-5 grid gap-3">{codes.map((c) => <li key={c} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-[16px] bg-paper p-4"><span><strong className="text-[17px]">{mealNames[c].name[lang]}</strong><span className="block text-[14px]">{mealNames[c].includes[lang]}</span></span><span className={`text-[14px] font-bold ${r.meals?.[c]?.included ? 'text-palm' : 'text-rust'}`}>{mealPrice(r.meals?.[c], c, lang)}</span></li>)}</ul>
                : <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed max-md:mt-3 max-md:text-[16px]">{b.mealsNone}</p>}</section>
            <section><h2 className={h}>{b.info}</h2><ul className="mt-4 grid max-w-[66ch] list-disc gap-2 ps-5 text-[16px] leading-relaxed marker:text-amber">{info.map((x) => <li key={x}>{x}</li>)}</ul></section>
          </div>
          <RoomBooking room={room} />
        </div>
        <section aria-labelledby="room-rev" className="mt-9 md:mt-16"><h2 id="room-rev" className="text-[40px] max-md:text-[28px] rtl:max-md:text-[23px] leading-none">{b.reviewsTitle}</h2><ReviewList room={room.slug} more /></section>
        <h2 className="mt-9 md:mt-16 mb-6 max-md:mb-4 text-[40px] max-md:text-[28px] rtl:max-md:text-[23px] leading-none">{t.otherRooms}</h2>
        <ul className="swipe grid gap-4 md:grid-cols-3">{rooms.filter((x) => x !== room).map((x) => <li key={x.slug}><AccommodationCard room={x} /></li>)}</ul>
      </Page>
  )
}
