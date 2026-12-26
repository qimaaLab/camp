import type { L } from './site'

export interface Room {
  slug: string
  name: L
  /** Extra words for the page title when two stays share a name. */
  seo?: L
  subtitle: L
  /** Guests per room. null = owner has not confirmed it. */
  capacity: number | null
  line1: { icon: string; text: L }
  line2: { icon: string; text: L }
  amenities: { icon: string; text: L }[]
  intro: L
  image: string
  /** Tighter crop of the main photo for cards, where the text covers the lower half. */
  cardImage?: string
  /** Part of the card photo to keep when a card crops it. */
  focus?: string
  /** Two photos show beside the main one. Five to seven fill the photo grid with a lightbox. */
  more: string[]
  /** Set true only where the inventory really has one. */
  miniBar: boolean
}

const bath = { icon: 'bathroom', text: { en: 'Private Bathroom', ar: 'حمام خاص' } }
const ac = { icon: 'air-conditioning', text: { en: 'Air Conditioning', ar: 'تكييف' } }
const heater = { icon: 'water-heater', text: { en: 'Water Heater', ar: 'سخان مياه' } }
const sea = { en: 'Sea View', ar: 'إطلالة على البحر' }

export const rooms: Room[] = [
  {
    slug: 'bungalow-room', capacity: 4, miniBar: false,
    name: { en: 'Bungalow Room', ar: 'غرفة بنجالو' }, subtitle: sea,
    line1: { icon: 'guests', text: { en: 'Up to 4 Guests', ar: 'حتى 4 أفراد' } },
    line2: { icon: 'stay', text: { en: 'King Bed + Sofa Bed', ar: 'سرير كينج + كنبة سرير' } },
    amenities: [bath, ac, heater],
    intro: {
      en: 'A sea view bungalow room for up to four guests, with a king bed and a sofa bed. Suited to families and small groups who want to stay together.',
      ar: 'غرفة بنجالو بإطلالة على البحر تتسع لأربعة أفراد، بها سرير كينج وكنبة سرير. مناسبة للعائلات والمجموعات الصغيرة.',
    },
    image: 'accommodation/bungalow-room/exterior', focus: 'object-[82%_50%]', more: ['accommodation/bungalow-room/bed', 'accommodation/bungalow-room/room-sofa', 'accommodation/bungalow-room/bathroom', 'accommodation/bungalow-room/night', 'accommodation/bungalow-room/beach-view', 'accommodation/bungalow-room/sea-view'],
  },
  {
    slug: 'building-sea-view', capacity: 3, miniBar: false,
    name: { en: 'Building Rooms', ar: 'غرف المبنى' }, subtitle: sea,
    line1: { icon: 'guests', text: { en: 'Up to 3 Guests', ar: 'حتى 3 أفراد' } },
    line2: { icon: 'stay', text: { en: 'King Bed + Single Bed', ar: 'سرير كينج + سرير مفرد' } },
    amenities: [bath, ac, heater],
    intro: {
      en: 'Sea view rooms in the camp building for up to three guests, each with a king bed and a single bed.',
      ar: 'غرف بإطلالة على البحر داخل مبنى الكامب تتسع لثلاثة أفراد، بكل غرفة سرير كينج وسرير مفرد.',
    },
    image: 'accommodation/building-sea-view/exterior', focus: 'object-[42%_50%]', more: ['accommodation/building-sea-view/king-bed', 'accommodation/building-sea-view/bathroom', 'accommodation/building-sea-view/beds', 'accommodation/building-sea-view/balcony', 'accommodation/building-sea-view/beach-view'],
  },
  {
    slug: 'bungalow', capacity: 3, miniBar: false, seo: { en: 'with Terrace', ar: 'بتراس' },
    name: { en: 'Bungalow', ar: 'بنجالو' }, subtitle: sea,
    line1: { icon: 'guests', text: { en: 'Double & Triple', ar: 'مزدوج وثلاثي' } },
    line2: { icon: 'stay', text: { en: 'Private Bathroom • AC', ar: 'حمام خاص • تكييف' } },
    amenities: [bath, ac],
    intro: {
      en: 'A wooden bungalow with its own covered terrace, available as a double or a triple, with a private bathroom and air conditioning.',
      ar: 'بنجالو خشبي بتراس مغطى خاص، متاح كغرفة مزدوجة أو ثلاثية، بحمام خاص وتكييف.',
    },
    image: 'accommodation/bungalow/exterior', focus: 'object-[50%_22%]', more: ['accommodation/bungalow/single-bed', 'accommodation/bungalow/bathroom-door', 'accommodation/bungalow/twin', 'accommodation/bungalow/terrace', 'accommodation/bungalow/garden'],
  },
  {
    slug: 'bungalow-double-triple', capacity: 3, miniBar: false,
    name: { en: 'Bungalow', ar: 'بنجالو' }, subtitle: sea,
    line1: { icon: 'guests', text: { en: 'Double & Triple', ar: 'مزدوج وثلاثي' } },
    line2: { icon: 'stay', text: { en: 'Private Bathroom • AC', ar: 'حمام خاص • تكييف' } },
    amenities: [bath, ac],
    intro: {
      en: 'A sea view wooden bungalow, available as a double or a triple, with its own bathroom and air conditioning.',
      ar: 'بنجالو خشبي بإطلالة على البحر، متاح كغرفة مزدوجة أو ثلاثية، بحمام خاص وتكييف.',
    },
    image: 'accommodation/bungalow-double-triple/exterior', cardImage: 'accommodation/bungalow-double-triple/exterior-card', focus: 'object-[82%_0%]', more: ['accommodation/bungalow-double-triple/porch', 'accommodation/bungalow-double-triple/twin-wood', 'accommodation/bungalow-double-triple/twin-light', 'accommodation/bungalow-double-triple/four-beds', 'accommodation/bungalow-double-triple/terrace', 'accommodation/bungalow-double-triple/terrace-sun', 'accommodation/bungalow-double-triple/bathroom'],
  },
]
