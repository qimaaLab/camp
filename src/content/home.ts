import type { ImageKey } from './media'
import { rooms } from './rooms'
import { trips } from './trips'
import { aboutFeatures, beachFeatures, experiences, reviews, type Feature } from './site'

/**
 * What the homepage shows. These lists are fixed on purpose: anything added to the rooms, experiences,
 * gallery, about features or reviews appears on its own page only. Edit a list here to change the homepage.
 */
const show = {
  rooms: ['bungalow-room', 'building-sea-view', 'bungalow', 'bungalow-double-triple'],
  about: ['Beachfront', 'Sea & Mountain Views', 'All Facilities'],
  beach: ['Beach Access', 'Food & Drinks', 'Camp Vibes', 'Sea Views'],
  experiences: ['Beach Days', 'Mountain Views', 'Sunrise Over the Sea', 'Camp Restaurant'],
  /** `focus` is the part of the photo kept in view on the tall card. */
  trips: [
    { slug: 'hiking-canyons', focus: 'object-[50%_50%]' },
    { slug: 'scuba-diving', focus: 'object-[72%_50%]' },
    { slug: 'desert-safari', focus: 'object-[78%_50%]' },
    { slug: 'bedouin-night', focus: 'object-[56%_50%]' },
  ],
  reviews: ['AasemS1', 'Google Maps visitor'],
}

function pick<T>(items: T[], keys: string[], key: (item: T) => string): T[] {
  return keys.flatMap((k) => items.find((i) => key(i) === k) ?? [])
}
const label = (f: Feature) => f.label.en

export const home = {
  rooms: pick(rooms, show.rooms, (r) => r.slug),
  about: pick(aboutFeatures, show.about, label),
  beach: pick(beachFeatures, show.beach, label),
  experiences: pick(experiences, show.experiences, label),
  trips: show.trips.flatMap(({ slug, focus }) => { const trip = trips.find((x) => x.slug === slug); return trip ? [{ trip, focus }] : [] }),
  reviews: pick(reviews, show.reviews, (r) => r.name.en),
}

/** Seven room photos. */
export const galleryHome: ImageKey[] = ['accommodation/building-sea-view/balcony', 'accommodation/building-sea-view/exterior', 'accommodation/bungalow-room/bed', 'accommodation/bungalow/exterior', 'accommodation/bungalow-double-triple/porch', 'accommodation/bungalow-room/beach-view', 'accommodation/building-sea-view/beach-view']
