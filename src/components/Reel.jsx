import { useEffect, useRef } from 'react'
import { playInView } from '../lib/reel'
import reel from '../assets/reel/reel.mp4'
import poster from '../assets/reel/poster.webp'

// Showreel under the hero. Starts muted when scrolled to; nothing downloads before that. Reduced motion: press play.
export default function Reel() {
  const video = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return playInView(video.current)
  }, [])

  return (
    <section aria-label="Showreel" className="relative py-20 md:py-24 px-5 md:px-10 border-t border-line">
      <div className="mb-6 flex justify-between gap-4 font-mono text-xs uppercase text-mute">
        <p className="m-0">Showreel</p>
        <p className="m-0">36 seconds, best with sound</p>
      </div>
      <video
        ref={video} src={reel} poster={poster} preload="none" muted loop playsInline controls
        aria-label="Nikhil Sangale showreel: who I am, the tools I use, and CareCaller, Bookmarked and Reclaim"
        className="block w-full aspect-video rounded-[20px] bg-card"
        style={{ boxShadow: '0 0 0 1px var(--line)' }}
      />
    </section>
  )
}
