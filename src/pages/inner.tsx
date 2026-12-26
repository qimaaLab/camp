import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Gallery } from '../components/Gallery'
import { ExperiencesSection } from '../components/ExperiencesSection'
import { AboutSection, BeachExperience, BookingCTA, LocationSection, ReviewList, Reviews } from '../components/sections'
import { galleryExtra, type ImageKey } from '../content/media'
import { bookingText } from '../content/bookingText'
import { site } from '../content/site'
import { useI18n } from '../lib/i18n'
import { useRooms } from '../lib/rooms'

export function Page({ title, text, children, crumbs = [] }: { title: string; text?: string; children: ReactNode; crumbs?: [string, string][] }) {
  const { t, to } = useI18n()
  return (
    <div className="wrap pt-[62px] pb-9 md:pt-[124px] md:pb-20">
      <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1.5 text-[14px]">
        {([['/', t.home], ...crumbs] as [string, string][]).map(([p, n]) => <li key={p} className="flex items-center gap-1.5"><Link to={to(p)} className="py-1 font-semibold text-rust hover:underline max-xl:-mx-1.5 max-xl:inline-flex max-xl:min-h-11 max-xl:min-w-11 max-xl:items-center max-xl:justify-center max-xl:px-1.5">{n}</Link><ChevronRight size={14} className="flip" aria-hidden /></li>)}
        <li aria-current="page">{title}</li></ol></nav>
      <h1 className="mt-3 text-[35px] leading-none max-md:mt-0 md:text-[64px] rtl:max-md:text-[28px]">{title}</h1>
      {text && <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed max-md:mt-2 max-md:text-[16px]">{text}</p>}
      <div className="mt-9 max-md:mt-4">{children}</div>
    </div>
  )
}

export function ReviewsPage() {
  const { lang } = useI18n()
  const b = bookingText[lang]
  return <><Page title={b.reviewsTitle} text={b.reviewsText}><ReviewList /></Page><BookingCTA /></>
}

export function GalleryPage() {
  const { rooms } = useRooms()
  const { t, lang, to } = useI18n()
  return (
    <>
      <Page title={t.galTitle}>
        <div className="grid gap-8 md:gap-16">
          {rooms.map((r, i) => (
            <section key={r.slug} aria-labelledby={`g-${r.slug}`}>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 max-md:mb-2">
                <h2 id={`g-${r.slug}`} className="text-[27px] leading-none md:text-[42px] rtl:max-md:text-[22px]">{r.name[lang]}</h2>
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

/** Used until the first trip is confirmed. */
export const CampExperiences = () => <><ExperiencesSection top /><BeachExperience full /><BookingCTA /></>
export const AboutPage = () => <><AboutSection top /><Reviews /><BookingCTA /></>
export const ContactPage = () => <><LocationSection top /><BookingCTA /></>

const legal = {
  privacy: {
    en: [['What we collect', 'When you send a booking request, we store your name, phone number, email if you give it, dates, number of adults, children and rooms, the stay and meal plan you chose, and any special requests. A trip request stores your contact details, the trip, date, time and type you chose, the number of adults and children, and your notes. Sending a request also opens WhatsApp with these details, and WhatsApp handles that message under its own terms. We do not ask for payment details on this website.'],
      ['Why we collect it', 'We use these details to answer your request and arrange your stay. We do not sell them.'],
      ['Where it is stored', 'Requests are stored with Supabase, our database provider, in the European Union.'],
      ['On your device', 'Your browser remembers your search and the contact details you type until you close the tab. This website sets no advertising or analytics cookies. If you open the map, Google may set its own cookies.'],
      ['Your choices', 'To see, correct or delete your details, call the camp on 010 7060 6662.']],
    ar: [['ما الذي نجمعه', 'عند إرسال طلب حجز نحفظ اسمك ورقم هاتفك وبريدك الإلكتروني إن كتبته، والتواريخ وعدد البالغين والأطفال والغرف، والإقامة والوجبات التي اخترتها، وأي طلبات خاصة. وعند طلب رحلة نحفظ بيانات التواصل والرحلة وتاريخها وموعدها ونوعها وعدد البالغين والأطفال وملاحظاتك. وعند الإرسال يفتح واتساب ومعه هذه التفاصيل، وتخضع الرسالة هناك لشروط واتساب. لا نطلب بيانات دفع على هذا الموقع.'],
      ['لماذا نجمعه', 'نستخدم هذه البيانات للرد على طلبك وترتيب إقامتك، ولا نبيعها.'],
      ['أين تُحفظ', 'تُحفظ الطلبات لدى Supabase، مزود قاعدة البيانات، داخل الاتحاد الأوروبي.'],
      ['على جهازك', 'يتذكر المتصفح بحثك وبيانات التواصل التي تكتبها حتى تغلق الصفحة. لا يستخدم الموقع ملفات تتبع إعلانية أو تحليلية. إذا فتحت الخريطة فقد تضع جوجل ملفاتها الخاصة.'],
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
