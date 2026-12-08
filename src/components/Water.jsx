import { useRef } from 'react'
import { motion, useScroll, useTransform, useVelocity, useSpring, useMotionValueEvent } from 'framer-motion'
import { depthFromProgress } from '../lib/effects'

// Pour scroll: a water layer behind every section rises with scroll depth.
// Fast scrolling makes the surface slosh (taller crest), then it settles.
export default function Water() {
  const { scrollYProgress, scrollY } = useScroll()
  const y = useTransform(scrollYProgress, (p) => `${100 - depthFromProgress(p)}%`)
  const velocity = useVelocity(scrollY)
  const slosh = useSpring(useTransform(velocity, [-3000, 0, 3000], [2.2, 1, 2.2]), { stiffness: 120, damping: 14 })
  const gauge = useRef(null)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (gauge.current) gauge.current.textContent = String(depthFromProgress(p)).padStart(2, '0')
  })

  return (
    <>
      <motion.div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none will-change-transform" style={{ y }}>
        <motion.svg
          viewBox="0 0 2880 40"
          preserveAspectRatio="none"
          className="absolute -top-[14px] left-0 w-[200%] h-6 origin-bottom animate-[wave_9s_linear_infinite]"
          style={{ scaleY: slosh }}
        >
          <path d="M0 20 Q180 4 360 20 T720 20 T1080 20 T1440 20 T1800 20 T2160 20 T2520 20 T2880 20 V40 H0 Z" fill="var(--water)" stroke="var(--crest)" strokeWidth="1" />
        </motion.svg>
        <div className="absolute inset-0 top-[9px]" style={{ background: 'linear-gradient(var(--water), var(--water2))' }} />
      </motion.div>
      <p aria-hidden="true" className="fixed left-5 bottom-4 z-40 m-0 font-mono text-xs uppercase text-mute pointer-events-none hidden md:block">
        Depth <span ref={gauge} className="text-fg">04</span>%
      </p>
    </>
  )
}
