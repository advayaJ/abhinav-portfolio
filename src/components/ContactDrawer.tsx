import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, X } from 'lucide-react'
import { PROFILE } from '../config/assets'
import { useApp } from '../context/AppContext'
import { copyText } from '../lib/utils'
import { useBodyScrollLock } from './primitives'

const EASE = [0.22, 1, 0.36, 1] as const

/** Right slide-over contact panel. */
export function ContactDrawer() {
  const { contactOpen, closeContact, pushToast } = useApp()
  useBodyScrollLock(contactOpen)

  const copyEmail = async () => {
    const ok = await copyText(PROFILE.email)
    pushToast(ok ? 'Email copied to clipboard' : 'Could not copy the email')
  }

  return (
    <AnimatePresence>
      {contactOpen && (
        <div className="fixed inset-0 z-[95]" role="dialog" aria-modal="true" aria-label="Contact">
          {/* Backdrop */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeContact}
            aria-label="Close contact panel"
            className="absolute inset-0 bg-ink/45 backdrop-blur-[6px] dark:bg-void/75"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '104%' }}
            animate={{ x: 0 }}
            exit={{ x: '104%' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-paper dark:border-linedark dark:bg-charcoal"
          >
            <div className="flex items-center justify-between border-b border-line px-7 py-5 dark:border-linedark">
              <p className="mono-label text-ink2 dark:text-dim">— CONTACT</p>
              <button
                onClick={closeContact}
                aria-label="Close"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-8">
              <h2 className="display pb-1 text-4xl text-ink dark:text-white">
                Let’s build something structured.
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink2 dark:text-dim">
                One short email is all it takes. Reach out about a full-stack build, a frontend
                interface, or a hackathon collaboration — I read everything personally.
              </p>

              {/* Email row */}
              <div className="pop-card mt-8 rounded-2xl border border-line bg-card p-5 dark:border-linedark dark:bg-graphite">
                <p className="mono-label text-ink2 dark:text-dim">EMAIL</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all text-[17px] font-semibold tracking-tight text-ink underline decoration-line underline-offset-4 transition hover:decoration-brand dark:text-white dark:decoration-linedark dark:hover:decoration-white"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] font-medium text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden />
                    Copy
                  </button>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-4 space-y-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-line bg-card p-5 pop-card hover:bg-surface dark:border-linedark dark:bg-graphite dark:hover:bg-[#2b2b31]"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-ink dark:text-white" aria-hidden />
                    <span className="text-[16px] font-semibold text-ink dark:text-white">
                      LinkedIn
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink2 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-dim" aria-hidden />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-line bg-card p-5 pop-card hover:bg-surface dark:border-linedark dark:bg-graphite dark:hover:bg-[#2b2b31]"
                >
                  <span className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-ink dark:text-white" aria-hidden />
                    <span className="text-[16px] font-semibold text-ink dark:text-white">GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink2 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-dim" aria-hidden />
                </a>
              </div>
            </div>

            <div className="border-t border-line px-7 py-5 dark:border-linedark">
              <p className="flex items-center gap-2 font-mono text-[11px] text-ink2 dark:text-dim">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {PROFILE.location} · Working worldwide, remotely
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
