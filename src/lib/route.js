// Hash routing (#/work): the site is on GitHub Pages, which can't serve deep links.
const PAGES = new Set(['work', 'projects', 'about', 'contact'])

export function pageFromHash(hash) {
  const p = String(hash ?? '').replace(/^#\//, '')
  return PAGES.has(p) ? p : 'home'
}
