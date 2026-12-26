import { rooms } from '../content/rooms'
import { site, type Lang } from '../content/site'
import { trips } from '../content/trips'
import { tripText } from '../content/tripText'
import { langOf, stripLang, withLang } from './i18n'

const pages: Record<string, Record<Lang, [string, string]>> = {
  '/': {
    en: ['Sea View Camp Nuweiba | Beachfront Camp in South Sinai', 'Beachfront camp in Nuweiba, South Sinai, with bungalows and sea view rooms by the beach. See the rooms and request your dates.'],
    ar: ['سي ڤيو كامب نويبع | كامب على البحر في جنوب سيناء', 'كامب على شاطئ نويبع في جنوب سيناء: بنجالو وغرف بإطلالة على البحر. شاهد الغرف وأرسل طلب الحجز.'],
  },
  '/stay': {
    en: ['Bungalows & Sea View Rooms in Nuweiba | Sea View Camp', 'Compare accommodation at Sea View Camp Nuweiba: Bungalow Room, Building Rooms, Terrace Bungalow and Beach Bungalow.'],
    ar: ['بنجالو وغرف بإطلالة بحرية في نويبع | سي ڤيو كامب', 'قارن أماكن الإقامة في سي ڤيو كامب نويبع: غرفة بنجالو، غرف المبنى، والبنجالو المزدوج والثلاثي.'],
  },
  '/experiences': {
    en: ['Beach, Mountains & Sunrise in Nuweiba | Sea View Camp', 'What a stay at Sea View Camp Nuweiba feels like: beach days, mountain views, sunrise over the Gulf of Aqaba and the camp restaurant.'],
    ar: ['الشاطئ والجبال والشروق في نويبع | سي ڤيو كامب', 'تجارب سي ڤيو كامب نويبع: أيام على الشاطئ، مناظر الجبال، الشروق على خليج العقبة، ومطعم الكامب.'],
  },
  '/about': {
    en: ['About Sea View Camp | Nuweiba, South Sinai', 'A beachfront camp in Nuweiba between the sea and the Sinai mountains. Read about the camp and what guests say.'],
    ar: ['عن سي ڤيو كامب | نويبع، جنوب سيناء', 'كامب على شاطئ نويبع بين البحر وجبال سيناء. تعرف على الكامب وآراء ضيوفه.'],
  },
  '/contact': {
    en: ['Contact & Location | Sea View Camp Nuweiba', 'Phone number, address, map and directions to Sea View Camp on the Nuweiba - Taba road, South Sinai.'],
    ar: ['التواصل والموقع | سي ڤيو كامب نويبع', 'رقم الهاتف والعنوان والخريطة والاتجاهات إلى سي ڤيو كامب على طريق نويبع - طابا، جنوب سيناء.'],
  },
  '/gallery': {
    en: ['Photos of the Beach, Rooms and Views | Sea View Camp Nuweiba', 'Photos of the beach, bungalows, rooms and terrace views at Sea View Camp in Nuweiba.'],
    ar: ['صور الشاطئ والغرف | سي ڤيو كامب نويبع', 'صور الشاطئ والبنجالو والغرف وإطلالات الشرفة في سي ڤيو كامب نويبع.'],
  },
  '/reviews': {
    en: ['Guest Reviews | Sea View Camp Nuweiba', 'What guests say about Sea View Camp Nuweiba on Google and Tripadvisor, with links to the original reviews.'],
    ar: ['آراء الضيوف | سي ڤيو كامب نويبع', 'ماذا يقول الضيوف عن سي ڤيو كامب نويبع على جوجل وتريب أدفايزر، مع روابط المراجعات الأصلية.'],
  },
  '/privacy': { en: ['Privacy Policy | Sea View Camp Nuweiba', 'What this website collects when you send a booking request, and why.'], ar: ['سياسة الخصوصية | سي ڤيو كامب نويبع', 'البيانات التي يجمعها الموقع عند إرسال طلب حجز وسبب جمعها.'] },
  '/terms': { en: ['Terms & Conditions | Sea View Camp Nuweiba', 'How booking requests to Sea View Camp Nuweiba work.'], ar: ['الشروط والأحكام | سي ڤيو كامب نويبع', 'كيف تعمل طلبات الحجز في سي ڤيو كامب نويبع.'] },
}
export const paths = [...Object.keys(pages), ...rooms.map((r) => `/stay/${r.slug}`), ...trips.map((x) => `/experiences/${x.slug}`)]

export function getMeta(pathname: string) {
  const lang = langOf(pathname)
  const path = stripLang(pathname)
  const room = rooms.find((r) => path === `/stay/${r.slug}`)
  const trip = trips.find((x) => path === `/experiences/${x.slug}`)
  const known = !!room || trip?.status === 'confirmed' || !!pages[path]
  const [title, description] = room
    ? [`${room.name[lang]} – ${room.subtitle[lang]} | ${lang === 'ar' ? 'سي ڤيو كامب نويبع' : 'Sea View Camp Nuweiba'}`, room.intro[lang]]
    : trip ? [`${trip.name[lang]} | ${lang === 'ar' ? 'سي ڤيو كامب نويبع' : 'Sea View Camp Nuweiba'}`, trip.summary[lang]]
    : path === '/experiences' && trips.length ? tripText[lang].meta : pages[path]?.[lang] ?? (lang === 'ar' ? ['الصفحة غير موجودة', ''] : ['Page not found | Sea View Camp Nuweiba', ''])
  const abs = (p: string) => site.url + p
  const graph: object[] = [{
    '@type': 'LodgingBusiness', '@id': `${site.url}/#camp`, name: 'Sea View Camp Nuweiba', alternateName: 'سي ڤيو كامب نويبع',
    telephone: site.phone.tel, hasMap: site.mapsUrl, sameAs: Object.values(site.social).filter(Boolean),
    address: { '@type': 'PostalAddress', streetAddress: 'Nuweibaa - Taba Rd', addressLocality: 'Nuweiba', addressRegion: 'South Sinai', postalCode: site.postalCode, addressCountry: 'EG' },
    geo: { '@type': 'GeoCoordinates', latitude: site.coords.lat, longitude: site.coords.lng },
    ...(site.url && { url: site.url, logo: abs('/assets/brand/sea-view-logo.png'), image: abs('/assets/hero/og-image.jpg') }),
  }]
  const leaf = room ? ['/stay', lang === 'ar' ? 'الإقامة' : 'Stay', room.name[lang]] : trip ? ['/experiences', lang === 'ar' ? 'التجارب' : 'Experiences', trip.name[lang]] : null
  if (leaf && site.url) graph.push({
    '@type': 'BreadcrumbList', itemListElement: [['/', lang === 'ar' ? 'الرئيسية' : 'Home'], [leaf[0], leaf[1]], [path, leaf[2]]]
      .map(([p, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(withLang(p, lang)) })),
  })
  return { lang, title, description, index: known && !!site.url, canonical: site.url && known ? abs(withLang(path, lang)) : '',
    alternates: site.url && known ? { en: abs(path), ar: abs(withLang(path, 'ar')) } : null,
    image: site.url ? abs('/assets/hero/og-image.jpg') : '/assets/hero/og-image.jpg', jsonLd: { '@context': 'https://schema.org', '@graph': graph } }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
export function renderMeta(pathname: string) {
  const m = getMeta(pathname)
  const tag = (k: string, n: string, v: string) => `<meta ${k}="${n}" content="${esc(v)}" />`
  return [
    `<title>${esc(m.title)}</title>`, tag('name', 'description', m.description), m.index ? '' : tag('name', 'robots', 'noindex'),
    m.canonical && `<link rel="canonical" href="${m.canonical}" />`,
    ...(m.alternates ? [`<link rel="alternate" hreflang="en" href="${m.alternates.en}" />`, `<link rel="alternate" hreflang="ar" href="${m.alternates.ar}" />`, `<link rel="alternate" hreflang="x-default" href="${m.alternates.en}" />`] : []),
    tag('property', 'og:type', 'website'), tag('property', 'og:site_name', 'Sea View Camp Nuweiba'), tag('property', 'og:title', m.title), tag('property', 'og:description', m.description),
    tag('property', 'og:image', m.image), tag('property', 'og:locale', m.lang === 'ar' ? 'ar_EG' : 'en_US'), m.canonical && tag('property', 'og:url', m.canonical),
    tag('name', 'twitter:card', 'summary_large_image'), tag('name', 'twitter:title', m.title), tag('name', 'twitter:description', m.description), tag('name', 'twitter:image', m.image),
    `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}
