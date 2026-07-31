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

      const next = cardRefs.current.slice(0, count).map((el) => {
        if (!el) return { dx: 0, dy: 0 }
        return {
          dx: container.clientWidth / 2 - (el.offsetLeft - container.offsetLeft + el.offsetWidth / 2),
          dy: container.clientHeight / 2 - (el.offsetTop - container.offsetTop + el.offsetHeight / 2),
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
