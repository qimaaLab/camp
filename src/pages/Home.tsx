import { Hero } from '../components/Hero'
import { BookingWidget } from '../components/BookingWidget'
import { AccommodationSection, BookingCTA, Reviews } from '../components/sections'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="wrap relative z-10 -mt-[72px] max-w-[1200px]"><BookingWidget /></div>
      <AccommodationSection />
      <Reviews />
      <BookingCTA />
    </>
  )
}
