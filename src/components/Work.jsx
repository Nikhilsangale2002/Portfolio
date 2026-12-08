import { img, LATEST } from '../data'

function Tile({ src, alt, ratio, fit, children }) {
  return (
    <a href="#cases" className="tile block">
      <div className="rounded-[20px] overflow-hidden bg-card grid place-items-center" style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt} loading="lazy" className={`shot ${fit}`} />
      </div>
      <p className="mt-4 text-[17px] leading-[1.45]">{children}</p>
    </a>
  )
}

const cover = 'w-full h-full object-cover object-left-top'

export default function Work() {
  return (
    <section id="work" className="relative py-28 md:py-40 px-5 md:px-10">
      <p className="eyebrow mb-8"><b>01</b><i />Work</p>
      <h2 className="m-0 max-w-[26ch] text-[34px] md:text-[56px] leading-[1.05] tracking-[-0.035em] font-semibold">
        Selected work.{' '}
        <span className="font-serif font-normal text-fg2">Products in people's hands, from a voice companion that calls you to a home for your reading life.</span>
      </h2>

      <div className="mt-16 md:mt-24 grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_300px] items-start">
        <div className="flex flex-col gap-16">
          <Tile src={img.ccStore1} alt="CareCaller on iPhone: Talk it out. Any hour." ratio="4 / 5" fit="h-[88%] rounded-2xl">
            <strong className="font-semibold">CareCaller</strong>{' '}
            <span className="text-mute">An AI companion you call and talk to out loud, in real time. iPhone and Android.</span>
          </Tile>
          <Tile src={img.rcCover} alt="Reclaim: the agentic recommerce engine for fashion" ratio="4 / 5" fit="w-full h-full object-cover object-left">
            <strong className="font-semibold">Reclaim</strong>{' '}
            <span className="text-mute">The agentic recommerce engine for fashion: resale, repair and recycling for brands.</span>
          </Tile>
        </div>

        <div className="flex flex-col gap-16 md:mt-40">
          <Tile src={img.bkLanding} alt="Bookmarked landing page" ratio="4 / 3" fit={cover}>
            <strong className="font-semibold">Bookmarked</strong>{' '}
            <span className="text-mute">Find a book, track every page and talk it through. Web, in development.</span>
          </Tile>
          <Tile src={img.ccAdmin} alt="CareCaller admin console" ratio="4 / 3" fit={cover}>
            <strong className="font-semibold">CareCaller Admin</strong>{' '}
            <span className="text-mute">Users, talk time, call health and campaigns in one console.</span>
          </Tile>
        </div>

        <aside aria-labelledby="latest" className="md:col-span-2 lg:col-span-1 lg:sticky lg:top-24">
          <h3 id="latest" className="m-0 mb-6 text-[15px] font-semibold">Latest</h3>
          {LATEST.map((n) => (
            <a key={n.date} href="#cases" className="group grid grid-cols-[72px_1fr] gap-4 py-4 border-t border-line">
              <span className="h-24 rounded-[10px] overflow-hidden bg-card block">
                <img src={n.src} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase text-mute">{n.date} · CareCaller</span>
                <span className="block mt-1.5 text-[15px] leading-[1.35] font-medium group-hover:underline underline-offset-[3px]">{n.title}</span>
              </span>
            </a>
          ))}
          <a href="#cases" className="press mt-4 inline-flex px-[18px] py-2.5 rounded-full bg-pill text-[13px] font-medium">All case studies</a>
        </aside>
      </div>
    </section>
  )
}
