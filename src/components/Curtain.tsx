import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

type Phase = 'name' | 'unwrap' | 'seam' | 'open' | 'done'

const EASE = [0.76, 0, 0.24, 1] as const

/**
 * Stage 0 opening — signature preloader, then the curtain.
 * 1. Black screen: the giant edge-cropped ABHINAV rises into place.
 * 2. The name unwraps — slides down and dims away.
 * 3. A thin light seam expands across the black, then dual curtain panels
 *    part to reveal the hero.
 */
export function Curtain() {
  const [phase, setPhase] = useState<Phase>('name')
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      setPhase('done')
      return
    }
    const timers = [
      window.setTimeout(() => setPhase('unwrap'), 1500),
      window.setTimeout(() => setPhase('seam'), 2150),
      window.setTimeout(() => setPhase('open'), 2480),
      window.setTimeout(() => setPhase('done'), 3550),
    ]
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [reduceMotion])

  // Lock scrolling while the curtain is on stage.
  useEffect(() => {
    if (phase === 'done') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [phase])

  if (phase === 'done') return null

  const preloading = phase === 'name' || phase === 'unwrap'
  const unwrapping = phase === 'unwrap'
  const opening = phase === 'open'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100]"
      aria-hidden
      data-testid="curtain"
    >
      {/* Top curtain panel — doubles as the preloader background */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-void"
        initial={{ y: 0 }}
        animate={opening ? { y: '-100%' } : { y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      {/* Bottom curtain panel */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-void"
        initial={{ y: 0 }}
        animate={opening ? { y: '100%' } : { y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      {/* Thin crisp light seam that expands just before the part */}
      <motion.div
        className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/70"
        style={{ transformOrigin: 'center' }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          opening
            ? { scaleX: 1, opacity: 0 }
            : phase === 'seam'
              ? { scaleX: 1, opacity: 1 }
              : { scaleX: 0, opacity: 0 }
        }
        transition={{
          scaleX: { duration: 0.32, ease: EASE },
          opacity: { duration: 0.3, ease: 'easeOut' },
        }}
      />

      {/* Signature preloader — only the giant bold name */}
      <AnimatePresence>
        {preloading && (
          <motion.div
            key="preloader"
            className="absolute inset-0 flex flex-col"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Giant edge-cropped name */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden">
              <motion.h1
                className="display select-none whitespace-nowrap text-[33vw] leading-[0.84] text-white"
                initial={{ y: '34%', opacity: 0 }}
                animate={
                  unwrapping
                    ? { y: '48%', opacity: 0 }
                    : { y: '0%', opacity: 1 }
                }
                transition={{ duration: unwrapping ? 0.65 : 0.85, ease: EASE }}
              >
                ABHINAV
              </motion.h1>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
