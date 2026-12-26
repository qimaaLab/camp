import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BottomNav } from './components/BottomNav'
import { Header } from './components/Header'
import { Footer } from './components/sections'
import { BookingProvider } from './lib/booking'
import { useI18n } from './lib/i18n'
import { RoomsProvider } from './lib/rooms'
import { getMeta } from './lib/meta'
import Home from './pages/Home'
import { RoomPage } from './pages/RoomPage'
import { Stay } from './pages/Stay'
import { TripPage, TripsPage } from './pages/Trips'
import { AboutPage, ContactPage, GalleryPage, Legal, NotFound, ReviewsPage } from './pages/inner'

function useNavigationEffects() {
  const { pathname, hash } = useLocation()
  const { lang } = useI18n()
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    const m = getMeta(pathname)
    document.title = m.title
    document.querySelector('meta[name=description]')?.setAttribute('content', m.description)
    document.querySelector('link[rel=canonical]')?.setAttribute('href', m.canonical)
  }, [pathname, lang])
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

function GoTo({ path }: { path: string }) {
  const { to } = useI18n()
  return <Navigate to={to(path)} replace />
}

const routes = (
  <>
    <Route index element={<Home />} />
    <Route path="stay" element={<Stay />} />
    <Route path="stay/:slug" element={<RoomPage />} />
    <Route path="home" element={<GoTo path="/" />} />
    <Route path="experiences" element={<TripsPage />} />
    <Route path="experiences/:slug" element={<TripPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="gallery" element={<GalleryPage />} />
    <Route path="reviews" element={<ReviewsPage />} />
    <Route path="book" element={<GoTo path="/stay" />} />
    <Route path="privacy" element={<Legal kind="privacy" />} />
    <Route path="terms" element={<Legal kind="terms" />} />
    <Route path="*" element={<NotFound />} />
  </>
)

export default function App() {
  const { t, lang } = useI18n()
  useNavigationEffects()
  return (
    <RoomsProvider><BookingProvider>
      <div lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="btn-sun fixed start-4 -top-20 z-50 focus:top-4">{t.skip}</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none"><Routes><Route path="/">{routes}</Route><Route path="/ar">{routes}</Route></Routes></main>
        <Footer />
        <BottomNav />
      </div>
    </BookingProvider></RoomsProvider>
  )
}
