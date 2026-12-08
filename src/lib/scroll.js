// The page's Lenis instance (set by App), so sections can scroll smoothly to a position.
let lenis = null
export const setLenis = (l) => { lenis = l }
export const scrollToY = (y) => (lenis ? lenis.scrollTo(y) : window.scrollTo({ top: y, behavior: 'smooth' }))
export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY)
}
