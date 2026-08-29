import { useRef, useState } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'

// Pins a card in place while an oversized scroll region behind it advances
// the active index — scrolling through the section steps through entries.
export function useScrollCarousel(total, vhPerItem = 85) {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.max(0, Math.min(total - 1, Math.floor(v * total)))
    setActive(idx)
  })

  return { sectionRef, active, setActive, vhPerItem }
}
