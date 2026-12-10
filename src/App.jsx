import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { DUR, EASE } from './motion/motion.js'
import Intro from './motion/Intro.jsx'
import PageTransition from './motion/PageTransition.jsx'
import Header from './components/Header'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer'
import WelcomeIntro from './components/WelcomeIntro'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const Industries = lazy(() => import('./pages/Industries.jsx'))
const SugarIndustry = lazy(() => import('./pages/SugarIndustry.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
  const { pathname } = useLocation()
  const [welcomeOpen, setWelcomeOpen] = useState(
    () => window.sessionStorage.getItem('electcare-welcome-entered') !== 'true',
  )

  useEffect(() => {
    if (!welcomeOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [welcomeOpen])

  const enterWebsite = () => {
    window.sessionStorage.setItem('electcare-welcome-entered', 'true')
    setWelcomeOpen(false)
  }

  return (
    <>
      <style>{`:root{--motion-fast:${DUR.fast}s;--motion-base:${DUR.base}s;--motion-slow:${DUR.slow}s;--motion-ease:cubic-bezier(${EASE.join(',')})}`}</style>
      <Intro />
      <div className="flex min-h-screen flex-col" inert={welcomeOpen}>
        <Header />
        <main className={`flex-1${pathname !== '/' && pathname !== '/contact' ? ' app-main--offset' : ''}`}>
          <PageTransition>
            <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/industries" element={<Industries />} />
                <Route path="/sugarindustry" element={<SugarIndustry />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </main>
        <Footer />
        <WhatsAppFloat />
        <ScrollProgress />
        <BackToTop />
      </div>
      <AnimatePresence>
        {welcomeOpen && <WelcomeIntro key="welcome" onEnter={enterWebsite} />}
      </AnimatePresence>
    </>
  )
}

export default App
