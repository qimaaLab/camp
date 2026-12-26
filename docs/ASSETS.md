# Asset manifest

All files are in `public/assets/`. Each photo has a full-size `.webp` master plus responsive `-<width>.avif` and `-<width>.webp` copies.

**Photo source:** none of these are original client photographs. Each was extracted on its own from the approved design references, cleaned of interface text, and enlarged with Real-ESRGAN. Fine detail is reconstructed, so treat them as interim and replace them with the camp's own photos before launch, room photos first.

To replace a photo, export it at the same path and widths, then update its size in `src/content/images.json` and its alt text in `src/content/media.ts`.

## Photographs

| File | Size | Source | Section | Desktop crop | Mobile crop | Alt text (EN) |
|---|---|---|---|---|---|---|
| `hero/hero-sunset.webp` | 2880×1376 | Ref 1 hero, interface text removed | Hero slide 1 | cover, focus 70% 40% | replaced by hero-sunset-mobile | Low sun over the sea and mountains, seen from a wooden terrace with wicker chairs |
| `hero/hero-sunset-mobile.webp` | 1202×1948 | Portrait crop of hero-sunset | Hero slide 1, mobile | not used | full frame, cover | Low sun over the sea and mountains, seen from a wooden terrace |
| `hero/hero-deck.webp` | 2160×1009 | Ref 7 hero, right side | Hero slide 2 | cover, focus 60% 40% | cover, focus 60% 40% | Wooden deck facing the sea, with palm-thatched beach shades below |
| `hero/hero-beach.webp` | 2160×832 | Ref 2 beach photo, button removed | Hero slide 3 | cover, focus 78% 60% | cover, focus 78% 60% | Palm-thatched huts on a sandy beach by a blue sea |
| `accommodation/bungalow-room-c/interior.webp` | 1400×793 | Ref 4 photo strip | Bungalow Room C card and page, gallery | card: top 80%; page 3:2 | card: top 80%; page 3:2 | Wood-panelled bedroom with a king bed, wall lamps and air conditioning |
| `accommodation/building-sea-view/exterior.webp` | 1400×686 | Ref 4 photo strip | Building Rooms card and page, gallery | card: top 80%; page 3:2 | same | Two-storey white building with wooden balconies |
| `accommodation/khosha/beachfront.webp` | 1400×1125 | Ref 1 beach photo, right hut | Khosha card and page, gallery | card: top 80%; page 3:2 | same | Palm-thatched khosha with loungers on the sand |
| `accommodation/bungalow-double-triple/exterior.webp` | 1400×798 | Ref 4 photo strip | Bungalow card and page, gallery | card: top 80%; page 3:2 | same | Raised wooden bungalow with a covered porch and steps |
| `beach/beach-huts.webp` | 2160×832 | Ref 2 beach photo, button removed | About, room pages, gallery | 16:9, focus 70% 50% | 4:3, focus 70% 50% | Three palm-thatched huts on the beach, a few steps from the sea |
| `beach/beach-experience.webp` | 1400×771 | Ref 1 Beach Experience | Beach Experience, room pages, gallery | 16:10 | 16:10 | Wooden loungers in the shade of a thatched roof, facing the sea |
| `beach/beachfront-sunset.webp` | 1920×1345 | Ref 3 hero, right side | Gallery lead photo, room pages | 2x2 tile | 2x2 tile | Orange sky over the sea from a wooden balcony with a hanging lamp |
| `experiences/sinai-mountains.webp` | 2000×542 | Ref 1 Experiences, cards removed | Experiences background | cover, focus 20% 50% | same | Mountains beside the sea at dusk |
| `experiences/sinai-sunset.webp` | 2000×494 | Ref 1 CTA, text removed | Final booking CTA background | cover, focus 60% 30% | same | Layers of mountains under an orange sky |
| `gallery/sunset-terrace.webp` | 1600×1231 | Ref 4 hero, right side | Gallery | grid tile, cover | grid tile, cover | Sun low on the horizon behind a wooden terrace post and palm leaves |
| `gallery/terrace-dusk.webp` | 1400×636 | Ref 8 image assets | Gallery | grid tile, cover | grid tile, cover | Covered terrace with two wicker chairs at dusk |
| `gallery/room-white.webp` | 1400×728 | Ref 4 photo strip | Gallery | grid tile, cover | grid tile, cover | White room with a double bed, a mirror and air conditioning |
| `gallery/room-yellow.webp` | 1200×934 | Ref 8 image assets | Gallery | grid tile, cover | grid tile, cover | Wood-panelled room with a yellow bedspread |
| `gallery/bathroom.webp` | 1200×450 | Ref 4 photo strip | Gallery | grid tile, cover | grid tile, cover | Bathroom with a shower, toilet and washbasin |
| `gallery/shoreline.webp` | 1200×748 | Ref 8 image assets | Gallery | grid tile, cover | grid tile, cover | Turquoise water meeting a sandy shore |
| `gallery/sunset-sea.webp` | 1200×786 | Ref 8 image assets | Gallery | grid tile, cover | grid tile, cover | Sun on the horizon over a dark sea |
| `hero/hero-poster.webp` | 1600×764 | From hero-sunset | Poster for a future hero video | cover | cover | – |
| `hero/og-image.jpg` | 1200×630 | From hero-sunset | Social sharing | full | full | – |

Arabic alt text is in `src/content/media.ts`.

## Logo (original uploaded badge)

The background was removed and the file enlarged from 443×451. Shapes, colours and proportions are unchanged.

| File | Use |
|---|---|
| `brand/sea-view-logo.png` / `.webp` | Light backgrounds |
| `brand/sea-view-logo-light.png` / `.webp` | Dark backgrounds: original badge with a thin ivory outline. Used in the header and footer |
| `brand/sea-view-logo-mono-ivory.png` | One colour, on dark |
| `brand/sea-view-logo-mono-teal.png` | One colour, on light |
| `brand/favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Browser and device icons |

## Icons (drawn for this project, SVG, 48×48 grid)

`air-conditioning.svg`, `bathroom.svg`, `beachfront.svg`, `booking.svg`, `campfire.svg`, `food.svg`, `guests.svg`, `location.svg`, `mountains.svg`, `palm.svg`, `snorkeling.svg`, `stay.svg`, `sunrise.svg`, `umbrella.svg`, `water-heater.svg`
