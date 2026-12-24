import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { playInView } from './reel'

let see, disconnect
beforeEach(() => {
  disconnect = vi.fn()
  vi.stubGlobal('IntersectionObserver', class {
    constructor(cb) { see = (isIntersecting) => cb([{ isIntersecting }]) }
    observe() {}
    disconnect = disconnect
  })
})
afterEach(() => { vi.unstubAllGlobals() })

const fakeVideo = () => Object.assign(new EventTarget(), {
  paused: true,
  play() { this.paused = false; this.dispatchEvent(new Event('play')); return Promise.resolve() },
  pause() { this.paused = true; this.dispatchEvent(new Event('pause')) },
})

test('plays on screen, pauses off screen, resumes on return', () => {
  const v = fakeVideo(); playInView(v)
  see(true); expect(v.paused).toBe(false)
  see(false); expect(v.paused).toBe(true)
  see(true); expect(v.paused).toBe(false)
})

test('stays paused when the visitor paused it, until they press play', () => {
  const v = fakeVideo(); playInView(v)
  see(true); v.pause()
  see(false); see(true); expect(v.paused).toBe(true)
  v.play(); see(false); see(true); expect(v.paused).toBe(false)
})

test('a blocked autoplay is not an error, and cleanup stops observing', async () => {
  const v = fakeVideo(); v.play = () => Promise.reject(new Error('NotAllowedError'))
  const stop = playInView(v); see(true); await Promise.resolve()
  stop(); expect(disconnect).toHaveBeenCalled()
})
