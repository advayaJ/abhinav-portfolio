import { ABOUT_PHOTO_URL } from '../config/assets'
import { FadeIn } from './primitives'
import { SmartImage } from './SmartImage'

export function About() {
  return (
    <section id="about" className="bg-paper py-20 dark:bg-inkblack md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Portrait frame */}
          <FadeIn>
            <figure className="pop-card group relative overflow-hidden rounded-[28px] border border-line dark:border-linedark">
              <div className="aspect-[4/5] overflow-hidden">
                <SmartImage
                  src={ABOUT_PHOTO_URL}
                  alt="Studio portrait of Abhinav Jakati at his workspace"
                  monogramSize="text-9xl"
                  imgClassName="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045] dark:grayscale dark:contrast-[1.06]"
                  className="h-full w-full"
                />
              </div>
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/45 px-4 py-1.5 font-mono text-[11px] font-medium tracking-wide text-white backdrop-blur-md">
                Abhinav · Bengaluru
              </figcaption>
            </figure>
          </FadeIn>

          {/* Copy */}
          <div className="lg:pt-6">
            <FadeIn>
              <p className="mono-label mb-4 flex items-center gap-2 text-ink2 dark:text-dim">
                <span aria-hidden className="inline-block h-[6px] w-[6px] rounded-full bg-brand dark:bg-white" />
                — ABOUT
              </p>
              <h2 className="display max-w-3xl pb-1 text-4xl text-ink dark:text-white sm:text-5xl md:text-[4.2rem]">
                Abhinav Santosh Jakati
              </h2>
              <p className="mt-4 max-w-2xl text-xl font-semibold tracking-[-0.02em] text-ink dark:text-white md:text-2xl">
                I care about the details nobody notices until they break.
              </p>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="mt-7 max-w-2xl space-y-5 text-[17px] leading-relaxed text-ink2 dark:text-dim">
                <p>
                  I’m a Computer Science and Engineering (Data Science) undergraduate at Bangalore
                  Institute of Technology in Bengaluru. I enjoy taking complex ideas from raw
                  schemas and backend logic to responsive, polished web interfaces.
                </p>
                <p>
                  A piece of software is complete only when it works as cleanly as it looks: fast,
                  structured, and reliable. That belief shows up in the way I build — typed
                  codebases, deliberate data models, and interfaces that hold up on every screen.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.14}>
              <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="pop-card rounded-2xl border border-line bg-card p-5 hover:bg-surface dark:border-linedark dark:bg-graphite dark:hover:bg-[#2b2b31]">
                  <p className="mono-label text-ink2 dark:text-dim">DEGREE</p>
                  <p className="mt-2 text-[15px] font-semibold text-ink dark:text-white">
                    B.E. · CSE (Data Science)
                  </p>
                  <p className="mt-1 font-mono text-xs text-ink2 dark:text-dim">
                    2024 – 2028 · 5th Semester
                  </p>
                </div>
                <div className="pop-card rounded-2xl border border-line bg-card p-5 hover:bg-surface dark:border-linedark dark:bg-graphite dark:hover:bg-[#2b2b31]">
                  <p className="mono-label text-ink2 dark:text-dim">CAMPUS</p>
                  <p className="mt-2 text-[15px] font-semibold text-ink dark:text-white">
                    Bangalore Institute of Technology
                  </p>
                  <p className="mt-1 font-mono text-xs text-ink2 dark:text-dim">
                    Bengaluru, Karnataka
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
