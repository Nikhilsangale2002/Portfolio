import { describe, expect, it } from 'vitest'
import { pageFromHash } from './route'

describe('pageFromHash', () => {
  it('maps each page hash to its page', () => {
    for (const p of ['work', 'projects', 'about', 'contact']) expect(pageFromHash(`#/${p}`)).toBe(p)
  })
  it('falls back to home for empty, root and unknown hashes', () => {
    for (const h of ['', '#', '#/', '#/nope', '#cases', '#/work/extra', '#/__proto__', '#/constructor', undefined]) {
      expect(pageFromHash(h)).toBe('home')
    }
  })
})
