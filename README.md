# Sea View Camp – Nuweiba

Website in English and Arabic. React, TypeScript, Vite and Tailwind CSS, prerendered to static HTML, with Supabase for booking requests.

```bash
npm install
npm run dev        # local development
npm test           # booking date rules
npm run build      # static site in dist/
```

Host `dist/` on any static host that serves `folder/index.html` and `404.html`. Set `VITE_SITE_URL` at build time once the domain is known. Until then every page is `noindex`, with no canonical URLs or sitemap.

## Where to change things

| What | File |
|---|---|
| Phone, address, map, social links, video, features, reviews | `src/content/site.ts` |
| Rooms | `src/content/rooms.ts` |
| All interface text, EN and AR | `src/content/ui.ts` |
| Photos and alt text | `src/content/media.ts`, `docs/ASSETS.md` |
| Colours and type | `src/index.css` |

Features marked `confirmed: false` never appear on the site. Set them to `true` once the owner confirms them. Video buttons appear only after a file is set in `site.video`.

## Booking journey

The homepage shows a fixed selection set in `src/content/home.ts`. New rooms, experiences, photos and reviews appear on their own pages only.

Home or Stay search → room page → Request Booking form → request received. One shared state (`src/lib/booking.tsx`) carries the search, meal choice and contact details through every step.

- **Prices, meal plans, fees and policies:** `src/content/pricing.ts`. Nights up to 28 Feb 2027 are priced. Later nights, meal plans, fees and policies are empty until the owner supplies them, and show as "Price on request". Rates can differ by weekday or date range. A total appears only when every part of it is known.
- **Child ages:** set `policy.askChildAges` to `true` once child prices depend on age.
- **Capacity rules:** `capacity` in `src/content/rooms.ts`. Children count as guests.
- **Requests:** saved in the Supabase table `booking_requests`. Visitors can add a request but cannot read any. Nobody is notified yet, so someone has to check the table.
- **Availability:** `useAvailability` in `src/lib/useStay.ts` is the only source, so a PMS can replace it there. It now reads `room_types.units`; while that is empty the site says "Availability on request". Set a request's `status` to `confirmed` to take its rooms off sale.

## Before launch

- [ ] Replace the interim photos with the camp's own (see `docs/ASSETS.md`)
- [ ] Confirm activities, bungalow capacity and room counts
- [ ] Add a notification for new booking requests
- [ ] Have the owner approve the Privacy and Terms pages, including the cancellation policy
- [ ] Set `VITE_SITE_URL`
