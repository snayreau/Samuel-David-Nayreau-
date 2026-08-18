import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Footer, IntroLoader, Nav, TransitionCtx } from './components.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Experience from './pages/Experience.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Ventures from './pages/Ventures.jsx'

// Per-route title and description — an SPA otherwise shares one title
// across every page, which weakens search results and browser history.
const PAGE_META = {
  '/': {
    title: 'Samuel-David Nayreau — Innovation & Transformation Leader | Liberia',
    description:
      'Innovation and transformation leader in Monrovia, Liberia — startup program design, business strategy, digital transformation, and ecosystem partnerships.',
  },
  '/services': {
    title: 'Services — Innovation Programs & Strategy | Samuel-David Nayreau',
    description:
      'Innovation programs, business strategy, digital transformation, project management, partnerships, technology, training, governance, M&E, and advocacy.',
  },
  '/experience': {
    title: 'Experience — Orange, Global Shapers, AIESEC | Samuel-David Nayreau',
    description:
      'Experience across Orange Digital Center Liberia, PSI, Ecovironment, the WEF Global Shapers, AIESEC, TEDxSinkor, and The Carter Center.',
  },
  '/ventures': {
    title: 'Ventures — AquaGuard, Katalyst, OpenSource | Samuel-David Nayreau',
    description:
      'Three founded ventures: AquaGuard LLC (Tech-for-Impact winner in sustainable water), Katalyst Consulting Services, and OpenSource Team Liberia.',
  },
  '/about': {
    title: 'About — Social Entrepreneur & Technologist | Samuel-David Nayreau',
    description:
      'The story, timeline, education, and certifications behind Samuel-David Nayreau — social entrepreneur, Google Cloud certified architect, MBA candidate.',
  },
  '/contact': {
    title: 'Contact — Consulting & Collaboration | Samuel-David Nayreau',
    description:
      'Get in touch about consulting mandates, growth assignments, partnerships, and leadership roles in digital transformation and business strategy.',
  },
}

// Each destination gets its own transition choreography.
const TRANSITIONS = {
  '/': 'veil',
  '/services': 'shutter',
  '/experience': 'sweep',
  '/ventures': 'iris',
  '/about': 'doors',
  '/contact': 'rise',
}

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [intro, setIntro] = useState(true)
  const [veil, setVeil] = useState(null)
  const [exiting, setExiting] = useState(false)
  const veilTimers = useRef([])

  // The intro plays once per full page load, then unmounts.
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 3400)
    return () => clearTimeout(t)
  }, [])

  // Stop the browser restoring the previous page's scroll offset — otherwise
  // a new page can land mid-way down.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // New page always starts at the top.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  // Keep the document title and description in step with the route.
  useEffect(() => {
    const meta = PAGE_META[location.pathname] || PAGE_META['/']
    document.title = meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description)
  }, [location.pathname])

  useEffect(() => () => veilTimers.current.forEach(clearTimeout), [])

  // Veil transition: the old page eases back, a soft dark sweep carries
  // the viewer to the new page.
  const go = (to) => {
    if (to === location.pathname || veil) return
    setVeil(TRANSITIONS[to] || 'veil')
    setExiting(true)
    veilTimers.current.push(
      setTimeout(() => {
        setExiting(false)
        navigate(to)
      }, 620),
      setTimeout(() => setVeil(null), 1450),
    )
  }

  return (
    <TransitionCtx.Provider value={{ go }}>
      {intro && <IntroLoader />}
      {veil && (
        <div className={`tx tx-${veil}`} aria-hidden="true">
          <span className="tx-panel" />
          <span className="tx-panel" />
          <span className="tx-panel" />
          <span className="tx-panel" />
          <span className="tx-panel" />
        </div>
      )}
      <Nav />
      {/* Keying by pathname replays the curtain + entrance on navigation. */}
      <main className="page" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/ventures" element={<Ventures />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </main>
    </TransitionCtx.Provider>
  )
}
