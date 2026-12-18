import { FadeIn, SectionHeading } from './primitives'
import { MANIFESTO_COLUMNS, TECH_PILLS } from '../lib/data'

export function Manifesto() {
  return (
    <section className="relative bg-paper py-20 dark:bg-inkblack md:py-28" id="approach">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        {/* Quote */}
        <FadeIn>
          <figure className="mx-auto max-w-4xl text-center">
            <p className="mono-label mb-6 justify-center text-ink2 dark:text-dim">
              — THE STANDARD
            </p>
            <blockquote className="text-[2rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink dark:text-white md:text-[3.05rem]">
              “Good software feels effortless on the surface because every layer underneath is
              engineered{' '}
              <span className="relative inline-block text-brand dark:text-white">
                with care.
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-[3px] w-full bg-brand/70 dark:bg-white/40"
                />
              </span>
              ”
            </blockquote>
          </figure>
        </FadeIn>

        {/* Tech strip */}
        <FadeIn delay={0.08}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 md:mt-14">
            {TECH_PILLS.map((t) => (
              <span key={t} className="chip">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand dark:bg-white" />
                {t}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* 3-column manifesto */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-3">
          {MANIFESTO_COLUMNS.map((col, i) => (
            <FadeIn key={col.index} delay={i * 0.08} className="h-full">
              <div className="pop-card group flex h-full flex-col gap-4 rounded-3xl border border-line bg-card p-7 hover:bg-surface dark:border-linedark dark:bg-graphite dark:hover:bg-[#2b2b31] md:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-medium text-brand dark:text-white transition-transform duration-300 group-hover:scale-125 inline-block origin-left">
                    {col.index}
                  </span>
                  <h3 className="text-[1.35rem] font-bold tracking-[-0.02em] text-ink transition-transform duration-300 group-hover:translate-x-1 dark:text-white">
                    {col.title}
                  </h3>
                </div>
                <p className="text-[15.5px] leading-relaxed text-ink2 dark:text-dim">{col.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
