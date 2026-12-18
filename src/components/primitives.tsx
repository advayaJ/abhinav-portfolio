import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'

interface FadeInProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Scroll-triggered editorial reveal used across sections. */
export function FadeIn({ children, delay = 0, y = 28, className }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Section header used consistently: mono kicker + display heading. */
export function SectionHeading({
  kicker,
  title,
  right,
  className,
}: {
  kicker: string
  title: string
  right?: ReactNode
  className?: string
}) {
  return (
    <FadeIn className={className}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mono-label mb-4 flex items-center gap-2 text-ink2 dark:text-dim">
            <span aria-hidden className="inline-block h-[6px] w-[6px] rounded-full bg-brand dark:bg-white" />
            {kicker}
          </p>
          <h2 className="display max-w-4xl pb-1 text-5xl text-ink dark:text-white sm:text-6xl md:text-7xl">
            {title}
          </h2>
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
    </FadeIn>
  )
}

/** Locks body scroll while `locked` is true (drawers, curtain, menus). */
export function useBodyScrollLock(locked: boolean) {
  const prev = useRef('')
  useEffect(() => {
    if (locked) {
      prev.current = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = prev.current || ''
    }
    return () => {
      document.body.style.overflow = prev.current || ''
    }
  }, [locked])
}

/** Detects coarse pointers / no-hover devices (phones, tablets). */
export function useIsCoarsePointer(): boolean {
  const [coarse, setCoarse] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)')
    setCoarse(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setCoarse(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return coarse
}
