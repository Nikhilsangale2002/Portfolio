// Plays a muted video while it is on screen and pauses it off screen. A pause by the visitor sticks.
export function playInView(video) {
  let ours = false, stopped = false
  const onPause = () => { if (!ours) stopped = true; ours = false }
  const onPlay = () => { stopped = false }
  video.addEventListener('pause', onPause)
  video.addEventListener('play', onPlay)
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!stopped) video.play().catch(() => {}) } // blocked autoplay leaves the poster and controls
    else if (!video.paused) { ours = true; video.pause() }
  }, { threshold: 0.35 })
  io.observe(video)
  return () => {
    io.disconnect()
    video.removeEventListener('pause', onPause)
    video.removeEventListener('play', onPlay)
  }
}
