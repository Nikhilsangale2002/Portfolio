import { useScroll, useTransform } from "framer-motion"

// Scroll distance (px) over which the Hero wordmark hands off to the header name.
const HANDOFF_RANGE = 220

export const useNameScrollHandoff = () => {
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, HANDOFF_RANGE], [1, 0])
  const heroY = useTransform(scrollY, [0, HANDOFF_RANGE], [0, -28])
  const headerOpacity = useTransform(scrollY, [0, HANDOFF_RANGE], [0, 1])
  const headerY = useTransform(scrollY, [0, HANDOFF_RANGE], [12, 0])
  return { heroOpacity, heroY, headerOpacity, headerY }
}
