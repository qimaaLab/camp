import type { L } from './site'
import manifest from './images.json'

export type ImageKey = keyof typeof manifest
export const alt: Record<ImageKey, L> = {
  'experiences/area/peaks': { en: 'Rocky Sinai mountains under a clear sky behind the camp', ar: 'جبال سيناء الصخرية تحت سماء صافية خلف الكامب' },
  'experiences/area/mountains': { en: 'Sinai mountains behind the camp, with thatched shelters on the sand', ar: 'جبال سيناء خلف الكامب ومظلات من السعف على الرمال' },
  'experiences/area/sea': { en: 'Teal sea and sandy beach at sunset, with mountains across the water', ar: 'بحر أزرق وشاطئ رملي وقت الغروب وجبال على الجانب الآخر' },
  'experiences/area/waves': { en: 'Small waves reaching the beach in warm evening light', ar: 'أمواج صغيرة تصل إلى الشاطئ في ضوء المساء' },
  'experiences/area/beach': { en: 'Row of straw umbrellas and loungers on the beach beside a blue sea', ar: 'صف من مظلات القش والكراسي على الشاطئ أمام بحر أزرق' },
  'experiences/area/ridge': { en: 'Dark mountain ridge under an orange sky', ar: 'سلسلة جبال داكنة تحت سماء برتقالية' },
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
  'accommodation/bungalow/exterior': { en: 'Wooden bungalow with a thatched roof, reed walls and a tiled stone terrace, with trees and mountains behind', ar: 'بنجالو خشبي بسقف من البوص وتراس مبلّط على قاعدة حجرية وخلفه أشجار وجبال' },
  'accommodation/bungalow/single-bed': { en: 'Wood-panelled room with a single bed and air conditioning', ar: 'غرفة بجدران خشبية بها سرير مفرد وتكييف' },
  'accommodation/bungalow/bathroom-door': { en: 'Wood-panelled room with air conditioning and a door to the private bathroom area', ar: 'غرفة بجدران خشبية وتكييف وباب يؤدي إلى الحمام الخاص' },
  'accommodation/bungalow/twin': { en: 'Light room with two beds, air conditioning and a private bathroom', ar: 'غرفة فاتحة بها سريران وتكييف وحمام خاص' },
  'accommodation/bungalow/terrace': { en: 'Covered terrace with two chairs in front of the bungalow', ar: 'تراس مغطى أمام البنجالو به كرسيان' },
  'accommodation/bungalow/garden': { en: 'Bungalows on stone terraces among green trees in the morning sun', ar: 'بنجالوهات على قواعد حجرية بين أشجار خضراء في شمس الصباح' },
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
  'experiences/nuweiba-panorama': { en: 'The Gulf of Aqaba, its mountains and the camp beach at dawn, seen from a wooden balcony', ar: 'خليج العقبة والجبال وشاطئ الكامب وقت الشروق من شرفة خشبية' },
  'experiences/nuweiba-panorama-mobile': { en: 'The Gulf of Aqaba, its mountains and the camp beach at dawn', ar: 'خليج العقبة والجبال وشاطئ الكامب وقت الشروق' },
  'experiences/3d/beach-days': { en: '3D scene of two wooden loungers under a straw umbrella beside turquoise water', ar: 'مشهد ثلاثي الأبعاد لكرسيين خشبيين تحت شمسية من القش بجانب مياه فيروزية' },
  'experiences/3d/mountain-views': { en: '3D scene of rugged red-brown Sinai mountains with drifting clouds', ar: 'مشهد ثلاثي الأبعاد لجبال سيناء مع سحب متحركة' },
  'experiences/3d/sunrise-sea': { en: '3D scene of a golden sunrise reflected on a calm sea', ar: 'مشهد ثلاثي الأبعاد لشروق ذهبي ينعكس على بحر هادئ' },
  'experiences/3d/camp-restaurant': { en: '3D scene of a thatched wooden beach restaurant lit by lanterns', ar: 'مشهد ثلاثي الأبعاد لمطعم خشبي على الشاطئ بسقف من السعف وإضاءة فوانيس' },
  'experiences/sinai-sunset': { en: 'Layers of mountains under an orange sky', ar: 'طبقات من الجبال تحت سماء برتقالية' },
}
/** Photos whose subject is not in the middle when a tile crops them. */
export const tileFocus: Partial<Record<ImageKey, string>> = { 'accommodation/bungalow/twin': 'object-[50%_72%]', 'accommodation/bungalow/terrace': 'object-[50%_68%]', 'accommodation/bungalow/garden': 'object-[50%_55%]', 'accommodation/bungalow-double-triple/exterior': 'object-[72%_50%]', 'accommodation/bungalow-double-triple/terrace': 'object-[50%_75%]', 'accommodation/building-sea-view/beds': 'object-[50%_80%]' }
/** `focus` is the part of the photo that stays in view when the hero crops it. */
export const heroSlides: { image: ImageKey; mobile: ImageKey; focus: string }[] = [
  { image: 'hero/hero-sunset', mobile: 'hero/hero-sunset-mobile', focus: 'object-[50%_60%]' },
  { image: 'hero/hero-camp', mobile: 'hero/hero-camp-mobile', focus: 'object-[50%_45%]' },
  { image: 'hero/hero-beachfront', mobile: 'hero/hero-beachfront-mobile', focus: 'object-[50%_72%]' },
]
/** The gallery page shows every room photo automatically. Add any other camp photo here to show it at the end. */
export const galleryExtra: ImageKey[] = []
