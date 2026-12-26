import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { AccommodationCard } from '../components/RoomCard'
import { Gallery } from '../components/Gallery'
import { ExperiencesSection } from '../components/ExperiencesSection'
import { AboutSection, BeachExperience, BookingCTA, LocationSection, Reviews } from '../components/sections'
import { Icon, Img } from '../components/ui'
import { galleryExtra, type ImageKey } from '../content/media'
import { rooms } from '../content/rooms'
import { site } from '../content/site'
import { useI18n } from '../lib/i18n'

export function Page({ title, text, children, crumbs = [] }: { title: string; text?: string; children: ReactNode; crumbs?: [string, string][] }) {
  const { t, to } = useI18n()
  return (
    <div className="wrap pt-[108px] pb-20 md:pt-[124px]">
      <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1.5 text-[14px]">
        {([['/', t.home], ...crumbs] as [string, string][]).map(([p, n]) => <li key={p} className="flex items-center gap-1.5"><Link to={to(p)} className="py-1 font-semibold text-rust hover:underline">{n}</Link><ChevronRight size={14} className="flip" aria-hidden /></li>)}
        <li aria-current="page">{title}</li></ol></nav>
      <h1 className="mt-3 text-[46px] leading-none md:text-[64px]">{title}</h1>
      {text && <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed">{text}</p>}
      <div className="mt-9">{children}</div>
    </div>
  )
}

export function Stay() {
  const { t } = useI18n()
  return <><Page title={t.stayTitle} text={t.stayText}><ul className="grid gap-5 md:grid-cols-2">{rooms.map((r) => <li key={r.slug} className="md:min-h-[400px]"><AccommodationCard room={r} /></li>)}</ul></Page><BookingCTA /></>
}

export function RoomPage() {
  const { t, lang, to } = useI18n()
  const { slug } = useParams()
  const room = rooms.find((r) => r.slug === slug)
  if (!room) return <NotFound />
  const facts = [room.line1, room.line2, ...room.amenities, ...(room.miniBar ? [{ icon: 'food', text: { en: 'Mini Bar', ar: 'ميني بار' } }] : [])]
    .filter((f, i, a) => a.findIndex((g) => g.text.en === f.text.en) === i && !(i < 2 && f.text.en.includes('Bathroom')))
  return (
    <Page title={room.name[lang]} text={room.subtitle[lang]} crumbs={[['/stay', t.stay]]}>
      {room.more.length > 2 ? <Gallery images={[room.image, ...room.more] as ImageKey[]} priority /> : (
      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <Img k={room.image as ImageKey} eager sizes="(max-width: 767px) 92vw, 800px" className="aspect-[3/2] size-full rounded-[22px] object-cover" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-1">{room.more.map((k) => <Img key={k} k={k as ImageKey} sizes="(max-width: 767px) 46vw, 400px" className="aspect-[3/2] size-full rounded-[22px] object-cover" />)}</div>
      </div>
      )}
      <div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_1fr] xl:gap-20">
        <div><p className="max-w-[60ch] text-[19px] leading-relaxed">{room.intro[lang]}</p>
          <Link to={`${to('/book').pathname}?room=${room.slug}`} className="btn-sea mt-7 !min-h-14 px-8"><Icon name="booking" className="size-5" />{t.requestRoom}</Link></div>
        <div><h2 className="text-[34px] leading-none">{t.amenities}</h2>
          <ul className="mt-4 divide-y divide-ocean/12">{facts.map((f) => <li key={f.text.en} className="flex items-center gap-4 py-3 text-[16px] font-semibold"><Icon name={f.icon} className="size-7 text-amber" />{f.text[lang]}</li>)}</ul></div>
      </div>
      <h2 className="mt-16 mb-6 text-[40px] leading-none">{t.otherRooms}</h2>
      <ul className="grid gap-4 md:grid-cols-3">{rooms.filter((r) => r !== room).map((r) => <li key={r.slug}><AccommodationCard room={r} /></li>)}</ul>
    </Page>
  )
}

export function GalleryPage() {
  const { t, lang, to } = useI18n()
  return (
    <>
      <Page title={t.galTitle}>
        <div className="grid gap-14 md:gap-16">
          {rooms.map((r, i) => (
            <section key={r.slug} aria-labelledby={`g-${r.slug}`}>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6">
                <h2 id={`g-${r.slug}`} className="text-[34px] leading-none md:text-[42px]">{r.name[lang]}</h2>
                <Link to={to(`/stay/${r.slug}`)} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-bold hover:text-rust">{t.details}<ChevronRight size={16} className="flip" aria-hidden /></Link>
              </div>
              <Gallery images={[r.image, ...r.more] as ImageKey[]} priority={i === 0} />
            </section>))}
          {galleryExtra.length > 0 && <section aria-labelledby="g-more"><h2 id="g-more" className="mb-5 text-[34px] leading-none md:text-[42px]">{t.galMore}</h2><Gallery images={galleryExtra} /></section>}
        </div>
      </Page>
      <BookingCTA />
    </>
  )
}

export const ExperiencesPage = () => <><ExperiencesSection top /><BeachExperience /><BookingCTA /></>
export const AboutPage = () => <><AboutSection top /><Reviews /><BookingCTA /></>
export const ContactPage = () => <><LocationSection top /><BookingCTA /></>

const legal = {
  privacy: {
    en: [['What we collect', 'When you send a booking request, we store your name, phone number, dates, number of guests and rooms, the stay you chose, and any note you add. We do not ask for payment details on this website.'],
      ['Why we collect it', 'We use these details to answer your request and arrange your stay. We do not sell them.'],
      ['Where it is stored', 'Requests are stored with Supabase, our database provider, in the European Union.'],
      ['On your device', 'Your browser remembers your search until you close the tab. This website sets no advertising or analytics cookies. If you open the map, Google may set its own cookies.'],
      ['Your choices', 'To see, correct or delete your details, call the camp on 010 7060 6662.']],
    ar: [['ما الذي نجمعه', 'عند إرسال طلب حجز نحفظ اسمك ورقم هاتفك والتواريخ وعدد الضيوف والغرف والإقامة التي اخترتها وأي ملاحظة تضيفها. لا نطلب بيانات دفع على هذا الموقع.'],
      ['لماذا نجمعه', 'نستخدم هذه البيانات للرد على طلبك وترتيب إقامتك، ولا نبيعها.'],
      ['أين تُحفظ', 'تُحفظ الطلبات لدى Supabase، مزود قاعدة البيانات، داخل الاتحاد الأوروبي.'],
      ['على جهازك', 'يتذكر المتصفح بحثك حتى تغلق الصفحة. لا يستخدم الموقع ملفات تتبع إعلانية أو تحليلية. إذا فتحت الخريطة فقد تضع جوجل ملفاتها الخاصة.'],
      ['اختياراتك', 'للاطلاع على بياناتك أو تصحيحها أو حذفها، اتصل بالكامب على 010 7060 6662.']],
  },
  terms: {
    en: [['Requests and bookings', 'Sending a request through this website does not confirm a booking. Your stay is booked only when the camp confirms it with you.'],
      ['Prices and payment', 'The camp gives you the price and the way to pay when it answers your request. No payment is taken on this website.'],
      ['Changes and cancellation', 'Ask the camp for its cancellation and change terms before you confirm.'],
      ['Contact', 'Sea View Camp, Nuweibaa - Taba Rd, Nuweiba, South Sinai, Egypt. Phone: 010 7060 6662.']],
    ar: [['الطلبات والحجوزات', 'إرسال طلب من هذا الموقع لا يعني تأكيد الحجز. تُحجز إقامتك فقط عندما يؤكدها الكامب معك.'],
      ['الأسعار والدفع', 'يخبرك الكامب بالسعر وطريقة الدفع عند الرد على طلبك. لا يتم الدفع على هذا الموقع.'],
      ['التعديل والإلغاء', 'اسأل الكامب عن شروط الإلغاء والتعديل قبل التأكيد.'],
      ['التواصل', 'سي ڤيو كامب، طريق نويبع - طابا، نويبع، جنوب سيناء، مصر. هاتف: 010 7060 6662.']],
  },
}
export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const { t, lang } = useI18n()
  return <Page title={t[kind]}><div className="grid max-w-[68ch] gap-8">{legal[kind][lang].map(([h, p]) => <section key={h}><h2 className="text-[28px] leading-tight">{h}</h2><p className="mt-2 text-[17px] leading-relaxed">{p}</p></section>)}</div></Page>
}

export function NotFound() {
  const { t, to } = useI18n()
  return <Page title={t.nfTitle} text={t.nfText}><div className="flex flex-wrap gap-4"><Link to={to('/')} className="btn-sea">{t.backHome}</Link><a href={`tel:${site.phone.tel}`} className="btn border border-sea">{t.call}</a></div></Page>
}
