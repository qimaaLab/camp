# Asset manifest

All files are in `public/assets/`. Each photo has a full-size `.webp` master plus responsive `-<width>.avif` and `-<width>.webp` copies.

**Demo photos:** everything in `experiences/trips/` is stock photography from Unsplash (free for commercial use), added for the owner presentation. Replace it with the camp's own trip photos before launch.

**Photo source:** the hero photos (1672×941, enlarged to 2880px) the About photo and the Bungalow Room, Building Rooms and Bungalow photos were supplied by the client. The rest are interim: each was extracted on its own from the approved design references, cleaned of interface text, and enlarged with Real-ESRGAN. Fine detail is reconstructed, so replace them with the camp's own photos before launch, room photos first.

To replace a photo, export it at the same path and widths, then update its size in `src/content/images.json` and its alt text in `src/content/media.ts`.

## Photographs

| File | Size | Source | Section | Desktop crop | Mobile crop | Alt text (EN) |
|---|---|---|---|---|---|---|
| `hero/hero-sunset.webp` | 2880×1621 | Supplied by client, 26 Dec 2026 | Hero slide 1 | cover, focus 50% 60% | replaced by hero-sunset-mobile | Thatched terrace with wicker chairs above a sandy beach, with a low orange sun over the sea |
| `hero/hero-sunset-mobile.webp` | 965×1621 | Portrait crop of hero-sunset | Hero slide 1, mobile | not used | cover, focus 50% 60% | Thatched terrace with wicker chairs above a sandy beach, with a low orange sun over the sea |
| `hero/hero-camp.webp` | 2880×1621 | Supplied by client, 26 Dec 2026 | Hero slide 2 | cover, focus 50% 45% | replaced by hero-camp-mobile | Wooden rooms with glass fronts and a white two-storey building, with the Sinai mountains behind |
| `hero/hero-camp-mobile.webp` | 965×1621 | Portrait crop of hero-camp | Hero slide 2, mobile | not used | cover, focus 50% 45% | Wooden rooms with glass fronts and a white two-storey building, with the Sinai mountains behind |
| `hero/hero-beachfront.webp` | 2880×1621 | Supplied by client, 26 Dec 2026 | Hero slide 3 | cover, focus 50% 72% | replaced by hero-beachfront-mobile | Straw umbrellas and a row of red-roofed wooden bungalows on the beach |
| `hero/hero-beachfront-mobile.webp` | 965×1621 | Portrait crop of hero-beachfront | Hero slide 3, mobile | not used | cover, focus 50% 72% | Straw umbrellas and a row of red-roofed wooden bungalows on the beach |
| `accommodation/building-sea-view/exterior.webp` | 1671×941 | Supplied by client, 26 Dec 2026 | Building Rooms page, card, gallery | grid tile, cover; card focus 42% 50% | grid tile, cover | Two-storey white building with wooden balconies, a thatched roof and wicker seating outside each room |
| `accommodation/bungalow-double-triple/exterior.webp` | 1656×918 | Supplied by client, 26 Dec 2026 | Bungalow page, gallery | grid tile, cover | same | Row of raised wooden bungalows with red roofs on the sand, with the sea beside them |
| `experiences/sinai-sunset.webp` | 2000×494 | Ref 1 CTA, text removed | Final booking CTA background | cover, focus 60% 30% | same | Layers of mountains under an orange sky |
| `about/room-sea-view.webp` | 1774×887 | Supplied by client, 26 Dec 2026 | About | 16:9, focus 44% 50% | 4:3, focus 44% 50% | Low orange sun over the sea, seen from the bed through the wooden windows of a room |
| `accommodation/bungalow-room/exterior.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Bungalow Room page, card | grid tile, cover; card focus 82% 50% | grid tile, cover | Wooden sea-facing rooms with tall windows and wicker chairs outside, with the Sinai mountains behind |
| `accommodation/bungalow-room/bed.webp` | 1448×1086 | Supplied by client, 26 Dec 2026 | Bungalow Room page, gallery | grid tile, cover | grid tile, cover | Wood-panelled room with a king bed, warm wall lamps and air conditioning |
| `accommodation/bungalow-room/room-sofa.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Bungalow Room page, gallery | grid tile, cover | grid tile, cover | Whole bungalow room with a king bed, a red sofa and a coffee table |
| `accommodation/bungalow-room/bathroom.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Bungalow Room page, gallery | grid tile, cover | grid tile, cover | Wood-panelled private bathroom with a walk-in shower, toilet and washbasin |
| `accommodation/bungalow-room/night.webp` | 1671×941 | Supplied by client, 26 Dec 2026 | Bungalow Room page, gallery | grid tile, cover | grid tile, cover | The room in the evening, with a sloped wooden ceiling, air conditioning and a lantern |
| `accommodation/bungalow-room/beach-view.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Bungalow Room page, gallery | grid tile, cover | grid tile, cover | Thatched huts, loungers and the sea, seen through the room window |
| `accommodation/bungalow-room/sea-view.webp` | 1774×887 | Supplied by client, 26 Dec 2026 | Bungalow Room page, gallery | grid tile, cover | grid tile, cover | Low orange sun over the sea, seen from the bed |
| `accommodation/building-sea-view/king-bed.webp` | 1671×941 | Supplied by client, 26 Dec 2026 | Building Rooms page, gallery | grid tile, cover | grid tile, cover | White room with a king bed, air conditioning and a tall mirror |
| `accommodation/building-sea-view/bathroom.webp` | 1670×941 | Supplied by client, 26 Dec 2026 | Building Rooms page, gallery | grid tile, cover | grid tile, cover | Private bathroom with grey tiles, a toilet, washbasin and mirror |
| `accommodation/building-sea-view/beds.webp` | 1670×941 | Supplied by client, 26 Dec 2026 | Building Rooms page, gallery | grid tile, cover, focus 50% 80% | grid tile, cover | Room with a single bed and a king bed side by side, and air conditioning |
| `accommodation/building-sea-view/balcony.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Building Rooms page, gallery | grid tile, cover | grid tile, cover | Wooden balcony with wicker chairs and a low orange sun over the sea |
| `accommodation/building-sea-view/beach-view.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Building Rooms page, gallery | grid tile, cover | grid tile, cover | View from the balcony over the beach, the thatched huts and the sea |
| `accommodation/bungalow-double-triple/porch.webp` | 1640×918 | Supplied by client, 26 Dec 2026 | Bungalow page | grid tile, cover | same | Wooden bungalow with a covered porch, carved railing and steps |
| `accommodation/bungalow-double-triple/twin-wood.webp` | 1670×942 | Supplied by client, 26 Dec 2026 | Bungalow page | grid tile, cover | same | Wood-panelled room with two single beds and air conditioning |
| `accommodation/bungalow-double-triple/twin-light.webp` | 1670×942 | Supplied by client, 26 Dec 2026 | Bungalow page | grid tile, cover | same | Light room with two beds, air conditioning and a private bathroom |
| `accommodation/bungalow-double-triple/four-beds.webp` | 1671×941 | Supplied by client, 26 Dec 2026 | Bungalow page | grid tile, cover | same | Large wood-panelled room with four beds and air conditioning |
| `accommodation/bungalow-double-triple/terrace.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Bungalow page, Beach Experience | grid tile, cover | same | Bungalow terrace over the water, with red Bedouin cushions |
| `accommodation/bungalow-double-triple/terrace-sun.webp` | 1640×930 | Supplied by client, 26 Dec 2026 | Bungalow page | grid tile, cover | same | Wicker chairs on the terrace and a low orange sun over the sea |
| `accommodation/bungalow-double-triple/bathroom.webp` | 1672×941 | Supplied by client, 26 Dec 2026 | Bungalow page | grid tile, cover | same | Private bathroom with marble-pattern tiles, a shower, toilet and washbasin |
| `accommodation/bungalow-double-triple/exterior-card.webp` | 1336×608 | Crop of exterior | Bungalow card, booking page | cover, focus 82% top | same | Row of raised wooden bungalows with red roofs on the sand, with the sea beside them |
| `experiences/experiences-hero.webp` | 2172×724 | Supplied by client, 26 Dec 2026 | Experiences page hero | cover, focus 100% 30% | same photo, focus 70% 30% | Two hikers above a turquoise bay, with red-brown mountains and a white sailboat at golden hour |
| `experiences/nuweiba-panorama.webp` | 2880×1280 | Supplied by client, 26 Dec 2026 (balcony photo, enlarged) | Explore Nuweiba background | cover, focus 50% 35% | replaced by nuweiba-panorama-mobile | The Gulf of Aqaba, its mountains and the camp beach at dawn, seen from a wooden balcony |
| `experiences/nuweiba-panorama-mobile.webp` | 940×1280 | Crop of nuweiba-panorama | Explore Nuweiba background, mobile | not used | cover | The Gulf of Aqaba, its mountains and the camp beach at dawn |
| `experiences/3d/beach-days.webp` | 512×512 | 3D scene rendered for this project | Explore Nuweiba card, with .mp4 loop | square | square | 3D scene of two wooden loungers under a straw umbrella beside turquoise water |
| `experiences/3d/mountain-views.webp` | 512×512 | 3D scene rendered for this project | Explore Nuweiba card, with .mp4 loop | square | square | 3D scene of rugged red-brown Sinai mountains with drifting clouds |
| `experiences/3d/sunrise-sea.webp` | 512×512 | 3D scene rendered for this project | Explore Nuweiba card, with .mp4 loop | square | square | 3D scene of a golden sunrise reflected on a calm sea |
| `experiences/3d/camp-restaurant.webp` | 512×512 | 3D scene rendered for this project | Explore Nuweiba card, with .mp4 loop. Illustration, not a photo of the restaurant | square | square | 3D scene of a thatched wooden beach restaurant lit by lanterns |
| `accommodation/bungalow/exterior.webp` | 1448×1086 | Supplied by client, 26 Dec 2026 | Bungalow (terrace) page, gallery, card | grid tile, cover | same | Wooden bungalow with a thatched roof, reed walls and a tiled stone terrace, with trees and mountains behind |
| `accommodation/bungalow/single-bed.webp` | 1448×1086 | Supplied by client, 26 Dec 2026 | Bungalow (terrace) page, gallery | grid tile, cover | same | Wood-panelled room with a single bed and air conditioning |
| `accommodation/bungalow/bathroom-door.webp` | 1448×1086 | Supplied by client, 26 Dec 2026 | Bungalow (terrace) page, gallery | grid tile, cover | same | Wood-panelled room with air conditioning and a door to the private bathroom area |
| `accommodation/bungalow/twin.webp` | 1448×1086 | Supplied by client, 26 Dec 2026 | Bungalow (terrace) page, gallery | grid tile, cover | same | Light room with two beds, air conditioning and a private bathroom |
| `accommodation/bungalow/terrace.webp` | 1448×1086 | Supplied by client, 26 Dec 2026 | Bungalow (terrace) page, gallery | grid tile, cover | same | Covered terrace with two chairs in front of the bungalow |
| `accommodation/bungalow/garden.webp` | 1448×1086 | Supplied by client, 26 Dec 2026 | Bungalow (terrace) page, gallery | grid tile, cover | same | Bungalows on stone terraces among green trees in the morning sun |
| `experiences/area/ridge.webp` | 988×494 | Crop of sinai-sunset | Trip pages, background | cover | cover | Dark mountain ridge under an orange sky |
| `experiences/trips/hiking-1.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/9633dHhioC8 | Experiences pages, demo photo until the camp supplies its own | cover | cover | Hiker on a sandy path between tall sandstone cliffs |
| `experiences/trips/hiking-2.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/xXqWVUvf_Gw | Experiences pages, demo photo until the camp supplies its own | cover | cover | Hiker in a canyon as the sun comes over the rocks |
| `experiences/trips/hiking-3.webp` | 1044×587 | Stock photo, Unsplash licence: https://unsplash.com/photos/N64wTMsjnXU | Experiences pages, demo photo until the camp supplies its own | cover | cover | Group walking across the desert below a dark mountain |
| `experiences/trips/hiking-4.webp` | 966×543 | Stock photo, Unsplash licence: https://unsplash.com/photos/VRY-odqNmPY | Experiences pages, demo photo until the camp supplies its own | cover | cover | Layered red canyon walls under a blue sky |
| `experiences/trips/scuba-1.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/7i5HMCGupVw | Experiences pages, demo photo until the camp supplies its own | cover | cover | Two scuba divers beside a school of yellow fish |
| `experiences/trips/scuba-2.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/HYHYGLs-Rp8 | Experiences pages, demo photo until the camp supplies its own | cover | cover | Colorful coral reef under clear water |
| `experiences/trips/scuba-3.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/4cybCXaiB4c | Experiences pages, demo photo until the camp supplies its own | cover | cover | Orange fish around pink and white coral |
| `experiences/trips/scuba-4.webp` | 1128×634 | Stock photo, Unsplash licence: https://unsplash.com/photos/za9MCg787eI | Experiences pages, demo photo until the camp supplies its own | cover | cover | Sea turtle swimming over the reef |
| `experiences/trips/yacht-1.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/A8FmAfEypS0 | Experiences pages, demo photo until the camp supplies its own | cover | cover | White yacht on calm sea in low sunlight |
| `experiences/trips/yacht-2.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/a45yQEUng80 | Experiences pages, demo photo until the camp supplies its own | cover | cover | Motor yacht passing a shallow reef on deep blue water |
| `experiences/trips/yacht-3.webp` | 1254×705 | Stock photo, Unsplash licence: https://unsplash.com/photos/uX6zIMqLSeA | Experiences pages, demo photo until the camp supplies its own | cover | cover | View over the bow of a boat at sunset |
| `experiences/trips/yacht-4.webp` | 1100×618 | Stock photo, Unsplash licence: https://unsplash.com/photos/rzzLUz4OuTQ | Experiences pages, demo photo until the camp supplies its own | cover | cover | Egyptian flag on a boat under a sunset sky |
| `experiences/trips/snorkeling-1.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/4AADxUsnufQ | Experiences pages, demo photo until the camp supplies its own | cover | cover | Snorkeler with a camera beside a coral reef |
| `experiences/trips/snorkeling-2.webp` | 1044×587 | Stock photo, Unsplash licence: https://unsplash.com/photos/KT2ceGEKfS0 | Experiences pages, demo photo until the camp supplies its own | cover | cover | Snorkeler in a mask surrounded by fish |
| `experiences/trips/snorkeling-3.webp` | 1390×780 | Stock photo, Unsplash licence: https://unsplash.com/photos/vHwXbVAGfRU | Experiences pages, demo photo until the camp supplies its own | cover | cover | Snorkeler in a life vest above striped fish |
| `experiences/trips/snorkeling-4.webp` | 1044×587 | Stock photo, Unsplash licence: https://unsplash.com/photos/O5Fr1BZ-aR4 | Experiences pages, demo photo until the camp supplies its own | cover | cover | Swimmer diving toward a turtle over a sandy reef |
| `experiences/trips/safari-1.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/7AEuI07GWaU | Experiences pages, demo photo until the camp supplies its own | cover | cover | Off-road trucks crossing a wide desert plain |
| `experiences/trips/safari-2.webp` | 1044×587 | Stock photo, Unsplash licence: https://unsplash.com/photos/xtc_UGSVyLg | Experiences pages, demo photo until the camp supplies its own | cover | cover | Tire tracks through red sand toward rocky mountains |
| `experiences/trips/safari-3.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/QvNKJZUtwdM | Experiences pages, demo photo until the camp supplies its own | cover | cover | Off-road trucks driving below a large rock mountain |
| `experiences/trips/safari-4.webp` | 1100×619 | Stock photo, Unsplash licence: https://unsplash.com/photos/bs2H7V7ptVc | Experiences pages, demo photo until the camp supplies its own | cover | cover | Pickup truck with striped seats in the desert |
| `experiences/trips/bedouin-1.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/UqdR7VfZVpo | Experiences pages, demo photo until the camp supplies its own | cover | cover | Man in a headscarf tending a campfire at dusk |
| `experiences/trips/bedouin-2.webp` | 1044×587 | Stock photo, Unsplash licence: https://unsplash.com/photos/wsr2lnaEeY0 | Experiences pages, demo photo until the camp supplies its own | cover | cover | Low table with striped cloth and lanterns facing the desert |
| `experiences/trips/bedouin-3.webp` | 1338×753 | Stock photo, Unsplash licence: https://unsplash.com/photos/NvyrDJoCg08 | Experiences pages, demo photo until the camp supplies its own | cover | cover | Coffee being prepared beside an open fire |
| `experiences/trips/bedouin-4.webp` | 1176×662 | Stock photo, Unsplash licence: https://unsplash.com/photos/RIYHbvUVTzg | Experiences pages, demo photo until the camp supplies its own | cover | cover | Desert tents under a purple evening sky |
| `hero/hero-poster.webp` | 1600×901 | From hero-sunset | Poster for a future hero video | cover | cover | – |
| `hero/og-image.jpg` | 1200×630 | From hero-sunset, with the logo | Social sharing | full | full | – |

Arabic alt text is in `src/content/media.ts`.

## Logo (supplied by client, 26 Dec 2026)

Traced from the supplied file to SVG. Shapes and proportions are unchanged. The light version recolours the dark parts white and brightens the gold and teal so the logo reads on dark backgrounds.

| File | Use |
|---|---|
| `brand/sea-view-logo.svg` / `.png` | Original colours, light backgrounds |
| `brand/sea-view-logo-light.svg` / `.png` | Dark backgrounds. Used in the header and footer |
| `brand/sea-view-logo-mono-ivory.svg` | One colour, on dark |
| `brand/sea-view-logo-mono-teal.svg` | One colour, on light |
| `brand/sea-view-mark.svg`, `sea-view-mark-light.svg` | Symbol without the text |
| `brand/favicon.svg`, `favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Browser and device icons |

## Motion layers

`experiences/cloud-1.webp`, `cloud-2.webp`: seamless transparent cloud strips generated for this project. The scenes in `experiences/3d/` load a silent loop (`.mp4`) only when the section is near the screen.

## 3D icons (supplied by client, 26 Dec 2026)

Transparent background, 710×670 PNG master and 360×340 WebP for the site: `icons-3d/beachfront`, `icons-3d/sea-mountain-views`, `icons-3d/all-facilities` in the About section; `icons-3d/beach-access`, `icons-3d/food-drinks`, `icons-3d/camp-vibes`, `icons-3d/sea-views` in Beach Experience. Supplied by the client.

## Icons (drawn for this project, SVG, 48×48 grid)

`air-conditioning.svg`, `bathroom.svg`, `beachfront.svg`, `booking.svg`, `campfire.svg`, `food.svg`, `guests.svg`, `location.svg`, `mountains.svg`, `palm.svg`, `snorkeling.svg`, `stay.svg`, `sunrise.svg`, `umbrella.svg`, `water-heater.svg`
