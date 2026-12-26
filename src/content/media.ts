import type { L } from './site'
import manifest from './images.json'

export type ImageKey = keyof typeof manifest
export const alt: Record<ImageKey, L> = {
  'hero/hero-sunset': { en: 'Low sun over the sea and mountains, seen from a wooden terrace with wicker chairs', ar: 'الشمس فوق البحر والجبال من شرفة خشبية بها كراسي خيزران' },
  'hero/hero-sunset-mobile': { en: 'Low sun over the sea and mountains, seen from a wooden terrace', ar: 'الشمس فوق البحر والجبال من شرفة خشبية' },
  'hero/hero-deck': { en: 'Wooden deck facing the sea, with palm-thatched beach shades below', ar: 'شرفة خشبية تطل على البحر وتحتها مظلات من سعف النخيل' },
  'hero/hero-beach': { en: 'Palm-thatched huts on a sandy beach by a blue sea', ar: 'خوش من سعف النخيل على شاطئ رملي أمام بحر أزرق' },
  'accommodation/bungalow-room-c/interior': { en: 'Wood-panelled bedroom with a king bed, wall lamps and air conditioning', ar: 'غرفة نوم بجدران خشبية وسرير كينج وإضاءة جانبية وتكييف' },
  'accommodation/building-sea-view/exterior': { en: 'Two-storey white building with wooden balconies', ar: 'مبنى أبيض من طابقين بشرفات خشبية' },
  'accommodation/khosha/beachfront': { en: 'Palm-thatched khosha with loungers on the sand', ar: 'خوشة من سعف النخيل بها كراسي استرخاء على الرمال' },
  'accommodation/bungalow-double-triple/exterior': { en: 'Raised wooden bungalow with a covered porch and steps', ar: 'بنجالو خشبي مرتفع بشرفة مغطاة وسلم' },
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
export const heroSlides: ImageKey[] = ['hero/hero-sunset', 'hero/hero-deck', 'hero/hero-beach']
export const galleryHome: ImageKey[] = ['beach/beachfront-sunset', 'accommodation/building-sea-view/exterior', 'accommodation/bungalow-room-c/interior', 'accommodation/khosha/beachfront', 'gallery/terrace-dusk', 'gallery/shoreline', 'beach/beach-huts']
export const galleryAll: ImageKey[] = [...galleryHome, 'accommodation/bungalow-double-triple/exterior', 'gallery/sunset-terrace', 'gallery/room-white', 'beach/beach-experience', 'gallery/room-yellow', 'gallery/sunset-sea', 'gallery/bathroom']
