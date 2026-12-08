// Dark is the default; light is opt-in and remembered. index.html applies the stored
// choice before first paint so there is no flash.
const THEME_KEY = 'theme'

export function readTheme(storage = window.localStorage) {
  try {
    return storage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function applyTheme(theme, root = document.documentElement, storage = window.localStorage) {
  const t = theme === 'light' ? 'light' : 'dark'
  root.dataset.theme = t
  try {
    storage.setItem(THEME_KEY, t)
  } catch {
    // private mode: the choice just won't persist
  }
  return t
}
