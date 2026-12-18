import { ArrowUp, ArrowUpRight, Copy } from 'lucide-react'
import { PROFILE } from '../config/assets'
import { CAPABILITIES } from '../lib/data'
import { useApp } from '../context/AppContext'
import { copyText, scrollToId } from '../lib/utils'
import { FadeIn } from './primitives'

/** Monumental footer: 4 columns + edge-to-edge giant wordmark. */
export function Footer() {
  const { pushToast } = useApp()

  const copyEmail = async () => {
    const ok = await copyText(PROFILE.email)
    pushToast(ok ? 'Email copied to clipboard' : 'Could not copy the email')
  }

  return (
    <footer className="bg-ink pb-8 pt-16 dark:bg-void md:pt-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        {/* Columns */}
        <FadeIn>
          <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-12 md:grid-cols-4">
            {/* Say hello */}
            <div className="col-span-2 md:col-span-1">
              <p className="mono-label text-white/50">SAY HELLO</p>
              <button
                onClick={copyEmail}
                className="mt-4 inline-flex items-center gap-2 text-[17px] font-semibold tracking-tight text-white transition hover:-translate-y-0.5 hover:text-white hover:underline hover:decoration-white/40 hover:underline-offset-4"
                title="Copy email address"
              >
                <Copy className="h-4 w-4 text-white/50" aria-hidden />
                <span className="break-all">{PROFILE.email}</span>
              </button>
              <p className="mt-3 font-mono text-xs tracking-wide text-white/50">
                {PROFILE.location} · India
              </p>
            </div>

            {/* Site */}
            <div>
              <p className="mono-label text-white/50">SITE</p>
              <ul className="mt-4 space-y-2.5">
                {[
                  ['Works', 'work'],
                  ['Capabilities', 'capabilities'],
                  ['About', 'about'],
                  ['Résumé', 'resume'],
                  ['Questions', 'faq'],
                ].map(([label, id]) => (
                  <li key={id}>
                    <button
                      onClick={() => scrollToId(id)}
                      className="inline-flex items-center text-[15px] font-medium text-white/80 transition hover:translate-x-1 hover:text-white"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Capabilities */}
            <div>
              <p className="mono-label text-white/50">CAPABILITIES</p>
              <ul className="mt-4 space-y-2.5">
                {CAPABILITIES.map((c) => (
                  <li key={c.index}>
                    <button
                      onClick={() => scrollToId('capabilities')}
                      className="group flex items-baseline gap-2 text-left transition hover:translate-x-1"
                    >
                      <span className="font-mono text-[11px] text-white/45">{c.index}</span>
                      <span className="text-[15px] font-medium text-white/80 transition group-hover:text-white">
                        {c.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Follow */}
            <div>
              <p className="mono-label text-white/50">FOLLOW</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/80 transition hover:text-white hover:underline hover:decoration-white/40 hover:underline-offset-4"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/80 transition hover:text-white hover:underline hover:decoration-white/40 hover:underline-offset-4"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* Monumental wordmark */}
        <div className="py-10 md:py-14" aria-hidden>
          <svg viewBox="0 0 200 30" preserveAspectRatio="none" className="block h-auto w-full">
            <text
              x="0"
              y="26"
              textLength="200"
              lengthAdjust="spacingAndGlyphs"
              fontSize="28"
              fill="#FFFFFF"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              ABHINAV
            </text>
          </svg>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center">
          <p className="font-mono text-xs tracking-wide text-white/50">
            © 2026 {PROFILE.name}. Full-Stack Web Development.
          </p>
          <div className="flex items-center gap-5">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white/70 transition hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
