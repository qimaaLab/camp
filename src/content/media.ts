import type { L } from './site'
import manifest from './images.json'

export type ImageKey = keyof typeof manifest
export const alt: Record<ImageKey, L> = {
  'hero/hero-sunset': { en: 'Thatched terrace with wicker chairs above a sandy beach, with a low orange sun over the sea', ar: 'شرفة بسقف من السعف وكراسي خيزران أمام شاطئ رملي وشمس برتقالية فوق البحر' },
  'hero/hero-sunset-mobile': { en: 'Thatched terrace with wicker chairs above a sandy beach, with a low orange sun over the sea', ar: 'شرفة بسقف من السعف وكراسي خيزران أمام شاطئ رملي وشمس برتقالية فوق البحر' },
  'hero/hero-camp': { en: 'Wooden rooms with glass fronts and a white two-storey building, with the Sinai mountains behind', ar: 'غرف خشبية بواجهات زجاجية ومبنى أبيض من طابقين وخلفهما جبال سيناء' },
  'hero/hero-camp-mobile': { en: 'Wooden rooms with glass fronts and a white two-storey building, with the Sinai mountains behind', ar: 'غرف خشبية بواجهات زجاجية ومبنى أبيض من طابقين وخلفهما جبال سيناء' },
  'hero/hero-beachfront': { en: 'Straw umbrellas and a row of red-roofed wooden bungalows on the beach', ar: 'مظلات من القش وصف من البنجالو الخشبي بأسقف حمراء على الشاطئ' },
  'hero/hero-beachfront-mobile': { en: 'Straw umbrellas and a row of red-roofed wooden bungalows on the beach', ar: 'مظلات من القش وصف من البنجالو الخشبي بأسقف حمراء على الشاطئ' },
  'accommodation/bungalow-room/exterior': { en: 'Wooden sea-facing rooms with tall windows and wicker chairs outside, with the Sinai mountains behind', ar: 'غرف خشبية بشبابيك كبيرة وكراسي خيزران أمامها وخلفها جبال سيناء' },
  'accommodation/bungalow-room/bed': { en: 'Wood-panelled room with a king bed, warm wall lamps and air conditioning', ar: 'غرفة بجدران خشبية وسرير كينج وإضاءة دافئة وتكييف' },
  'accommodation/bungalow-room/room-sofa': { en: 'Whole bungalow room with a king bed, a red sofa and a coffee table', ar: 'غرفة البنجالو كاملة بسرير كينج وكنبة حمراء وترابيزة' },
  'accommodation/bungalow-room/bathroom': { en: 'Wood-panelled private bathroom with a walk-in shower, toilet and washbasin', ar: 'حمام خاص بجدران خشبية به دش وحوض' },
  'accommodation/bungalow-room/night': { en: 'The room in the evening, with a sloped wooden ceiling, air conditioning and a lantern', ar: 'الغرفة مساءً بسقف خشبي مائل وتكييف وفانوس' },
  'accommodation/bungalow-room/beach-view': { en: 'Thatched huts, loungers and the sea, seen through the room window', ar: 'خوش من السعف وكراسي استرخاء والبحر من شباك الغرفة' },
  'accommodation/bungalow-room/sea-view': { en: 'Low orange sun over the sea, seen from the bed', ar: 'الشمس فوق البحر من السرير' },
  'accommodation/building-sea-view/exterior': { en: 'Two-storey white building with wooden balconies', ar: 'مبنى أبيض من طابقين بشرفات خشبية' },
  'accommodation/khosha/beachfront': { en: 'Palm-thatched khosha with loungers on the sand', ar: 'خوشة من سعف النخيل بها كراسي استرخاء على الرمال' },
  'accommodation/bungalow-double-triple/exterior': { en: 'Raised wooden bungalow with a covered porch and steps', ar: 'بنجالو خشبي مرتفع بشرفة مغطاة وسلم' },
  'about/room-sea-view': { en: 'Low orange sun over the sea, seen from the bed through the wooden windows of a room', ar: 'الشمس فوق البحر من السرير عبر الشبابيك الخشبية للغرفة' },
  'beach/beach-huts': { en: 'Three palm-thatched huts on the beach, a few steps from the sea', ar: 'ثلاث خوش من سعف النخيل على الشاطئ على بعد خطوات من البحر' },
  'beach/beach-experience': { en: 'Wooden loungers in the shade of a thatched roof, facing the sea', ar: 'كراسي خشبية تحت سقف من السعف في مواجهة البحر' },
  'beach/beachfront-sunset': { en: 'Orange sky over the sea from a wooden balcony with a hanging lamp', ar: 'سماء برتقالية فوق البحر من شرفة خشبية بها مصباح معلق' },
  'experiences/sinai-mountains': { en: 'Mountains beside the sea at dusk', ar: 'جبال بجانب البحر وقت الغروب' },
  'experiences/sinai-sunset': { en: 'Layers of mountains under an orange sky', ar: 'طبقات من الجبال تحت سماء برتقالية' },
  'gallery/sunset-terrace': { en: 'Sun low on the horizon behind a wooden terrace post and palm leaves', ar: 'الشمس على الأفق خلف عمود خشبي وسعف نخيل' },
  'gallery/terrace-dusk': { en: 'Covered terrace with two wicker chairs at dusk', ar: 'شرفة مغطاة بها كرسيان من الخيزران وقت الغسق' },
  'gallery/room-white': { en: 'White room with a double bed, a mirror and air conditioning', ar: 'غرفة بيضاء بسرير مزدوج ومرآة وتكييف' },
  'gallery/room-yellow': { en: 'Wood-panelled room with a yellow bedspread', ar: 'غرفة بجدران خشبية ومفرش أصفر' },
  'gallery/bathroom': { en: 'Bathroom with a shower, toilet and washbasin', ar: 'حمام به دش وحوض' },
  'gallery/shoreline': { en: 'Turquoise water meeting a sandy shore', ar: 'مياه فيروزية على شاطئ رملي' },
  'gallery/sunset-sea': { en: 'Sun on the horizon over a dark sea', ar: 'الشمس على الأفق فوق البحر' },
}
/** `focus` is the part of the photo that stays in view when the hero crops it. */
export const heroSlides: { image: ImageKey; mobile: ImageKey; focus: string }[] = [
  { image: 'hero/hero-sunset', mobile: 'hero/hero-sunset-mobile', focus: 'object-[50%_60%]' },
  { image: 'hero/hero-camp', mobile: 'hero/hero-camp-mobile', focus: 'object-[50%_45%]' },
  { image: 'hero/hero-beachfront', mobile: 'hero/hero-beachfront-mobile', focus: 'object-[50%_72%]' },
]
export const galleryHome: ImageKey[] = ['beach/beachfront-sunset', 'accommodation/building-sea-view/exterior', 'accommodation/bungalow-room/bed', 'accommodation/khosha/beachfront', 'gallery/terrace-dusk', 'gallery/shoreline', 'beach/beach-huts']
export const galleryAll: ImageKey[] = [...galleryHome, 'accommodation/bungalow-double-triple/exterior', 'gallery/sunset-terrace', 'gallery/room-white', 'beach/beach-experience', 'gallery/room-yellow', 'gallery/sunset-sea', 'gallery/bathroom']
