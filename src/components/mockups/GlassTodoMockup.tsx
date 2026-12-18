import { Check, Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

/* ------------------------------------------------------------------ */
/* 04 — Glassmorphism To-Do: frosted checklist cards                    */
/* ------------------------------------------------------------------ */

const TASKS = [
  { label: 'Ship NestJS approval endpoints', done: true, tag: 'work' },
  { label: 'Review Prisma schema diff', done: true, tag: 'work' },
  { label: 'Evening run — 5km', done: false, tag: 'life' },
  { label: 'Read: API design patterns', done: false, tag: 'study' },
]

export function GlassTodoMockup() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-line dark:border-linedark">
      {/* Gradient backdrop behind the glass */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand/25 via-surface to-silver/60 dark:from-graphite dark:via-charcoal dark:to-void" aria-hidden />
      <div className="absolute -left-8 top-6 h-28 w-28 rounded-full bg-brand/35 blur-2xl dark:bg-white/10" aria-hidden />
      <div className="absolute -right-6 bottom-4 h-24 w-24 rounded-full bg-sky-400/25 blur-2xl dark:bg-white/[0.07]" aria-hidden />

      {/* Glass card */}
      <div className="relative m-4 rounded-2xl border border-white/50 bg-white/55 p-4 shadow-[0_16px_40px_-16px_rgba(20,20,19,0.3)] backdrop-blur-md dark:border-white/15 dark:bg-white/[0.07] dark:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-tight text-coal dark:text-white">
              Today
            </p>
            <p className="font-mono text-[8px] text-coal/60 dark:text-dim">
              2 of 4 tasks complete · saved locally
            </p>
          </div>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-coal/85 text-white backdrop-blur dark:bg-white dark:text-coal">
            <Plus className="h-3 w-3" aria-hidden />
          </span>
        </div>

        {/* Progress hairline */}
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-coal/10 dark:bg-white/10">
          <div className="h-full w-1/2 rounded-full bg-coal/70 dark:bg-white/80" />
        </div>

        {/* Task rows */}
        <ul className="mt-3 space-y-1.5">
          {TASKS.map((t) => (
            <li
              key={t.label}
              className="flex items-center gap-2.5 rounded-xl border border-white/50 bg-white/45 px-3 py-2 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.06]"
            >
              <span
                className={cn(
                  'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition',
                  t.done
                    ? 'border-coal bg-coal text-white dark:border-white dark:bg-white dark:text-coal'
                    : 'border-coal/35 dark:border-white/40',
                )}
                aria-hidden
              >
                {t.done && <Check className="h-2.5 w-2.5" />}
              </span>
              <span
                className={cn(
                  'flex-1 truncate text-[9.5px] font-semibold tracking-tight',
                  t.done
                    ? 'text-coal/45 line-through dark:text-dim/70'
                    : 'text-coal dark:text-white',
                )}
              >
                {t.label}
              </span>
              <span className="rounded-full border border-coal/15 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-coal/55 dark:border-white/20 dark:text-dim">
                {t.tag}
              </span>
            </li>
          ))}
        </ul>

        {/* Input row */}
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/50 bg-white/40 px-3 py-2 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.05]">
          <span className="h-3 w-3 rounded-full border border-coal/30 dark:border-white/40" aria-hidden />
          <span className="text-[9px] font-medium text-coal/45 dark:text-dim">
            Add a task and press Enter…
          </span>
        </div>
      </div>
    </div>
  )
}
