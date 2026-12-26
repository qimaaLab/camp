import { Hero } from '../components/Hero'
import { BookingWidget } from '../components/BookingWidget'
import { ExperiencesSection } from '../components/ExperiencesSection'
import { AboutSection, AccommodationSection, BeachExperience, BookingCTA, GallerySection, LocationSection, Reviews } from '../components/sections'

/** The homepage shows every section. Each one also has its own page. */
export default function Home() {
  return (
    <>
      <Hero />
      <div className="wrap relative z-10 -mt-[72px] max-md:-mt-11 max-w-[1200px]"><BookingWidget /></div>
      <AboutSection />
      <AccommodationSection />
      <BeachExperience />
      <ExperiencesSection />
      <GallerySection />
      <Reviews />
      <LocationSection />
      <BookingCTA />
    </>
  )
}
