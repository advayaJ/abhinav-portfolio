import { useState } from 'react'
import { motion } from 'framer-motion'
import { CAPABILITIES } from '../lib/data'
import { FadeIn } from './primitives'
import { cn } from '../lib/utils'

/** "Five Things I Do Well" — interactive counter items. */
export function Capabilities() {
  const [active, setActive] = useState(0)
  const activeCap = CAPABILITIES[active]

  return (
    <section id="capabilities" className="bg-card py-20 dark:bg-alabaster md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mono-label mb-4 flex items-center gap-2 text-ink2 dark:text-coal2">
                <span aria-hidden className="inline-block h-[6px] w-[6px] rounded-full bg-brand dark:bg-coal" />
                — CAPABILITIES
              </p>
              <h2 className="display max-w-4xl pb-1 text-5xl text-ink dark:text-coal sm:text-6xl md:text-7xl">
                Five things I do well
              </h2>
            </div>

            {/* Live counter */}
            <div className="flex items-baseline gap-1 font-mono text-ink dark:text-coal" aria-live="polite">
              <motion.span
                key={activeCap.index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-6xl font-medium tracking-tight text-brand dark:text-coal md:text-7xl"
              >
                {activeCap.index}
              </motion.span>
              <span className="ml-2 text-3xl opacity-40 md:text-4xl">/ 05</span>
            </div>
          </div>
        </FadeIn>

        {/* Items */}
        <FadeIn delay={0.1}>
          <ul className="mt-12 divide-y divide-line border-y border-line dark:divide-linedark dark:border-linedark">
            {CAPABILITIES.map((cap, i) => {
              const isActive = i === active
              return (
                <li key={cap.index}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group grid w-full grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-2 rounded-2xl px-3 py-6 text-left outline-none transition-colors duration-300 hover:bg-surface dark:hover:bg-white md:-mx-3 md:grid-cols-[92px_1fr_auto] md:px-4 md:py-7"
                    aria-expanded={isActive}
                  >
                    {/* Latin index */}
                    <span
                      className={cn(
                        'font-mono text-sm font-medium transition-colors md:text-base',
                        isActive ? 'text-brand dark:text-coal' : 'text-ink2/60 dark:text-coal2/60',
                      )}
                    >
                      {cap.index}
                    </span>

                    <span className="col-span-2 md:col-span-1 md:block">
                      <span
                        className={cn(
                          'display block text-[1.75rem] transition-all duration-300 md:text-4xl',
                          isActive
                            ? 'translate-x-1 text-ink dark:text-coal'
                            : 'text-ink/55 dark:text-coal/45 group-hover:translate-x-1.5 group-hover:text-ink dark:group-hover:text-coal',
                        )}
                      >
                        {cap.title}
                      </span>
                      <span
                        className={cn(
                          'mt-1.5 block max-w-2xl text-[15.5px] leading-relaxed transition-opacity duration-300',
                          isActive
                            ? 'text-ink2 opacity-100 dark:text-coal2'
                            : 'text-ink2 opacity-70 dark:text-coal2/70',
                        )}
                      >
                        {cap.description}
                      </span>
                    </span>

                    {/* Arrow affordance */}
                    <span
                      aria-hidden
                      className={cn(
                        'hidden h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 md:flex',
                        isActive
                          ? 'scale-110 border-brand bg-brand text-white dark:border-coal dark:bg-coal dark:text-white'
                          : 'border-line text-ink2/50 group-hover:scale-110 group-hover:border-brand/60 group-hover:text-brand dark:border-coal/20 dark:text-coal2/50 dark:group-hover:border-coal/60 dark:group-hover:text-coal',
                      )}
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M4 12L12 4M12 4H6M12 4v6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
