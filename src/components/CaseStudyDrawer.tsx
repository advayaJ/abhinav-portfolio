import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Github, X } from 'lucide-react'
import { PROJECTS } from '../lib/data'
import { useApp } from '../context/AppContext'
import { useBodyScrollLock } from './primitives'
import { MockupFrame } from './mockups/MockupFrame'

const EASE = [0.22, 1, 0.36, 1] as const

/** Slide-over case study with the full technical walkthrough. */
export function CaseStudyDrawer() {
  const { activeProjectId, closeCase } = useApp()
  useBodyScrollLock(!!activeProjectId)

  const project = PROJECTS.find((p) => p.id === activeProjectId) ?? null

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[95]" role="dialog" aria-modal="true" aria-label={`Case study: ${project.title}`}>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCase}
            aria-label="Close case study"
            className="absolute inset-0 bg-ink/45 backdrop-blur-[6px] dark:bg-void/75"
          />

          <motion.aside
            initial={{ x: '104%' }}
            animate={{ x: 0 }}
            exit={{ x: '104%' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col border-l border-line bg-paper dark:border-linedark dark:bg-charcoal"
          >
            {/* Sticky header */}
            <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4 dark:border-linedark md:px-8">
              <div className="flex items-baseline gap-2.5 font-mono text-[12px] font-medium text-ink2 dark:text-dim">
                <span className="text-xl font-medium text-ink dark:text-white">{project.index}</span>
                <span aria-hidden className="opacity-60">/ 04</span>
                <span className="ml-2 rounded-full border border-line px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-brand dark:border-linedark dark:text-white">
                  {project.category}
                </span>
              </div>
              <button
                onClick={closeCase}
                aria-label="Close"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-8 dark:px-8">
              <h2 className="display pb-1 text-4xl text-ink dark:text-white md:text-5xl">
                {project.title}
              </h2>
              <p className="mt-2 text-[16px] font-medium text-ink2 dark:text-dim">
                {project.subtitle}
              </p>

              <div className="mt-7">
                <MockupFrame kind={project.mockup} compact />
              </div>

              {/* Overview */}
              <div className="mt-9">
                <p className="mono-label text-ink2 dark:text-dim">OVERVIEW</p>
                <p className="mt-3 text-[16px] leading-relaxed text-ink dark:text-white/90">
                  {project.overview}
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-8">
                <p className="mono-label text-ink2 dark:text-dim">WHAT IT INCLUDES</p>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand dark:bg-white/10 dark:text-white">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      <span className="text-[15.5px] leading-relaxed text-ink2 dark:text-dim">
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mt-8">
                <p className="mono-label text-ink2 dark:text-dim">STACK</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-3 font-mono text-[11px] tracking-wide text-ink2 dark:text-dim">
                  {project.stackNote}
                </p>
              </div>

              {/* Scope + links */}
              <div className="pop-card mt-8 rounded-2xl border border-line bg-card p-5 dark:border-linedark dark:bg-graphite">
                <p className="mono-label text-ink2 dark:text-dim">SCOPE</p>
                <p className="mt-2 text-[15.5px] font-semibold text-ink dark:text-white">
                  {project.scope}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary !px-5 !py-2.5 text-[13.5px]"
                    >
                      <Github className="h-4 w-4" aria-hidden />
                      Explore the source
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ) : (
                    <p className="font-mono text-xs leading-relaxed text-ink2 dark:text-dim">
                      {project.privateNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
