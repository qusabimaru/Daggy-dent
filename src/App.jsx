import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Promo from './components/Promo'
import Advantages from './components/Advantages'
import Services from './components/Services'
import BeforeAfter from './components/BeforeAfter'
import Process from './components/Process'
import Doctors from './components/Doctors'
import Certificates from './components/Certificates'
import Prices from './components/Prices'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'
import WhatsAppButton from './components/WhatsAppButton'
import CookieBanner from './components/CookieBanner'
import ScrollToTop from './components/ScrollToTop'
import NotFound from './components/NotFound'

function useRoute() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return path
}

export default function App() {
  const path = useRoute()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showStickyCTA, setShowStickyCTA] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowStickyCTA(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openBooking = () => setIsModalOpen(true)
  const closeBooking = () => setIsModalOpen(false)

  const isHome = path === '/' || path === '' || path === '/index.html'
  if (!isHome) return <NotFound />

  return (
    <>
      <a href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200]
                   focus:px-4 focus:py-2 focus:bg-accent focus:text-cream focus:rounded-full focus:text-sm">
        Перейти к содержимому
      </a>

      <Header onBooking={openBooking} />

      <main id="main">
        <Hero onBooking={openBooking} />
        <Promo onBooking={openBooking} />
        <Advantages />
        <Services onBooking={openBooking} />
        <BeforeAfter onBooking={openBooking} />
        <Process onBooking={openBooking} />
        <Doctors onBooking={openBooking} />
        <Certificates />
        <Prices onBooking={openBooking} />
        <Reviews />
        <FAQ onBooking={openBooking} />
        <Contacts onBooking={openBooking} />
      </main>

      <Footer onBooking={openBooking} />

      <BookingModal isOpen={isModalOpen} onClose={closeBooking} />
      <WhatsAppButton />
      <ScrollToTop />
      <CookieBanner />

      {/* Mobile sticky CTA */}
      <div className={`fixed bottom-0 inset-x-0 z-30 lg:hidden transition-all duration-300 ${
        showStickyCTA ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      }`}>
        <div className="bg-cream/95 backdrop-blur-md border-t border-cream-3 px-4 py-3 flex gap-2
                        shadow-[0_-2px_12px_rgba(28,28,26,0.08)]">
          <a href="tel:+79120505066"
            className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full
                       border border-cream-3 text-[14px] font-medium text-dark hover:bg-cream-2 transition-colors"
            aria-label="Позвонить">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 1.5C2.5 1.5 1 1.5 1 3s1 4 3.5 6.5S10 13 11.5 13s1.5-1.5 1.5-1.5l-1-2-1.5.5S9.5 10.5 8 9 5 5.5 5 5.5l.5-1.5-2-2.5z"
                stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Позвонить
          </a>
          <button onClick={openBooking} className="flex-1 btn-dark h-12" aria-label="Записаться">
            Записаться
          </button>
        </div>
      </div>
    </>
  )
}
