import { useState } from 'react'
import { track } from '../lib/analytics'
import { isEmail } from '../lib/effects'
import { LINKS } from '../data'

const field = 'min-h-12 px-4 rounded-[14px] border bg-field text-fg text-base placeholder:text-mute focus:outline-none focus:border-fg'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const badEmail = tried && !isEmail(form.email)

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (status !== 'sending') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (!isEmail(form.email) || !form.name.trim() || !form.message.trim() || status === 'sending') return
    const bot = e.currentTarget.botcheck.checked
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          // Web3Forms keys are public by design; spam is limited by the botcheck trap below.
          access_key: '4b527ec4-85de-4cdd-8c87-1c9255de7f7e',
          botcheck: bot,
          subject: 'New Portfolio Contact Form Submission',
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTried(false)
    } catch {
      setStatus('error')
    }
  }

  const social = (platform) => () => track('social_click', { platform })

  return (
    <section id="contact" className="relative pt-28 md:pt-40 pb-10 px-5 md:px-10 flex flex-col justify-between min-h-[100dvh]">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20 items-start">
        <div>
          <p className="eyebrow mb-8"><b>04</b><i />Contact</p>
          <h2 className="m-0 text-[48px] md:text-[96px] leading-[.92] tracking-[-0.05em] font-semibold">Let's build something <span className="text-mute">that ships.</span></h2>
          <p className="mt-8 mb-0 max-w-[40ch] text-lg md:text-[19px] leading-[1.6] text-fg2">Have a project, a role or an idea? Send a message. I usually reply within a day.</p>
          <a href={`mailto:${LINKS.email}`} onClick={() => track('contact_email_click')} className="mt-10 inline-block text-xl md:text-[28px] tracking-[-0.03em] border-b border-line2 pb-1 break-all">{LINKS.email} ↗</a>
          <p className="mt-4 mb-0 font-mono text-xs uppercase text-mute">Pune, India · IST · Open to remote</p>
        </div>

        <form onSubmit={submit} noValidate className="p-6 md:p-8 rounded-3xl bg-card flex flex-col gap-5" style={{ boxShadow: 'inset 0 0 0 1px var(--line)' }}>
          {status === 'sent' && <p role="status" className="m-0 px-4 py-3.5 rounded-[14px] bg-pill text-[15px]">Thanks, your message is on its way. I'll reply within a day.</p>}
          {status === 'error' && <p role="alert" className="m-0 px-4 py-3.5 rounded-[14px] bg-pill text-[15px]">That didn't send. Please email me directly at {LINKS.email}.</p>}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <input id="name" name="name" autoComplete="name" maxLength={120} required value={form.name} onChange={change} placeholder="Your name" aria-invalid={tried && !form.name.trim()} className={`${field} ${tried && !form.name.trim() ? 'border-[#e5484d]' : 'border-line2'}`} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required value={form.email} onChange={change} placeholder="you@company.com" aria-invalid={badEmail} aria-describedby="email-msg" className={`${field} ${badEmail ? 'border-[#e5484d]' : 'border-line2'}`} />
            <p id="email-msg" className={`m-0 text-[13px] ${badEmail ? 'text-[#e5484d]' : 'text-mute'}`}>{badEmail ? 'Enter an email like you@company.com so I can reply.' : 'Only used to reply to you.'}</p>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows={5} maxLength={5000} required value={form.message} onChange={change} placeholder="What are you building?" aria-invalid={tried && !form.message.trim()} className={`${field} py-3.5 resize-none ${tried && !form.message.trim() ? 'border-[#e5484d]' : 'border-line2'}`} />
          </div>
          {/* Honeypot: hidden from people, bots tick it and Web3Forms drops the message. */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={status === 'sending'} className="press min-h-[52px] rounded-full bg-fg text-inv font-medium disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>

      <footer className="mt-24 pt-6 border-t border-line flex flex-wrap justify-between items-center gap-4 font-mono text-xs uppercase text-mute">
        <span>© 2026 Nikhil Sangale</span>
        <span className="flex gap-6">
          <a href={LINKS.github} target="_blank" rel="noreferrer" onClick={social('github')} className="inline-block py-3 hover:text-fg">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" onClick={social('linkedin')} className="inline-block py-3 hover:text-fg">LinkedIn</a>
          <a href={`mailto:${LINKS.email}`} onClick={social('email')} className="inline-block py-3 hover:text-fg">Email</a>
        </span>
        <a href="#home" className="inline-block py-3 hover:text-fg">Back to top ↑</a>
      </footer>
    </section>
  )
}
