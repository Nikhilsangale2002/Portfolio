import { useEffect, useState, useCallback } from 'react'
import Lenis from 'lenis'
import './index.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Reel from './components/Reel'
import WorkScroll from './components/WorkScroll'
import Cases from './components/Cases'
import Interlude from './components/Interlude'
import Book from './components/Book'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import HelloIntro from './components/HelloIntro'
import { setLenis, scrollToY } from './lib/scroll'
import { pageFromHash } from './lib/route'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const foot = <Footer className="mx-5 md:mx-10 mb-10" />
const PAGES = {
  home: () => <><Hero /><Reel /><Interlude />{foot}</>,
  work: () => <><WorkScroll /><Cases />{foot}</>,
  projects: () => <><div className="pt-16"><Book /></div>{foot}</>,
  about: () => <><div className="pt-16"><About /></div>{foot}</>,
  contact: () => <Contact />,
}

function App() {
  // Skip the hello intro for reduced-motion users; content mounts after it
  // finishes so the entrance animations play once the overlay clears.
  const [revealed, setRevealed] = useState(() => prefersReducedMotion())
  const [introGone, setIntroGone] = useState(() => prefersReducedMotion())
  const [page, setPage] = useState(() => pageFromHash(location.hash))
  const revealContent = useCallback(() => setRevealed(true), [])
  const removeIntro = useCallback(() => setIntroGone(true), [])

  // Each page starts at the top; the hash is the route.
  useEffect(() => {
    const onHash = () => { setPage(pageFromHash(location.hash)); scrollToY(0) }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    // SVG backdrop-filter refraction only renders in Chromium.
    if (navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium')) {
      document.documentElement.classList.add('lens')
    }
    if (prefersReducedMotion()) return
    const lenis = new Lenis()
    setLenis(lenis)
    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(raf)
      setLenis(null)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen">
      {!introGone && <HelloIntro onReveal={revealContent} onDone={removeIntro} />}
      {revealed && (
        <>
          <Nav page={page} />
          <main key={page} className="relative z-[1]">{PAGES[page]()}</main>
        </>
      )}
    </div>
  )
}

export default App
