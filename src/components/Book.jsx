import { useRef, useState } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import { track } from '../lib/analytics'
import { BOOK } from '../data'
import { pad2, pageState, pageFromProgress } from '../lib/effects'
import { scrollToY } from '../lib/scroll'

const N = BOOK.length
const card = 'absolute inset-0 box-border p-8 xl:p-12 short:px-8 short:py-5 bg-card [backface-visibility:hidden] flex flex-col overflow-hidden'

function RepoLink({ p }) {
  if (!p.link) return null
  return (
    <a href={p.link} target="_blank" rel="noreferrer" onClick={() => track('project_link_click', { project: p.title })} className="pill shrink-0">
      Repository ↗
    </a>
  )
}

function Front({ p, k }) {
  return (
    <>
      <p className="m-0 font-mono text-xs uppercase text-mute">p. {pad2(k + 1)} / {pad2(N)} · {p.year}</p>
      <h3 className="mt-5 short:mt-2 mb-0 text-[36px] xl:text-[44px] short:text-[30px] short:leading-[1.2] tracking-[-0.04em] font-semibold">{p.title}</h3>
      <p className="mt-1.5 short:mt-0.5 mb-0 text-mute">{p.sub}</p>
      <p className="mt-5 short:mt-2.5 mb-0 text-[15px] leading-[1.6] text-fg2">{p.overview}</p>
      <ul className="mt-5 short:mt-2.5 mb-0 p-0 list-none">
        {p.points.map((h) => (
          <li key={h} className="grid grid-cols-[28px_1fr] py-2 short:py-1.5 border-t border-line text-sm leading-[1.5] text-fg2">
            <span className="font-mono text-xs text-mute">—</span>{h}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-4 short:pt-2 flex justify-between items-center gap-4">
        <p className="m-0 font-mono text-xs text-mute">{p.tags}</p>
        <RepoLink p={p} />
      </div>
    </>
  )
}

// Book flip: the section pins and each scroll step turns one page.
export default function Book() {
  const ref = useRef(null)
  const [at, setAt] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = pageFromProgress(v, N)
    if (next !== at) setAt(next)
  })

  const go = (k) => {
    const el = ref.current
    const top = el.getBoundingClientRect().top + window.scrollY
    scrollToY(top + ((k + 0.5) / N) * (el.offsetHeight - window.innerHeight))
  }

  const heading = (
    <div className="flex justify-between items-end gap-8 flex-wrap">
      <div>
        <p className="eyebrow mb-6 short:mb-2"><b>02</b><i />Projects</p>
        <h2 className="m-0 text-[40px] md:text-[72px] short:text-[40px] leading-[.95] tracking-[-0.04em] font-semibold">
          Side projects, <span className="text-mute">bound as a book.</span>
        </h2>
      </div>
      <p className="m-0 font-mono text-xs uppercase text-mute hidden book:block">Each scroll turns a page</p>
    </div>
  )

  return (
    <section id="projects" className="relative">
      {/* phones, tablets and very short windows: a plain list */}
      <div className="book:hidden py-24 px-5 md:px-10">
        {heading}
        <div className="mt-12 flex flex-col gap-6">
          {BOOK.map((p, k) => (
            <article key={p.title} className="relative min-h-[520px] rounded-2xl" style={{ boxShadow: '0 0 0 1px var(--line)' }}>
              <div className={`${card} rounded-2xl !relative`}><Front p={p} k={k} /></div>
            </article>
          ))}
        </div>
      </div>

      {/* desktop: pinned book */}
      <div ref={ref} className="hidden book:block" style={{ height: `${N * 80 + 20}vh` }}>
        <div className="sticky top-0 h-screen flex flex-col justify-center px-10 py-20 short:pb-4">
          {heading}
          <div className="relative mx-auto mt-10 short:mt-4 w-full max-w-[1200px] h-[min(640px,62vh)] short:h-[min(540px,100vh-230px)] [perspective:2400px]">
            <div className={`${card} w-1/2 rounded-l-2xl`} style={{ background: 'linear-gradient(270deg, var(--gutter), transparent 48px), var(--card)', boxShadow: '0 0 0 1px var(--line)' }}>
              <p className="m-0 font-mono text-xs uppercase text-mute">Contents</p>
              <ol className="mt-6 short:mt-3 mb-0 p-0 list-none">
                {BOOK.map((p, k) => (
                  <li key={p.title}>
                    <button type="button" onClick={() => go(k)} className="w-full flex items-baseline gap-3 py-2.5 border-b border-line text-[22px] tracking-[-0.02em] text-left hover:opacity-70 transition-opacity">
                      <span>{p.title}</span>
                      <span className="flex-1 border-b border-dotted border-line2" />
                      <span className="font-mono text-[13px] text-mute">{pad2(k + 1)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {BOOK.map((p, k) => {
              const s = pageState(k, at)
              const nx = BOOK[k + 1] || p
              return (
                <div
                  key={p.title}
                  className="absolute left-1/2 top-0 w-1/2 h-full origin-left [transform-style:preserve-3d] transition-transform duration-[900ms] ease-[cubic-bezier(.77,0,.175,1)]"
                  style={{ transform: `rotateY(${s.rot}deg)`, zIndex: s.z }}
                  aria-hidden={k !== at}
                  inert={k !== at}
                >
                  <article className={`${card} rounded-r-2xl`} style={{ background: 'linear-gradient(90deg, var(--gutter), transparent 48px), var(--card)', boxShadow: '0 0 0 1px var(--line)' }}>
                    <Front p={p} k={k} />
                  </article>
                  <div className={`${card} rounded-l-2xl justify-between [transform:rotateY(180deg)]`} style={{ background: 'linear-gradient(270deg, var(--gutter), transparent 48px), var(--card)', boxShadow: '0 0 0 1px var(--line)' }}>
                    <p className="m-0 font-mono text-xs uppercase text-mute">Chapter {pad2(k + 2)}</p>
                    <p aria-hidden="true" className="m-0 text-[200px] xl:text-[260px] short:text-[180px] leading-[.8] tracking-[-0.06em] font-semibold text-transparent [-webkit-text-stroke:1px_var(--line2)]">{pad2(k + 2)}</p>
                    <div>
                      <p className="m-0 text-[40px] tracking-[-0.04em] font-semibold">{nx.title}</p>
                      <p className="mt-1.5 mb-0 text-mute">{nx.sub}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-8 short:mt-3 flex justify-center items-center gap-6">
            <button type="button" onClick={() => go(Math.max(0, at - 1))} disabled={at === 0} aria-label="Previous page" className="press w-11 h-11 rounded-full border border-line2 text-lg disabled:opacity-40">←</button>
            <span className="font-mono text-[13px] text-mute" aria-live="polite">{pad2(at + 1)} / {pad2(N)}</span>
            <button type="button" onClick={() => go(Math.min(N - 1, at + 1))} disabled={at === N - 1} aria-label="Next page" className="press w-11 h-11 rounded-full border border-line2 text-lg disabled:opacity-40">→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
