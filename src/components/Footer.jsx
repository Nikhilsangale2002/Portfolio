import { track } from '../lib/analytics'
import { scrollToY } from '../lib/scroll'
import { LINKS } from '../data'

const social = (platform) => () => track('social_click', { platform })

export default function Footer({ className = '' }) {
  return (
    <footer className={`pt-6 border-t border-line flex flex-wrap justify-between items-center gap-4 font-mono text-xs uppercase text-mute ${className}`}>
      <span>© 2026 Nikhil Sangale</span>
      <span className="flex gap-6">
        <a href={LINKS.github} target="_blank" rel="noreferrer" onClick={social('github')} className="inline-block py-3 hover:text-fg">GitHub</a>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer" onClick={social('linkedin')} className="inline-block py-3 hover:text-fg">LinkedIn</a>
        <a href={`mailto:${LINKS.email}`} onClick={social('email')} className="inline-block py-3 hover:text-fg">Email</a>
      </span>
      <button type="button" onClick={() => scrollToY(0)} className="inline-block py-3 uppercase hover:text-fg">Back to top ↑</button>
    </footer>
  )
}
