import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { PROJECTS, type Project } from '../lib/data'
import { useApp } from '../context/AppContext'
import { FadeIn, SectionHeading } from './primitives'
import { MockupFrame } from './mockups/MockupFrame'
import { cn } from '../lib/utils'

function WorkCard({ project, flip }: { project: Project; flip: boolean }) {
  const { openCase } = useApp()

  return (
    <FadeIn>
      <article className="group grid grid-cols-1 items-center gap-6 py-10 md:py-14 lg:grid-cols-2 lg:gap-12">
        {/* Mockup preview */}
        <button
          onClick={() => openCase(project.id)}
          aria-label={`Open case study: ${project.title}`}
          className={cn('block w-full text-left', flip && 'lg:order-2')}
        >
          <MockupFrame kind={project.mockup} />
        </button>

        {/* Copy */}
        <div className={cn(flip && 'lg:order-1')}>
          <div className="flex items-baseline gap-2 font-mono text-sm font-medium text-ink2 dark:text-dim">
            <span className="text-3xl font-medium tracking-tight text-ink dark:text-white">
              {project.index}
            </span>
            <span aria-hidden className="opacity-60">/ 04</span>
            <span className="ml-3 rounded-full border border-line px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-brand dark:border-linedark dark:text-white">
              {project.category}
            </span>
          </div>

          <h3 className="display mt-5 text-4xl text-ink transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-brand dark:text-white md:text-6xl">
            {project.title}
          </h3>
          <p className="mt-2 text-[16px] font-medium text-ink2 dark:text-dim">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink2 dark:text-dim">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-ink2 dark:text-dim">
            <span className="text-brand dark:text-white">Scope —</span> {project.scope}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => openCase(project.id)}
              className="btn-outline !px-6 !py-3 text-sm"
            >
              View case study
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper hover:shadow-[0_14px_30px_-12px_rgba(20,20,19,0.4)] dark:border-linedark dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-coal dark:hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.8)]"
              >
                <Github className="h-4 w-4" aria-hidden />
                Source
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </article>
    </FadeIn>
  )
}

export function SelectedWork() {
  return (
    <section id="work" className="bg-paper py-20 dark:bg-charcoal md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <SectionHeading
          kicker="— SELECTED WORK"
          title="Selected work (4)"
          right={
            <p className="hidden max-w-[240px] text-right font-mono text-[12px] leading-relaxed text-ink2 dark:text-dim md:block">
              EVERY CARD IS A LIVE, CODED PREVIEW — CLICK FOR THE FULL WALKTHROUGH
            </p>
          }
        />

        <div className="mt-4 divide-y divide-line dark:divide-linedark">
          {PROJECTS.map((p, i) => (
            <WorkCard key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
