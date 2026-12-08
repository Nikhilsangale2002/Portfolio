import { describe, expect, it } from 'vitest'
import {
  letterTilt, dropPhoto, pageState, pageFromProgress, isEmail, pad2, phonePose, canSend, wallColumns,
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

describe('isEmail', () => {
  it.each(['you@company.com', ' a@b.co '])('accepts %s', (v) => expect(isEmail(v)).toBe(true))
  it.each(['', 'you@', 'you@company', 'a b@c.com', '@c.com'])('rejects %s', (v) => expect(isEmail(v)).toBe(false))
})

it('pad2 pads to two digits', () => {
  expect(pad2(3)).toBe('03')
  expect(pad2(12)).toBe('12')
})

describe('theme', () => {
  it('defaults to dark', () => {
    expect(readTheme(store())).toBe('dark')
    expect(readTheme(store({ theme: 'garbage' }))).toBe('dark')
  })
  it('reads a stored light choice', () => {
    expect(readTheme(store({ theme: 'light' }))).toBe('light')
  })
  it('survives storage that throws', () => {
    const bad = { getItem: () => { throw new Error('x') }, setItem: () => { throw new Error('x') } }
    expect(readTheme(bad)).toBe('dark')
    const root = { dataset: {} }
    expect(applyTheme('light', root, bad)).toBe('light')
    expect(root.dataset.theme).toBe('light')
  })
  it('applies and stores the theme, coercing unknown values', () => {
    const s = store()
    const root = { dataset: {} }
    applyTheme('neon', root, s)
    expect(root.dataset.theme).toBe('dark')
    expect(s.getItem('theme')).toBe('dark')
  })
})

describe('phonePose', () => {
  it('starts on the first project, facing front, not zoomed', () => {
    expect(phonePose(0, 3)).toEqual({ shown: 0, spin: 0, zoom: 0 })
  })
  it('holds still through most of a chapter', () => {
    expect(phonePose(0.6 / 4, 3)).toEqual({ shown: 0, spin: 0, zoom: 0 })
  })
  it('swaps the screen halfway through the turn, while the back faces the viewer', () => {
    const before = phonePose(0.84 / 4, 3)
    const after = phonePose(0.86 / 4, 3)
    expect(before.shown).toBe(0)
    expect(after.shown).toBe(1)
    expect(before.spin).toBeLessThan(0.5)
    expect(after.spin).toBeGreaterThan(0.5)
  })
  it('turns continuously across a chapter boundary', () => {
    expect(phonePose(0.9999 / 4, 3).spin).toBeCloseTo(phonePose(1 / 4, 3).spin, 3)
  })
  it('does not turn on the last project; the zoom takes over', () => {
    expect(phonePose(2.9 / 4, 3)).toEqual({ shown: 2, spin: 2, zoom: 0 })
    expect(phonePose(3.5 / 4, 3)).toEqual({ shown: 2, spin: 2, zoom: 0.5 })
    expect(phonePose(1, 3)).toEqual({ shown: 2, spin: 2, zoom: 1 })
  })
  it('clamps out-of-range and NaN progress', () => {
    expect(phonePose(-1, 3)).toEqual(phonePose(0, 3))
    expect(phonePose(2, 3)).toEqual(phonePose(1, 3))
    expect(phonePose(NaN, 3)).toEqual(phonePose(0, 3))
  })
})

describe('canSend', () => {
  it('allows the first message and one after the gap', () => {
    expect(canSend(-Infinity, 1000)).toBe(true)
    expect(canSend(1000, 1000 + 30000)).toBe(true)
  })
  it('blocks a second message inside the gap', () => {
    expect(canSend(1000, 1000 + 29999)).toBe(false)
    expect(canSend(1000, 1000)).toBe(false)
  })
  it('blocks when the clock goes backwards', () => {
    expect(canSend(5000, 1000)).toBe(false)
  })
})

describe('wallColumns', () => {
  const shots = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
  it('makes one column per count, each doubled for a seamless loop', () => {
    const cols = wallColumns(shots, 5, 6)
    expect(cols).toHaveLength(5)
    for (const c of cols) {
      expect(c.items).toHaveLength(12)
      expect(c.items.slice(6)).toEqual(c.items.slice(0, 6))
    }
  })
  it('alternates direction and varies speed so columns never move in step', () => {
    const cols = wallColumns(shots, 4, 3)
    expect(cols.map((c) => c.dir)).toEqual(['normal', 'reverse', 'normal', 'reverse'])
    expect(new Set(cols.map((c) => c.dur)).size).toBe(4)
  })
  it('never puts the same shot twice in a row in a column', () => {
    for (const c of wallColumns(shots, 5, 6)) {
      for (let i = 1; i < 6; i++) expect(c.items[i]).not.toBe(c.items[i - 1])
    }
  })
  it('returns nothing for no shots', () => {
    expect(wallColumns([], 5, 6)).toEqual([])
  })
})
