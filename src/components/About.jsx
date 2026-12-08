import photo from '../assets/NIKHIL.webp'
import { SKILLS } from '../data'

const STATS = [['2+', 'Years shipping'], ['10+', 'Projects'], ['25+', 'Technologies']]

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40 px-5 md:px-10">
      <p className="eyebrow mb-8"><b>03</b><i />About</p>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20 items-start">
        <figure className="m-0 max-w-md lg:max-w-none">
          <img src={photo} alt="Nikhil Sangale" loading="lazy" className="w-full aspect-[4/5] object-cover rounded-[20px] grayscale contrast-[1.05]" style={{ boxShadow: '0 0 0 1px var(--line)' }} />
          <figcaption className="mt-3 flex justify-between font-mono text-xs uppercase text-mute"><span>Nikhil Sangale</span><span>Pune, India</span></figcaption>
        </figure>
        <div>
          <h2 className="m-0 text-[34px] md:text-[64px] leading-[1.02] tracking-[-0.04em] font-semibold">
            I design and ship full-stack products, <span className="text-mute">from API architecture to production AI.</span>
          </h2>
          <p className="mt-10 mb-0 max-w-[58ch] text-lg md:text-[19px] leading-[1.6] text-fg2">Full Stack Developer and AI/GenAI Engineer with 2+ years building scalable web apps and production AI features: LLM integration, RAG pipelines and real-time voice systems.</p>
          <p className="mt-5 mb-0 max-w-[58ch] text-lg md:text-[19px] leading-[1.6] text-fg2">I own the whole lifecycle: system architecture, API design and containerized deployment on AWS with Docker and CI/CD, with a record of 99.9% uptime and sub-100ms latency.</p>

          <div className="mt-14 grid grid-cols-3 border-y border-line">
            {STATS.map(([n, l], i) => (
              <div key={l} className={`py-7 ${i ? 'pl-4 md:pl-7 border-l border-line' : ''}`}>
                <p className="m-0 font-mono text-[32px] md:text-[44px] tracking-[-0.03em]">{n}</p>
                <p className="mt-2 mb-0 font-mono text-xs uppercase text-mute">{l}</p>
              </div>
            ))}
          </div>

          <dl className="mt-14 mb-0">
            {SKILLS.map(([k, v], i) => (
              <div key={k} className={`grid md:grid-cols-[160px_1fr] gap-2 md:gap-6 py-4 border-t border-line ${i === SKILLS.length - 1 ? 'border-b' : ''}`}>
                <dt className="font-mono text-xs uppercase text-mute pt-[3px]">{k}</dt>
                <dd className="m-0 text-fg2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
