import { useLayoutEffect, useState } from "react"

// Measures each card's distance from the grid container's center, so a
// card can be animated from "gathered at center" (offset applied) to
// "its real grid position" (offset removed) as scroll progresses.
export const useGatherOffsets = (containerRef, cardRefs, count) => {
  const [offsets, setOffsets] = useState(() =>
    Array.from({ length: count }, () => ({ dx: 0, dy: 0 }))
  )

  useLayoutEffect(() => {
    const compute = () => {
      const container = containerRef.current
      if (!container) return

      const containerRect = container.getBoundingClientRect()
      const centerX = containerRect.left + containerRect.width / 2
      const centerY = containerRect.top + containerRect.height / 2

      const next = cardRefs.current.map((el) => {
        if (!el) return { dx: 0, dy: 0 }
        const r = el.getBoundingClientRect()
        return {
          dx: centerX - (r.left + r.width / 2),
          dy: centerY - (r.top + r.height / 2),
        }
      })
      setOffsets(next)
    }

    compute()

    let timeoutId
    const onResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(compute, 150)
    }
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("resize", onResize)
      clearTimeout(timeoutId)
    }
  }, [containerRef, cardRefs, count])

  return offsets
}
