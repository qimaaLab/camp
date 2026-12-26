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
  'accommodation/building-sea-view/exterior': { en: 'Two-storey white building with wooden balconies, a thatched roof and wicker seating outside each room', ar: 'مبنى أبيض من طابقين بشرفات خشبية وسقف من السعف وكراسي خيزران أمام الغرف' },
  'accommodation/building-sea-view/king-bed': { en: 'White room with a king bed, air conditioning and a tall mirror', ar: 'غرفة بيضاء بسرير كينج وتكييف ومرآة طويلة' },
  'accommodation/building-sea-view/bathroom': { en: 'Private bathroom with grey tiles, a toilet, washbasin and mirror', ar: 'حمام خاص ببلاط رمادي وحوض ومرآة' },
  'accommodation/building-sea-view/beds': { en: 'Room with a single bed and a king bed side by side, and air conditioning', ar: 'غرفة بها سرير مفرد بجانب سرير كينج وتكييف' },
  'accommodation/building-sea-view/balcony': { en: 'Wooden balcony with wicker chairs and a low orange sun over the sea', ar: 'شرفة خشبية بها كراسي خيزران والشمس فوق البحر' },
  'accommodation/building-sea-view/beach-view': { en: 'View from the balcony over the beach, the thatched huts and the sea', ar: 'إطلالة من الشرفة على الشاطئ والخوش والبحر' },
  'accommodation/khosha/beachfront': { en: 'Palm-thatched khosha with loungers on the sand', ar: 'خوشة من سعف النخيل بها كراسي استرخاء على الرمال' },
  'accommodation/bungalow-double-triple/exterior': { en: 'Row of raised wooden bungalows with red roofs on the sand, with the sea beside them', ar: 'صف من البنجالو الخشبي المرتفع بأسقف حمراء على الرمال بجانب البحر' },
  'accommodation/bungalow-double-triple/porch': { en: 'Wooden bungalow with a covered porch, carved railing and steps', ar: 'بنجالو خشبي بشرفة مغطاة وسور مشغول وسلم' },
  'accommodation/bungalow-double-triple/twin-wood': { en: 'Wood-panelled room with two single beds and air conditioning', ar: 'غرفة بجدران خشبية بها سريران مفردان وتكييف' },
  'accommodation/bungalow-double-triple/twin-light': { en: 'Light room with two beds, air conditioning and a private bathroom', ar: 'غرفة فاتحة بها سريران وتكييف وحمام خاص' },
  'accommodation/bungalow-double-triple/four-beds': { en: 'Large wood-panelled room with four beds and air conditioning', ar: 'غرفة واسعة بجدران خشبية بها أربعة أسرة وتكييف' },
  'accommodation/bungalow-double-triple/terrace': { en: 'Bungalow terrace over the water, with red Bedouin cushions', ar: 'شرفة البنجالو فوق المياه مباشرة بها قعدة بدوية حمراء' },
  'accommodation/bungalow-double-triple/terrace-sun': { en: 'Wicker chairs on the terrace and a low orange sun over the sea', ar: 'كراسي خيزران على الشرفة والشمس فوق البحر' },
  'accommodation/bungalow-double-triple/bathroom': { en: 'Private bathroom with marble-pattern tiles, a shower, toilet and washbasin', ar: 'حمام خاص ببلاط شكل الرخام به دش وحوض' },
  'accommodation/bungalow-double-triple/exterior-card': { en: 'Row of raised wooden bungalows with red roofs on the sand, with the sea beside them', ar: 'صف من البنجالو الخشبي المرتفع بأسقف حمراء على الرمال بجانب البحر' },
  'about/room-sea-view': { en: 'Low orange sun over the sea, seen from the bed through the wooden windows of a room', ar: 'الشمس فوق البحر من السرير عبر الشبابيك الخشبية للغرفة' },
  'beach/beach-huts': { en: 'Three palm-thatched huts on the beach, a few steps from the sea', ar: 'ثلاث خوش من سعف النخيل على الشاطئ على بعد خطوات من البحر' },
  'beach/beach-experience': { en: 'Wooden loungers in the shade of a thatched roof, facing the sea', ar: 'كراسي خشبية تحت سقف من السعف في مواجهة البحر' },
  'beach/beachfront-sunset': { en: 'Orange sky over the sea from a wooden balcony with a hanging lamp', ar: 'سماء برتقالية فوق البحر من شرفة خشبية بها مصباح معلق' },
  'experiences/nuweiba-panorama': { en: 'The Gulf of Aqaba, its mountains and the camp beach at dawn, seen from a wooden balcony', ar: 'خليج العقبة والجبال وشاطئ الكامب وقت الشروق من شرفة خشبية' },
  'experiences/nuweiba-panorama-mobile': { en: 'The Gulf of Aqaba, its mountains and the camp beach at dawn', ar: 'خليج العقبة والجبال وشاطئ الكامب وقت الشروق' },
  'experiences/3d/beach-days': { en: '3D scene of two wooden loungers under a straw umbrella beside turquoise water', ar: 'مشهد ثلاثي الأبعاد لكرسيين خشبيين تحت شمسية من القش بجانب مياه فيروزية' },
  'experiences/3d/mountain-views': { en: '3D scene of rugged red-brown Sinai mountains with drifting clouds', ar: 'مشهد ثلاثي الأبعاد لجبال سيناء مع سحب متحركة' },
  'experiences/3d/sunrise-sea': { en: '3D scene of a golden sunrise reflected on a calm sea', ar: 'مشهد ثلاثي الأبعاد لشروق ذهبي ينعكس على بحر هادئ' },
  'experiences/3d/camp-restaurant': { en: '3D scene of a thatched wooden beach restaurant lit by lanterns', ar: 'مشهد ثلاثي الأبعاد لمطعم خشبي على الشاطئ بسقف من السعف وإضاءة فوانيس' },
  'experiences/sinai-sunset': { en: 'Layers of mountains under an orange sky', ar: 'طبقات من الجبال تحت سماء برتقالية' },
  'gallery/sunset-terrace': { en: 'Sun low on the horizon behind a wooden terrace post and palm leaves', ar: 'الشمس على الأفق خلف عمود خشبي وسعف نخيل' },
  'gallery/terrace-dusk': { en: 'Covered terrace with two wicker chairs at dusk', ar: 'شرفة مغطاة بها كرسيان من الخيزران وقت الغسق' },
  'gallery/room-yellow': { en: 'Wood-panelled room with a yellow bedspread', ar: 'غرفة بجدران خشبية ومفرش أصفر' },
  'gallery/shoreline': { en: 'Turquoise water meeting a sandy shore', ar: 'مياه فيروزية على شاطئ رملي' },
  'gallery/sunset-sea': { en: 'Sun on the horizon over a dark sea', ar: 'الشمس على الأفق فوق البحر' },
}
/** Photos whose subject is not in the middle when a tile crops them. */
export const tileFocus: Partial<Record<ImageKey, string>> = { 'accommodation/bungalow-double-triple/exterior': 'object-[72%_50%]', 'accommodation/bungalow-double-triple/terrace': 'object-[50%_75%]', 'accommodation/building-sea-view/beds': 'object-[50%_80%]' }
/** `focus` is the part of the photo that stays in view when the hero crops it. */
export const heroSlides: { image: ImageKey; mobile: ImageKey; focus: string }[] = [
  { image: 'hero/hero-sunset', mobile: 'hero/hero-sunset-mobile', focus: 'object-[50%_60%]' },
  { image: 'hero/hero-camp', mobile: 'hero/hero-camp-mobile', focus: 'object-[50%_45%]' },
  { image: 'hero/hero-beachfront', mobile: 'hero/hero-beachfront-mobile', focus: 'object-[50%_72%]' },
]
export const galleryHome: ImageKey[] = ['beach/beachfront-sunset', 'accommodation/building-sea-view/exterior', 'accommodation/bungalow-room/bed', 'accommodation/khosha/beachfront', 'gallery/terrace-dusk', 'gallery/shoreline', 'beach/beach-huts']
export const galleryAll: ImageKey[] = [...galleryHome, 'accommodation/bungalow-double-triple/exterior', 'gallery/sunset-terrace', 'accommodation/building-sea-view/beds', 'beach/beach-experience', 'gallery/room-yellow', 'gallery/sunset-sea', 'accommodation/building-sea-view/beach-view']
