import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Moon, Sun, X } from 'lucide-react'
import { CAPABILITIES, PROJECTS } from '../lib/data'
import { PROFILE } from '../config/assets'
import { useApp } from '../context/AppContext'
import { copyText, scrollToId } from '../lib/utils'
import { useBodyScrollLock } from './primitives'

const EASE = [0.22, 1, 0.36, 1] as const

const LINKS: Array<{ label: string; action: () => void; count?: string }> = []

/** Full-screen mobile navigation drawer. */
export function MobileMenu() {
  const {
    mobileNavOpen,
    setMobileNavOpen,
    openContact,
    theme,
    toggleTheme,
    pushToast,
  } = useApp()

  useBodyScrollLock(mobileNavOpen)

  const go = (id: string) => {
    setMobileNavOpen(false)
    window.setTimeout(() => scrollToId(id), 260)
  }

  const copyEmail = async () => {
    const ok = await copyText(PROFILE.email)
    pushToast(ok ? 'Email copied to clipboard' : 'Could not copy the email')
  }

  return (
    <AnimatePresence>
      {mobileNavOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[90] flex flex-col bg-paper dark:bg-charcoal lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          {/* Top row */}
          <div className="flex h-16 items-center justify-between border-b border-line px-5 dark:border-linedark">
            <span className="display text-[1.4rem] leading-none text-ink dark:text-white">
              Abhinav<span className="text-brand dark:text-white">.</span>
            </span>
            <button
              onClick={() => setMobileNavOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal"
            >
              <X className="h-4.5 w-4.5" aria-hidden />
            </button>
          </div>

          {/* Big links */}
          <nav className="flex-1 overflow-y-auto px-5 py-8">
            <ul className="space-y-1">
              {[
                { label: 'Works', count: `(${PROJECTS.length})`, id: 'work', index: '01' },
                { label: 'Capabilities', count: `(01–05)`, id: 'capabilities', index: '02' },
                { label: 'About', id: 'about', index: '03' },
                { label: 'Résumé', id: 'resume', index: '04' },
                { label: 'Contact', id: 'contact', index: '05', action: openContact },
              ].map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.055, duration: 0.5, ease: EASE }}
                  className="border-b border-line dark:border-linedark"
                >
                  <button
                    onClick={() => (l.action ? (setMobileNavOpen(false), l.action()) : go(l.id))}
                    className="flex w-full items-baseline gap-4 py-4 text-left"
                  >
                    <span className="font-mono text-[11px] font-medium text-brand dark:text-white">
                      {l.index}
                    </span>
                    <span className="flex-1 display text-4xl text-ink transition-transform duration-300 hover:translate-x-1.5 dark:text-white">
                      {l.label}
                    </span>
                    {l.count && (
                      <span className="font-mono text-[11px] text-ink2 dark:text-dim">
                        {l.count}
                      </span>
                    )}
                    <ArrowUpRight className="h-5 w-5 self-center text-ink2 dark:text-dim" aria-hidden />
                  </button>
                </motion.li>
              ))}
            </ul>

            {/* Capabilities quick list */}
            <p className="mono-label mt-8 text-ink2 dark:text-dim">CAPABILITIES</p>
            <ul className="mt-3 space-y-2">
              {CAPABILITIES.map((c) => (
                <li key={c.index} className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-brand dark:text-white">{c.index}</span>
                  <span className="text-sm font-semibold text-ink dark:text-white">{c.title}</span>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom utility block */}
          <div className="border-t border-line px-5 py-5 dark:border-linedark">
            <div className="flex items-center gap-2 font-mono text-[11px] text-ink2 dark:text-dim">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {PROFILE.location}
            </div>
            <button
              onClick={copyEmail}
              className="mt-3 inline-flex items-center gap-2 font-mono text-[12px] font-medium text-ink transition hover:text-brand dark:text-white dark:hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden />
              {PROFILE.email}
            </button>
            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13px] font-semibold text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-4 w-4" aria-hidden /> Dark mode
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4" aria-hidden /> Light mode
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
