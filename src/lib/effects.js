// Pure helpers behind the page effects, kept free of React so they can be unit tested.

// NaN (e.g. a zero-height scroll range) clamps to the low end instead of leaking through
const clamp = (v, lo, hi) => (Number.isNaN(v) ? lo : Math.min(hi, Math.max(lo, v)))

// Follow text: how far a letter centred at (cx, cy) turns toward the pointer.
export function letterTilt(px, py, cx, cy) {
  const dx = px - cx
  const dy = py - cy
  const reach = Math.max(0, 1 - Math.hypot(dx, dy) / 900)
  return {
    rx: clamp(-dy / 9, -38, 38) * (0.35 + reach),
    ry: clamp(dx / 9, -38, 38) * (0.35 + reach),
    z: reach * 40,
  }
}

export const TRAIL_SLOTS = 14
export const TRAIL_GAP = 90

// Photo trail: drop the next photo at (x, y) unless the pointer moved less than TRAIL_GAP.
// Returns null when nothing should drop. Slots are reused round-robin; `anim` alternates
// between two identical keyframes so a reused slot restarts its animation.
export function dropPhoto(state, x, y, photos, random = Math.random) {
  const { slots, n, last } = state
  if (last && Math.hypot(x - last.x, y - last.y) < TRAIL_GAP) return null
  const next = slots.slice()
  next[n % TRAIL_SLOTS] = {
    id: n,
    x,
    y,
    src: photos[n % photos.length],
    rot: Number(((random() - 0.5) * 14).toFixed(1)),
    anim: Math.floor(n / TRAIL_SLOTS) % 2 ? 'trail-drop-b' : 'trail-drop-a',
  }
  return { slots: next, n: n + 1, last: { x, y } }
}

// Book flip: pages before `at` are turned (rotated -180deg) and stacked in turn order;
// unturned pages stack in reverse so the current one is on top.
export function pageState(k, at) {
  return k < at ? { rot: -180, z: k + 1 } : { rot: 0, z: 20 - k }
}

// Book flip: which page the scroll progress (0..1) through the pinned section is on.
export function pageFromProgress(progress, count) {
  return clamp(Math.floor(clamp(progress, 0, 1) * count), 0, count - 1)
}


export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim())

export const pad2 = (k) => String(k).padStart(2, '0')

// Work scroll: one chapter per project, then a zoom chapter. Each chapter holds still, then the
// phone makes a full turn into the next; `spin` counts turns and the screen swaps at the half
// turn (back facing the viewer). The last project doesn't turn; the zoom chapter grows it instead.
export function phonePose(progress, count) {
  const u = clamp(progress, 0, 1) * (count + 1)
  const k = Math.min(Math.floor(u), count - 1)
  const t = clamp((u - k - 0.7) / 0.3, 0, 1)
  const spin = k + (k < count - 1 ? t * t * (3 - 2 * t) : 0)
  return { shown: Math.round(spin), spin, zoom: clamp(u - count, 0, 1) }
}

// Contact form: one message per SEND_GAP. A clock that went backwards counts as too soon.
export const SEND_GAP = 30000
export const canSend = (last, now, gap = SEND_GAP) => now - last >= gap

// Hero wall: `count` columns of `per` screens. Each column is doubled so translating it by -50%
// loops seamlessly; neighbours run in opposite directions at different speeds.
const WALL_SPEEDS = [70, 54, 82, 60, 76]
export function wallColumns(shots, count, per) {
  const n = shots.length
  if (!n) return []
  const step = n % 5 ? 5 : 1 // coprime with n, so a column never repeats a shot back to back
  return Array.from({ length: count }, (_, k) => {
    const items = Array.from({ length: per }, (_, j) => shots[(k * 3 + j * step) % n])
    return { dur: WALL_SPEEDS[k % WALL_SPEEDS.length], dir: k % 2 ? 'reverse' : 'normal', items: items.concat(items) }
  })
}
