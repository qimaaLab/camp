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

## Deployment

Every push to `main` goes live by itself:

- **Site:** Cloudflare Pages project `seacamp` runs `npm run build` and publishes `dist/` at https://seacamp.qimmalab.com.
- **Database:** Supabase applies new files in `supabase/migrations/` to production. Each file's timestamp must match the version recorded in Supabase. After applying a migration directly through a tool or the dashboard, name its file with that recorded version, or the next deploy fails.

`VITE_SITE_URL` is not set while this is a preview address, so search engines do not index it.

## Before launch

- [ ] Replace the interim photos with the camp's own (see `docs/ASSETS.md`)
- [ ] Confirm activities, bungalow capacity and room counts
- [ ] Add a notification for new booking requests
- [ ] Have the owner approve the Privacy and Terms pages, including the cancellation policy
- [ ] Set `VITE_SITE_URL`

## Trips (Experiences page)

Trip data lives in `src/content/trips.ts`; the page text in `src/content/tripText.ts`. The client confirmed all six trips on 26 Dec 2026; their prices, times, rules and photos are still missing. A new trip starts as `proposed`: the public build hides it, and `VITE_SHOW_DRAFTS=1` previews it. Never set that on the public site.

To publish a trip after the owner confirms it:

1. Fill its fields in `trips.ts` and add its photos. Leave unknown fields empty: they show "To be confirmed".
2. Set `status: 'confirmed'`.
3. In Supabase, set `active = true` for its slug in `experiences`. Requests are refused until then.

Requests go to `experience_requests`, apart from `booking_requests`. `booking_request_id` can link the two later.

## Staff panel (`/admin/`)

A separate page for camp staff, in English and Arabic: dashboard, requests, reservations, room calendar, accommodation, rates and meal plans. It is built with the site and hosted with it. The public page does not load its code.

**First login**
1. Invite the email in the SQL editor: `insert into private.staff_invites (email, name, role) values ('owner@example.com', 'Name', 'owner');` (lower case).
2. In Supabase, open Authentication → Users → Add user, enter that email and a password, and keep "Auto Confirm User" on. The account gets its role by itself.
3. For reception staff use the role `reception`: they handle requests and reservations but cannot change rooms or prices.
4. In Authentication → Sign In / Providers, turn off new user sign-ups. An account without a `staff` row sees nothing either way.

**Before the first booking** the owner adds each real room under Accommodation → Rooms. Until then the site shows "Availability on request".

**How it works**
- Confirming a stay request creates one reservation per room. The database refuses two live reservations on one room for the same night.
- Publishing accommodation changes updates the public site in the visitor's browser. The text search engines read is refreshed at the next build.
- `src/content/*` stays the fallback if the database can't be reached.
- `VITE_ADMIN_DEMO=1` builds the panel with invented data in memory. Never set it on the live site.

## WhatsApp requests

Sending a stay or trip request saves it for the admin panel and opens WhatsApp with the details typed in. The guest presses Send there. The number is `site.whatsapp` in `src/content/site.ts`; `null` turns this off.
