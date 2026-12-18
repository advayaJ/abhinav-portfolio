import { ArrowUpRight, FileDown } from 'lucide-react'
import { RESUME_PDF_URL, PROFILE } from '../config/assets'
import { RESUME_ROWS, TOOLS } from '../lib/data'
import { useApp } from '../context/AppContext'
import { FadeIn, SectionHeading } from './primitives'

export function ResumeSection() {
  const { openResume } = useApp()

  return (
    <section id="resume" className="bg-surface py-20 dark:bg-charcoal md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <SectionHeading
          kicker="— RÉSUMÉ"
          title="Structured résumé"
          right={
            <p className="hidden font-mono text-xs tracking-wide text-ink2 dark:text-dim md:block">
              PDF · 1 PAGE · BENGALURU, INDIA
            </p>
          }
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Identity column */}
          <FadeIn>
            <div className="lg:sticky lg:top-28">
              <h3 className="display pb-1 text-3xl text-ink dark:text-white md:text-[2.6rem]">
                {PROFILE.name}
              </h3>
              <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink2 dark:text-dim">
                Full-Stack Developer building database-backed web applications and clean
                interfaces.
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-ink2 dark:text-dim">
                PDF · 1 page · Bengaluru, India
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={RESUME_PDF_URL} download="Abhinav_Jakati_Resume.pdf" className="btn-primary text-[15px]">
                  <FileDown className="h-4 w-4" aria-hidden />
                  Download CV
                </a>
                <button onClick={openResume} className="btn-outline text-[15px]">
                  View in browser
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <div className="pop-card mt-8 rounded-2xl border border-line bg-card p-5 dark:border-linedark dark:bg-graphite">
                <p className="mono-label text-ink2 dark:text-dim">TOOLBOX</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {TOOLS.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11.5px] text-ink2 transition hover:-translate-y-0.5 hover:text-ink dark:border-linedark dark:bg-charcoal dark:text-dim dark:hover:text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Printed-sheet column */}
          <FadeIn delay={0.08}>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_24px_60px_-28px_rgba(20,20,19,0.35)] dark:border-linedark dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] md:p-9">
              {/* Sheet header */}
              <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-5 dark:border-coal">
                <div>
                  <p className="display text-[1.9rem] text-ink dark:text-coal md:text-[2.4rem]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-2 font-mono text-xs tracking-wide text-coal2">
                    {PROFILE.email} · {PROFILE.location}
                  </p>
                </div>
                <p className="rounded-full bg-brand/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand dark:bg-coal/10 dark:text-coal2">
                  Full-Stack Developer
                </p>
              </div>

              {/* Rows */}
              <dl className="divide-y divide-[rgba(20,20,19,0.08)]">
                {RESUME_ROWS.map((row) => (
                  <div key={row.label} className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[110px_1fr] sm:gap-5">
                    <dt className="mono-label pt-1 text-coal2">{row.label}</dt>
                    <dd>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-[16.5px] font-bold tracking-tight text-ink dark:text-coal">
                          {row.title}
                        </p>
                        <p className="font-mono text-xs font-medium text-coal2">{row.meta}</p>
                      </div>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-coal2">
                        {row.description}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Sheet footer */}
              <div className="flex items-center justify-between gap-3 border-t border-[rgba(20,20,19,0.08)] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-coal2">
                  References & source code available on request
                </p>
                <p className="font-mono text-[11px] text-coal2/70">github.com/advayaJ</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
