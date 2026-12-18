import { PROCESS } from '../lib/data'
import { FadeIn, SectionHeading } from './primitives'

/** Engineering process — four dual-script stage cards. */
export function Process() {
  return (
    <section id="process" className="bg-paper py-20 dark:bg-charcoal md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <SectionHeading
          kicker="— ENGINEERING PROCESS"
          title="Engineering process"
          right={
            <p className="hidden max-w-[260px] text-right font-mono text-[12px] leading-relaxed text-ink2 dark:text-dim md:block">
              FOUR STAGES, BLANK SCREEN TO WORKING BUILD
            </p>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <FadeIn key={step.index} delay={i * 0.08} className="h-full">
              <div className="pop-card group flex h-full flex-col rounded-3xl border border-line bg-card p-6 hover:bg-surface dark:border-linedark dark:bg-graphite dark:hover:bg-[#2b2b31] md:p-7">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-base font-medium text-brand transition-transform duration-300 group-hover:scale-125 inline-block origin-left dark:text-white">
                    {step.index}
                  </span>
                </div>
                <h3 className="display mt-6 text-[1.5rem] text-ink transition-transform duration-300 group-hover:translate-x-1 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink2 dark:text-dim">
                  {step.description}
                </p>
                <div
                  aria-hidden
                  className="mt-auto pt-6"
                >
                  <div className="h-px w-full bg-line transition-colors duration-500 group-hover:bg-brand dark:bg-linedark dark:group-hover:bg-white" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
