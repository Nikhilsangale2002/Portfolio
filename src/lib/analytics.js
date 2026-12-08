// PostHog loads after the page is idle so it stays off the critical path; clicks before then are queued.
let ph = null
const queue = []
const key = import.meta.env.VITE_POSTHOG_KEY

export function initAnalytics() {
  if (!key) return
  import('posthog-js').then(({ default: posthog }) => {
    posthog.init(key, { api_host: import.meta.env.VITE_POSTHOG_HOST, person_profiles: 'identified_only' })
    ph = posthog
    queue.splice(0).forEach(([e, p]) => ph.capture(e, p))
  })
}

export function track(event, props) {
  if (ph) ph.capture(event, props)
  else if (key && queue.length < 50) queue.push([event, props])
}
