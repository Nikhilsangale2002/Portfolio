import { useState } from 'react'
import { track } from '../lib/analytics'
import { img, LINKS, CC_SCREENS, CC_SITE, CC_POINTS, BK_PAGES, BK_POINTS, RC_POINTS } from '../data'
import { pad2 } from '../lib/effects'

function Numbered({ items, className = '' }) {
  return (
    <ol className={`numbered ${className}`}>
      {items.map((t, i) => <li key={i}><span>{pad2(i + 1)}</span>{t}</li>)}
    </ol>
  )
}

function Ext({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="pill" onClick={() => track('project_link_click', { project: children })}>
      {children} ↗
    </a>
  )
}

// Browser window with page tabs underneath; `scroll` lets a full-page shot scroll inside the frame.
function Browser({ host, pages, label, scroll }) {
  const [i, setI] = useState(0)
  const cur = pages[i]
  return (
    <>
      <div className="rounded-2xl overflow-hidden bg-field" style={{ boxShadow: '0 0 0 1px var(--line), 0 40px 80px -40px var(--drop)' }}>
        <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
          {[0, 1, 2].map((k) => <span key={k} className="w-2.5 h-2.5 rounded-full bg-line2" />)}
          <span className="ml-3 font-mono text-xs text-mute">{host} / {cur.slug || cur.label.toLowerCase()}</span>
        </div>
        {scroll ? (
          <div className="no-scrollbar h-[60vh] max-h-[720px] overflow-y-auto" tabIndex={0} aria-label={`${label}, ${cur.label} page, scroll to read`} data-lenis-prevent>
            <img src={cur.src} alt={`${label}: ${cur.label} page`} loading="lazy" decoding="async" className="w-full h-auto" />
          </div>
        ) : (
          <img src={cur.src} alt={`${label}: ${cur.label} page`} loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover object-top" />
        )}
      </div>
      <div role="tablist" aria-label={`${label} pages`} className="mt-4 flex gap-2 flex-wrap">
        {pages.map((p, k) => (
          <button
            key={p.label}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`press min-h-11 px-[18px] rounded-full text-sm border ${k === i ? 'bg-fg text-inv border-fg' : 'text-fg2 border-line2 hover:bg-pill'}`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </>
  )
}

function Company({ icon, name, role, dates, className = '' }) {
  return (
    <header className={`pb-8 flex flex-wrap justify-between items-end gap-6 ${className}`}>
      <div className="flex items-center gap-4">
        <img src={icon} alt="" loading="lazy" className="w-14 h-14 rounded-2xl" />
        <div>
          <h3 className="m-0 text-[32px] tracking-[-0.03em] font-semibold">{name}</h3>
          <p className="m-0 text-mute">{role}</p>
        </div>
      </div>
      <p className="m-0 font-mono text-sm text-mute">{dates}</p>
    </header>
  )
}

function ProductHead({ n, name, sub, children }) {
  return (
    <div>
      <p className="m-0 font-mono text-xs uppercase text-mute">{n} / Product</p>
      <h4 className="mt-3 mb-0 text-[40px] md:text-[52px] tracking-[-0.04em] font-semibold">{name}</h4>
      <p className="mt-2 mb-0 text-mute">{sub}</p>
      {children && <div className="mt-6 flex gap-2 flex-wrap">{children}</div>}
    </div>
  )
}

const intro = 'm-0 text-lg md:text-xl leading-[1.55] text-fg2 max-w-[60ch]'
const split = 'grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16'

export default function Cases() {
  return (
    <section id="cases" className="relative py-28 md:py-40 px-5 md:px-10">
      <p className="eyebrow mb-8"><b>01</b><i />Case studies</p>
      <h2 className="m-0 max-w-[22ch] text-[34px] md:text-[56px] leading-[1.05] tracking-[-0.035em] font-semibold">
        How they were built.{' '}
        <span className="font-serif font-normal text-fg2">The architecture, the screens and the numbers behind each one.</span>
      </h2>

      <Company icon={img.ccIcon} name="CareCaller" role="Software Engineer, Lead Developer" dates="Jun 2026 — Present · Remote" className="mt-24 md:mt-28" />
      <article className="border-t border-line pt-14">
        <div className={split}>
          <ProductHead n="01" name="CareCaller" sub="AI voice companion · iPhone and Android">
            <Ext href={LINKS.ccAppStore}>App Store</Ext>
            <Ext href={LINKS.ccSite}>carecaller.in</Ext>
          </ProductHead>
          <p className={intro}>CareCaller is an app for calling an AI companion and talking out loud, like a normal phone call. I lead development on it, from the Flutter app and the Go voice relay to the FastAPI backend and the servers it runs on.</p>
        </div>

        <div className="mt-[72px] flex flex-wrap justify-between items-end gap-4">
          <div>
            <p className="m-0 font-mono text-xs uppercase text-mute">The website</p>
            <p className="mt-2 mb-0 text-2xl tracking-[-0.02em] font-semibold">
              Talk it out. Any hour.{' '}
              <span className="font-serif font-normal text-fg2">Home, features and the six companions, scroll inside the frame.</span>
            </p>
          </div>
          <Ext href={LINKS.ccSite}>carecaller.in</Ext>
        </div>
        <div className="mt-6">
          <Browser host="carecaller.in" pages={CC_SITE} label="CareCaller website" scroll />
        </div>

        <div className="no-scrollbar mt-14 -mx-5 md:-mx-10 px-5 md:px-10 pb-4 flex gap-4 overflow-x-auto" tabIndex={0} aria-label="CareCaller screens, scroll sideways">
          {CC_SCREENS.map((s) => (
            <img key={s.alt} src={s.src} alt={s.alt} loading="lazy" className="h-[420px] md:h-[540px] w-auto shrink-0 rounded-[34px]" style={{ boxShadow: '0 0 0 1px var(--line)' }} />
          ))}
        </div>

        <div className={`mt-14 items-start ${split}`}>
          <figure className="m-0">
            <img src={img.ccAdmin} alt="CareCaller admin console" loading="lazy" className="w-full rounded-2xl" style={{ boxShadow: '0 0 0 1px var(--line)' }} />
            <figcaption className="mt-3 font-mono text-xs text-mute">Admin console: users, talk time, call health, campaigns</figcaption>
            <p className="mt-8 mb-0 font-mono text-[13px] leading-[1.9] text-mute">Go (Fiber) · FastAPI · Gemini Live · Vertex AI · Flutter · WebRTC · Postgres · pgvector · Redis · AWS · Cloudflare · Docker · Prometheus · Grafana · Sentry · Razorpay · Apple IAP</p>
          </figure>
          <Numbered items={CC_POINTS} />
        </div>
      </article>

      <article className="mt-28 border-t border-line pt-14">
        <div className={split}>
          <ProductHead n="02" name="Bookmarked" sub="Reading platform · Web · In development" />
          <p className={intro}>Bookmarked is a site for people who read a lot. You can look up a book, track your progress, write reviews, join clubs and ask an AI assistant about books.</p>
        </div>
        <div className="mt-14 max-w-[1120px]">
          <Browser host="bookmarked" pages={BK_PAGES} label="Bookmarked" />
        </div>
        <Numbered items={BK_POINTS} className="mt-14 ml-auto max-w-[780px]" />
      </article>

      <Company icon={img.rcIcon} name="Alhat Holdings" role="Full Stack Engineer" dates="Jan 2025 — Jun 2026 · Remote" className="mt-40" />
      <article className={`border-t border-line pt-14 ${split}`}>
        <div>
          <ProductHead n="01" name="Reclaim" sub="Agentic recommerce for fashion · Web, iPhone, Android, Chrome">
            <Ext href={LINKS.rcSite}>reclaim.world</Ext>
            <Ext href={LINKS.rcAppStore}>App Store</Ext>
            <Ext href={LINKS.rcPlay}>Google Play</Ext>
            <Ext href={LINKS.rcChrome}>Chrome</Ext>
          </ProductHead>
          <div className="mt-10 flex gap-4">
            <img src={img.rcPhone1} alt="Reclaim screen" loading="lazy" className="h-[340px] md:h-[420px] w-auto rounded-[28px]" style={{ boxShadow: '0 0 0 1px var(--line)' }} />
            <img src={img.rcPhone2} alt="Reclaim screen" loading="lazy" className="h-[340px] md:h-[420px] w-auto rounded-[28px] mt-12" style={{ boxShadow: '0 0 0 1px var(--line)' }} />
          </div>
        </div>
        <div>
          <p className={intro}>Reclaim helps people resell, donate or recycle clothes they no longer wear. You photograph an item and the AI reads its details from the pictures. I worked on the APIs, the web frontend, the Chrome extension and the deployment.</p>
          <Numbered items={RC_POINTS} className="mt-10" />
          <p className="mt-8 mb-0 font-mono text-[13px] leading-[1.9] text-mute">Flask · React · Gemini Vision · MySQL · Redis · Docker · Nginx · AWS · Chrome Extension</p>
        </div>
      </article>

      <figure className="mt-[72px] m-0">
        <a href={LINKS.rcSite} target="_blank" rel="noreferrer" className="block rounded-3xl overflow-hidden" style={{ boxShadow: '0 0 0 1px var(--line)' }}>
          <img src={img.rcCover} alt="Reclaim: the agentic recommerce engine for fashion" loading="lazy" className="w-full h-auto" />
        </a>
        <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-xs uppercase text-mute">
          <span>reclaim.world</span>
          <span>AI infrastructure that turns resale into revenue, loyalty and product intelligence for brands</span>
        </figcaption>
      </figure>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {[
          [img.rcResold, 'Item marked Resold', 'Resale', 'Back on sale through the brand.'],
          [img.rcRepaired, 'Item marked Repaired', 'Repair', 'Fixed and kept in use.'],
          [img.rcRecycled, 'Item marked Recycled', 'Recycling', 'The last stop, not the landfill.'],
        ].map(([src, alt, name, line]) => (
          <figure key={name} className="m-0">
            <img src={src} alt={alt} loading="lazy" className="w-full aspect-square object-cover rounded-[20px]" />
            <figcaption className="mt-3 text-[15px]"><strong className="font-semibold">{name}</strong> <span className="text-mute">{line}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
