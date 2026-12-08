import { useState } from 'react'
import { dropPhoto } from '../lib/effects'
import { TRAIL_PHOTOS, CC_SCREENS } from '../data'

const motionOk = () => !matchMedia('(prefers-reduced-motion: reduce)').matches
const touch = () => matchMedia('(pointer: coarse)').matches

// Photo trail: real product screens drop behind the cursor, or behind a finger (drag sideways or tap;
// up and down still scrolls the page). Phones get smaller screens. Reduced motion gets a still strip.
export default function Interlude() {
  const [trail, setTrail] = useState({ slots: [], n: 0, last: null })
  const [canTrail] = useState(motionOk)
  const [onTouch] = useState(touch)

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const next = dropPhoto(trail, e.clientX - r.left, e.clientY - r.top, TRAIL_PHOTOS)
    if (next) setTrail(next)
  }

  return (
    <section
      onPointerMove={canTrail ? move : undefined}
      onPointerDown={canTrail ? move : undefined}
      className="relative min-h-[70vh] md:min-h-[900px] touch-pan-y overflow-hidden py-20 md:py-24 px-5 md:px-10 flex flex-col justify-between gap-10 border-y border-line"
    >
      {trail.slots.map((d) => (
        <img
          key={d.id}
          src={d.src}
          alt=""
          aria-hidden="true"
          className="absolute w-[120px] md:w-[220px] rounded-xl pointer-events-none opacity-0"
          style={{
            left: d.x, top: d.y, zIndex: (d.id % 9000) + 1, '--r': `${d.rot}deg`,
            animation: `${d.anim} 1500ms var(--ease-out) forwards`,
            boxShadow: '0 0 0 1px var(--line), 0 24px 48px -16px var(--drop)',
          }}
        />
      ))}

      <p className="relative m-0 font-mono text-xs uppercase text-mute">Interlude</p>
      <h2 className="relative z-[9999] m-0 max-w-[14ch] text-[56px] md:text-[120px] leading-[.92] tracking-[-0.045em] font-semibold pointer-events-none">
        Real screens <span className="text-mute">from real products.</span>
      </h2>
      {!canTrail && (
        <div className="no-scrollbar relative -mx-5 px-5 flex gap-3 overflow-x-auto" aria-hidden="true">
          {CC_SCREENS.slice(1, 7).map((s) => <img key={s.alt} src={s.src} alt="" loading="lazy" className="h-56 w-auto rounded-2xl" />)}
        </div>
      )}
      <p className="relative m-0 font-mono text-xs uppercase text-mute md:text-right">{!canTrail ? 'Real CareCaller screens' : onTouch ? 'Drag your finger through here' : 'Move your cursor through here'}</p>
    </section>
  )
}
