import { describe, expect, it } from 'vitest'
import {
  letterTilt, dropPhoto, pageState, pageFromProgress, depthFromProgress, isEmail, pad2,
  TRAIL_SLOTS, TRAIL_GAP,
} from './effects'
import { readTheme, applyTheme } from './theme'

const store = (init = {}) => {
  const m = new Map(Object.entries(init))
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }
}

describe('letterTilt', () => {
  it('turns toward a pointer to the right and below', () => {
    const t = letterTilt(200, 200, 100, 100)
    expect(t.ry).toBeGreaterThan(0)
    expect(t.rx).toBeLessThan(0)
  })
  it('caps the angle and drops depth far away', () => {
    const t = letterTilt(10000, 0, 0, 0)
    expect(Math.abs(t.ry)).toBeLessThanOrEqual(38 * 0.35 + 1e-9)
    expect(t.z).toBe(0)
  })
  it('is flat with the pointer on the letter', () => {
    const t = letterTilt(5, 5, 5, 5)
    expect(Math.abs(t.rx) + Math.abs(t.ry)).toBe(0)
    expect(t.z).toBe(40)
  })
})

describe('dropPhoto', () => {
  const photos = ['a', 'b', 'c']
  const empty = { slots: [], n: 0, last: null }

  it('drops the first photo', () => {
    const s = dropPhoto(empty, 10, 20, photos, () => 0.5)
    expect(s.slots[0]).toMatchObject({ x: 10, y: 20, src: 'a', rot: 0, anim: 'trail-drop-a' })
    expect(s.n).toBe(1)
  })
  it('ignores small moves', () => {
    const s = dropPhoto(empty, 0, 0, photos)
    expect(dropPhoto(s, TRAIL_GAP - 1, 0, photos)).toBeNull()
    expect(dropPhoto(s, TRAIL_GAP, 0, photos)).not.toBeNull()
  })
  it('reuses slots round-robin and alternates the animation', () => {
    let s = empty
    for (let i = 0; i <= TRAIL_SLOTS; i++) s = dropPhoto(s, i * 1000, 0, photos)
    expect(s.slots).toHaveLength(TRAIL_SLOTS)
    expect(s.slots[0]).toMatchObject({ id: TRAIL_SLOTS, anim: 'trail-drop-b' })
  })
  it('does not mutate the previous state', () => {
    const s = dropPhoto(empty, 0, 0, photos)
    dropPhoto(s, 500, 0, photos)
    expect(s.slots).toHaveLength(1)
  })
})

describe('book flip', () => {
  it('turns pages before the current one', () => {
    expect(pageState(0, 2)).toEqual({ rot: -180, z: 1 })
    expect(pageState(2, 2)).toEqual({ rot: 0, z: 18 })
  })
  it('keeps the current page above later ones', () => {
    expect(pageState(2, 2).z).toBeGreaterThan(pageState(3, 2).z)
  })
  it('maps scroll progress to a page, clamped', () => {
    expect(pageFromProgress(-1, 5)).toBe(0)
    expect(pageFromProgress(0.5, 5)).toBe(2)
    expect(pageFromProgress(1, 5)).toBe(4)
    expect(pageFromProgress(NaN, 5)).toBe(0)
  })
})

describe('depthFromProgress', () => {
  it('starts shallow and nearly fills', () => {
    expect(depthFromProgress(0)).toBe(4)
    expect(depthFromProgress(1)).toBe(94)
    expect(depthFromProgress(2)).toBe(94)
  })
})

describe('isEmail', () => {
  it.each(['you@company.com', ' a@b.co '])('accepts %s', (v) => expect(isEmail(v)).toBe(true))
  it.each(['', 'you@', 'you@company', 'a b@c.com', '@c.com'])('rejects %s', (v) => expect(isEmail(v)).toBe(false))
})

it('pad2 pads to two digits', () => {
  expect(pad2(3)).toBe('03')
  expect(pad2(12)).toBe('12')
})

describe('theme', () => {
  it('defaults to light', () => {
    expect(readTheme(store())).toBe('light')
    expect(readTheme(store({ theme: 'garbage' }))).toBe('light')
  })
  it('reads a stored dark choice', () => {
    expect(readTheme(store({ theme: 'dark' }))).toBe('dark')
  })
  it('survives storage that throws', () => {
    const bad = { getItem: () => { throw new Error('x') }, setItem: () => { throw new Error('x') } }
    expect(readTheme(bad)).toBe('light')
    const root = { dataset: {} }
    expect(applyTheme('dark', root, bad)).toBe('dark')
    expect(root.dataset.theme).toBe('dark')
  })
  it('applies and stores the theme, coercing unknown values', () => {
    const s = store()
    const root = { dataset: {} }
    applyTheme('neon', root, s)
    expect(root.dataset.theme).toBe('light')
    expect(s.getItem('theme')).toBe('light')
  })
})
