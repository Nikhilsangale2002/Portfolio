import { createHash } from 'node:crypto'
import { expect, test } from 'vitest'
import config from '../../vite.config.js'

// Browsers turn CRLF into LF before hashing an inline script, so the policy must hash the LF text.
test('the inline script hash is the same for Windows and Unix line endings', () => {
  const csp = config.plugins.flat().find((p) => p.name === 'csp')
  const page = '<meta charset="UTF-8" /><script>\nlet a = 1\n</script>'
  const hash = createHash('sha256').update('\nlet a = 1\n').digest('base64')
  expect(csp.transformIndexHtml(page)).toContain(hash)
  expect(csp.transformIndexHtml(page.replaceAll('\n', '\r\n'))).toContain(hash)
})
