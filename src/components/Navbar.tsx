import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Moon, Sun } from 'lucide-react'
import { CAPABILITIES, PROJECTS } from '../lib/data'
import { useApp } from '../context/AppContext'
import { scrollToId, cn } from '../lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal"
    >
      {children}
    </button>
  )
}

/** Capabilities mega-dropdown (01–05). */
function CapabilitiesMenu({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const wrap = useRef<HTMLDivElement>(null)

  const enter = () => {
    window.clearTimeout(timer.current)
    setOpen(true)
  }
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(false), 140)
  }

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div ref={wrap} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        onClick={() => {
          setOpen((v) => !v)
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14.5px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-ink/[0.05] hover:text-brand dark:text-white dark:hover:bg-white/10 dark:hover:text-white"
      >
        Capabilities
        <span className="rounded-full border border-line px-2 py-px font-mono text-[10.5px] font-medium text-ink2 dark:border-linedark dark:text-dim">
          01–05
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="absolute left-1/2 top-full z-50 w-[440px] -translate-x-1/2 pt-3"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_24px_60px_-20px_rgba(20,20,19,0.35)] dark:border-linedark dark:bg-graphite dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.7)]">
              <p className="mono-label border-b border-line px-5 py-3.5 text-ink2 dark:border-linedark dark:text-dim">
                Five things I do well
              </p>
              <ul>
                {CAPABILITIES.map((c) => (
                  <li key={c.index}>
                    <button
                      onClick={() => {
                        setOpen(false)
                        scrollToId('capabilities')
                        onNavigate()
                      }}
                      className="group flex w-full items-center gap-4 px-5 py-3 text-left transition hover:bg-surface dark:hover:bg-graphite2"
                    >
                      <span className="font-mono text-[11px] font-medium text-brand dark:text-white">
                        {c.index}
                      </span>
                      <span className="flex-1 text-sm font-semibold tracking-tight text-ink dark:text-white">
                        {c.title}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 -translate-x-1 text-ink2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 dark:text-white"
                        aria-hidden
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Navbar() {
  const { theme, toggleTheme, openContact, setMobileNavOpen } = useApp()

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md dark:border-linedark dark:bg-charcoal/85">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="display text-[1.4rem] leading-none text-ink transition hover:-translate-y-0.5 hover:text-brand dark:text-white"
        >
          Abhinav<span className="text-brand dark:text-white">.</span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex">
          <button
            onClick={() => scrollToId('work')}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14.5px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-ink/[0.05] hover:text-brand dark:text-white dark:hover:bg-white/10 dark:hover:text-white"
          >
            Works
            <span className="rounded-full border border-line px-2 py-px font-mono text-[10.5px] font-medium text-ink2 dark:border-linedark dark:text-dim">
              ({PROJECTS.length})
            </span>
          </button>
          <CapabilitiesMenu onNavigate={() => undefined} />
          <button
            onClick={() => scrollToId('about')}
            className="rounded-full px-3.5 py-2 text-[14.5px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-ink/[0.05] hover:text-brand dark:text-white dark:hover:bg-white/10 dark:hover:text-white"
          >
            About
          </button>
          <button
            onClick={openContact}
            className="rounded-full px-3.5 py-2 text-[14.5px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-ink/[0.05] hover:text-brand dark:text-white dark:hover:bg-white/10 dark:hover:text-white"
          >
            Contact
          </button>
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-2">
          <IconButton
            label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            onClick={toggleTheme}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="inline-flex"
              >
                {theme === 'light' ? (
                  <Moon className="h-4 w-4" aria-hidden />
                ) : (
                  <Sun className="h-4 w-4" aria-hidden />
                )}
              </motion.span>
            </AnimatePresence>
          </IconButton>

          <button
            onClick={openContact}
            className="btn-primary hidden !px-5 !py-2 text-[14px] md:inline-flex"
          >
            Get in touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal lg:hidden"
          >
            <span className="flex flex-col items-end gap-[5px]" aria-hidden>
              <span className="block h-[1.5px] w-4 bg-current" />
              <span className="block h-[1.5px] w-4 bg-current" />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
