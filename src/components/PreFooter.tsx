import { Copy } from 'lucide-react'
import { ORANGE_PORTRAIT_URL, PROFILE } from '../config/assets'
import { useApp } from '../context/AppContext'
import { copyText } from '../lib/utils'
import { FadeIn } from './primitives'
import { SmartImage } from './SmartImage'

export function PreFooter() {
  const { openContact, pushToast } = useApp()

  const copyEmail = async () => {
    const ok = await copyText(PROFILE.email)
    pushToast(ok ? 'Email copied to clipboard' : 'Could not copy the email')
  }

  return (
    <section id="contact" className="bg-paper pb-4 pt-20 dark:bg-inkblack md:pb-6 md:pt-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <FadeIn>
          <div className="pop-card grid overflow-hidden rounded-[28px] lg:grid-cols-[1.25fr_0.75fr]">
            {/* Copy side */}
            <div className="bg-brand p-8 dark:bg-graphite2 md:p-12 lg:p-14">
              <p className="mono-label text-white/85 dark:text-dim">— START A CONVERSATION</p>
              <h2 className="display mt-6 max-w-2xl pb-1 text-4xl text-white md:text-6xl">
                Your next conversation starts with one short email.
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={openContact}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-paper hover:shadow-[0_16px_34px_-14px_rgba(0,0,0,0.45)] dark:bg-white dark:text-coal dark:hover:bg-silver"
                >
                  Write to me
                  <span aria-hidden>→</span>
                </button>

                <button
                  onClick={copyEmail}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-mono text-[13px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/10 dark:border-linedark dark:text-white dark:hover:bg-white/10"
                  title="Copy email address"
                >
                  {PROFILE.email}
                  <Copy className="h-3.5 w-3.5 opacity-70 transition group-hover:opacity-100" aria-hidden />
                </button>
              </div>

              <p className="mt-8 max-w-md font-mono text-xs leading-relaxed tracking-wide text-white/75 dark:text-dim">
                EMAILS GET READ THE SAME DAY — LINKEDIN AND GITHUB ARE LINKED BELOW IF YOU PREFER
                TO LURK FIRST.
              </p>
            </div>

            {/* Portrait side */}
            <div className="group relative min-h-[280px] overflow-hidden bg-brand dark:bg-graphite2 lg:min-h-full">
              <SmartImage
                src={ORANGE_PORTRAIT_URL}
                alt="Illustrated portrait of Abhinav on a warm orange backdrop"
                monogramSize="text-8xl"
                imgClassName="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] dark:grayscale dark:contrast-[1.1]"
                className="absolute inset-0"
              />
              {/* Blend the panel seam gracefully */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-10 bg-gradient-to-r from-black/10 to-transparent lg:block"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
