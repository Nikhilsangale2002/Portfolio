import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'

// Content-Security-Policy for the built site only (dev needs Vite's inline scripts). The one inline
// script (theme, before first paint) is allowed by its hash. Fonts are self-hosted. PostHog hosts are
// allowed because the key and host come from the environment.
const csp = {
  name: 'csp',
  apply: 'build',
  transformIndexHtml(html) {
    // browsers hash the script with LF line endings, whatever the file uses
    const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash('sha256').update(m[1].replace(/\r\n/g, '\n')).digest('base64')}'`)
    const policy = [
      "default-src 'self'",
      `script-src 'self' ${inline.join(' ')} https://*.posthog.com`,
      "style-src 'self' 'unsafe-inline'", // React inline style attributes
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self' https://api.web3forms.com https://*.posthog.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
    return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="${policy}" />`)
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), csp],
  // The default worker pool crashes on this Windows setup ('reading config'); vmThreads runs.
  test: { pool: 'vmThreads' },
  // Use repository name as base for GitHub Pages
  base: '/Portfolio/',
  // fonts must stay separate files: font-src 'self' blocks data: URIs
  build: { assetsInlineLimit: 0 }
})
