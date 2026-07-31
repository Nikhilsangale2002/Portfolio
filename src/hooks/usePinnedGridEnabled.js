import { useEffect, useState } from "react"

// True only when the scroll-pinned stack->grid animation should run:
// desktop viewport and no reduced-motion preference.
export const usePinnedGridEnabled = () => {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)")
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const update = () => setEnabled(desktopQuery.matches && !motionQuery.matches)
    update()

    desktopQuery.addEventListener("change", update)
    motionQuery.addEventListener("change", update)
    return () => {
      desktopQuery.removeEventListener("change", update)
      motionQuery.removeEventListener("change", update)
    }
  }, [])

  return enabled
}
