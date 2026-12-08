import { useEffect, useState, useCallback } from 'react'
import Lenis from 'lenis'
import './index.css'
import Nav from './components/Nav'
import Water from './components/Water'
import Hero from './components/Hero'
import Work from './components/Work'
import Cases from './components/Cases'
import Interlude from './components/Interlude'
import Book from './components/Book'
import About from './components/About'
import Contact from './components/Contact'
import HelloIntro from './components/HelloIntro'
import { setLenis } from './lib/scroll'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function App() {
  // Skip the hello intro for reduced-motion users; content mounts after it
  // finishes so the entrance animations play once the overlay clears.
  const [revealed, setRevealed] = useState(() => prefersReducedMotion())
  const [introGone, setIntroGone] = useState(() => prefersReducedMotion())
  const revealContent = useCallback(() => setRevealed(true), [])
  const removeIntro = useCallback(() => setIntroGone(true), [])

  useEffect(() => {
    // SVG backdrop-filter refraction only renders in Chromium.
    if (navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium')) {
      document.documentElement.classList.add('lens')
    }
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ anchors: true })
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
          <Nav />
          <Water />
          <main className="relative z-[1]">
            <Hero />
            <Work />
            <Cases />
            <Interlude />
            <Book />
            <About />
            <Contact />
          </main>
        </>
      )}
    </div>
  )
}

export default App
