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

## Bookings

- Requests are saved in the Supabase table `booking_requests`. Visitors can add a request but cannot read any.
- Enter the number of rooms of each type in `room_types.units` to turn on live availability. While it is empty, the site says "Availability on request".
- Set a request's `status` to `confirmed` to take those rooms off sale for those nights.
- Nobody is notified of a new request yet. Someone has to check the table.

## Before launch

- [ ] Replace the interim photos with the camp's own (see `docs/ASSETS.md`)
- [ ] Confirm activities, bungalow capacity and room counts
- [ ] Add a notification for new booking requests
- [ ] Have the owner approve the Privacy and Terms pages, including the cancellation policy
- [ ] Set `VITE_SITE_URL`
