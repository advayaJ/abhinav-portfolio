import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HERO_CUTOUT_URL, PROFILE, RESUME_PDF_URL as RESUME_LINK } from '../config/assets'
import { useApp } from '../context/AppContext'
import { SmartImage } from './SmartImage'
import { scrollToId, cn } from '../lib/utils'
import { useIsCoarsePointer } from './primitives'

const EASE = [0.22, 1, 0.36, 1] as const

/* The intro preloader (giant name + counter) adds 1.7s before the curtain
   sequence starts, so every entrance delay is offset by the same amount. */
const INTRO_DELAY = 1.7

/** Edge-to-edge monumental ABHINAV, stretched precisely across the stage. */
function GiantWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 33"
      preserveAspectRatio="none"
      className={cn('block h-auto w-full', className)}
      aria-hidden
    >
      <text
        x="0"
        y="29"
        textLength="200"
        lengthAdjust="spacingAndGlyphs"
        fontSize="31"
        fill="#FFFFFF"
        style={{ fontFamily: "'Anton', sans-serif", textTransform: 'uppercase' }}
      >
        ABHINAV
      </text>
    </svg>
  )
}

export function Hero() {
  const { openContact } = useApp()
  const stageRef = useRef<HTMLDivElement>(null)
  const isCoarse = useIsCoarsePointer()
  const reduceMotion = useReducedMotion()

  /* --- Mouse-tracked 3-layer parallax --- */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 55, damping: 16, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 55, damping: 16, mass: 0.6 })

  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-4, 4])

  // Mid layer shifts opposite the cursor; front layer follows gently.
  const midX: MotionValue<number> = useTransform(sx, [-0.5, 0.5], [22, -22])
  const midY: MotionValue<number> = useTransform(sy, [-0.5, 0.5], [12, -12])
  const frontX: MotionValue<number> = useTransform(sx, [-0.5, 0.5], [-16, 16])
  const frontY: MotionValue<number> = useTransform(sy, [-0.5, 0.5], [-9, 9])

  /* --- Scroll parallax for touch devices --- */
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  })
  const scrollShift = useTransform(scrollYProgress, [0, 1], [0, -48])
  const scrollShiftMid = useTransform(scrollYProgress, [0, 1], [0, 36])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isCoarse || reduceMotion) return
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section id="top" className="relative">
      <div className="relative mx-auto max-w-[1440px] px-4 pb-4 pt-4 md:px-6 md:pt-6 lg:px-8 lg:pb-8">
        {/* Orange hero plate — one corner-rounded box (no longer full-bleed);
            the black sidebar card floats inside it without touching the bottom */}
        <div className="lg:rounded-[28px] lg:bg-brand lg:p-4 dark:lg:bg-void">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.63fr_1fr]">
          {/* ------------------------------------------------ LEFT STAGE */}
          <motion.div
            key="stage"
            initial={{ opacity: 0, y: 42, scale: 0.988 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: INTRO_DELAY + 0.72, ease: EASE }}
          >
            <div
              ref={stageRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              className="relative min-h-[540px] overflow-hidden rounded-[28px] bg-brand dark:bg-void md:min-h-[600px] lg:min-h-[660px] lg:rounded-none"
              style={{ perspective: 1400 }}
              data-testid="hero-stage"
            >
              {/* 3D tilt wrapper */}
              <motion.div
                className="absolute inset-0"
                style={{
      rotateX: isCoarse || reduceMotion ? 0 : rotateX,
                  rotateY: isCoarse || reduceMotion ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* BACK LAYER — grain + editorial tags */}
                <div className="grain absolute inset-0" aria-hidden />
                <motion.div
                  className="absolute inset-0"
                  style={{ x: isCoarse ? scrollShiftMid : 0 }}
                  aria-hidden
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: INTRO_DELAY + 1.5, duration: 0.8 }}
                    className="absolute left-6 top-24 font-mono text-xs font-medium text-white/60 md:left-8 md:top-28"
                  >
                    &lt;h1&gt;
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: INTRO_DELAY + 1.5, duration: 0.8 }}
                    className="absolute bottom-40 right-6 hidden font-mono text-xs font-medium text-white/60 md:bottom-44 md:right-8 md:block"
                  >
                    &lt;/h1&gt;
                  </motion.span>
                </motion.div>

                {/* MID LAYER — giant ABHINAV, shifts opposite cursor */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center px-2"
                  style={{
                    x: isCoarse ? scrollShiftMid : midX,
                    y: isCoarse ? 0 : midY,
                    z: 40,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div className="w-full overflow-hidden py-1">
                    <motion.div
                      initial={{ y: '112%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 1.0, delay: INTRO_DELAY + 0.86, ease: EASE }}
                      data-testid="hero-wordmark"
                    >
                      <GiantWordmark className="select-none opacity-[0.96]" />
                    </motion.div>
                  </div>
                </motion.div>

                {/* FRONT LAYER — floating cutout, follows cursor */}
                <motion.div
                  className="absolute inset-0 flex items-end justify-center"
                  style={{
                    x: isCoarse ? scrollShift : frontX,
                    y: isCoarse ? scrollShift : frontY,
                    z: 90,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <motion.div
                    initial={{ y: 90, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.0, delay: INTRO_DELAY + 1.02, ease: EASE }}
                    className="flex h-[88%] items-end justify-center"
                    data-testid="hero-cutout"
                  >
                    <SmartImage
                      src={HERO_CUTOUT_URL}
                      alt="Stylized portrait illustration of Abhinav Jakati"
                      eager
                      monogramSize="text-[10rem]"
                      imgClassName="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_18px_44px_rgba(0,0,0,0.22)]"
                      className="h-full w-full"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Corner overlay — top-left mini avatar */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: INTRO_DELAY + 1.35, ease: EASE }}
                className="absolute left-6 top-6 flex items-center gap-3 md:left-8 md:top-8"
              >
                <span className="block h-9 w-9 overflow-hidden rounded-full border-2 border-white/70 bg-white/15">
                  <SmartImage
                    src={HERO_CUTOUT_URL}
                    alt=""
                    monogramSize="text-xs"
                    imgClassName="h-full w-full scale-[1.65] object-cover object-[50%_20%]"
                    className="h-full w-full"
                  />
                </span>
                <span className="display text-[15px] text-white">
                  {PROFILE.firstName}
                </span>
              </motion.div>

              {/* Corner overlay — bottom-left identity + CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: INTRO_DELAY + 1.3, ease: EASE }}
                className="absolute inset-x-6 bottom-6 flex flex-col gap-4 md:inset-x-8 md:bottom-8"
              >
                <p className="mono-label text-white/85">— {PROFILE.role.toUpperCase()}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => scrollToId('work')}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-paper hover:shadow-[0_16px_34px_-14px_rgba(0,0,0,0.5)] dark:bg-white dark:text-void"
                  >
                    View my work
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </button>
                  <button
                    onClick={openContact}
                    className="inline-flex items-center gap-2 rounded-full border border-white/55 px-6 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-brand dark:hover:text-void"
                  >
                    Get in touch
                  </button>
                </div>
                <p className="font-mono text-xs tracking-wide text-white/75">
                  {PROFILE.proofLine}
                </p>
                {/* Core focus — lives on the orange stage */}
                <div className="flex flex-col gap-2">
                  <p className="mono-label text-white/85">CORE FOCUS</p>
                  <div className="flex flex-wrap gap-2">
                    {['Next.js', 'NestJS', 'PostgreSQL', 'MongoDB'].map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full border border-white/45 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-[2px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* --------------------------------------------- RIGHT SIDEBAR */}
          <motion.aside
            key="sidebar"
            initial={{ opacity: 0, x: 46 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: INTRO_DELAY + 0.9, ease: EASE }}
            className="flex flex-col gap-4"
          >
            <div className="pop-card flex flex-1 flex-col gap-4 rounded-[28px] border border-white/10 bg-ink p-6 text-paper dark:border-linedark dark:bg-alabaster dark:text-ink md:p-7">
              {/* Mini nav */}
              <nav className="flex flex-wrap items-center gap-x-1 gap-y-1 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-paper/70 dark:text-coal2">
                {[
                  ['Work', 'work'],
                  ['About', 'about'],
                  ['Capabilities', 'capabilities'],
                  ['Contact', 'contact'],
                ].map(([label, id], i) => (
                  <span key={id} className="flex items-center">
                    <button
                      onClick={() => scrollToId(id)}
                      className="rounded px-1.5 py-1 transition hover:text-white dark:hover:text-coal"
                    >
                      {label}
                    </button>
                    {i < 3 && <span aria-hidden className="px-0.5 opacity-50">·</span>}
                  </span>
                ))}
              </nav>

              {/* Intro statement */}
              <p className="text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-paper dark:text-coal md:text-[1.7rem]">
                {PROFILE.intro}
              </p>

              {/* Mono proof lines */}
              <ul className="space-y-2 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-paper/60 dark:text-coal2">
                <li>— CLEAN, TYPED CODE</li>
                <li>— SMOOTH MOTION</li>
                <li>— RESPONSIVE ON EVERY SCREEN</li>
              </ul>

              {/* Inline résumé card */}
              <div className="pop-card mt-auto rounded-2xl border border-line bg-white p-5 shadow-[0_1px_0_rgba(20,20,19,0.04),0_12px_32px_-14px_rgba(20,20,19,0.18)] dark:border-linedark dark:shadow-[0_12px_32px_-14px_rgba(0,0,0,0.55)]">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-ink2 dark:text-coal2">RÉSUMÉ</p>
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 font-mono text-[11px] font-medium text-brand dark:bg-coal dark:text-coal2">
                    PDF · 1 PAGE
                  </span>
                </div>
                <p className="display mt-3 text-lg text-ink dark:text-coal">
                  {PROFILE.name}
                </p>
                <p className="text-sm text-ink2 dark:text-coal2">
                  Full-Stack Developer · CSE (Data Science)
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a
                    href={RESUME_LINK}
                    download="Abhinav_Jakati_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_12px_26px_-12px_rgba(20,20,19,0.5)] dark:bg-coal dark:text-white dark:hover:bg-black"
                  >
                    Download CV
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  <ResumeViewButton />
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
        </div>
      </div>
    </section>
  )
}

function ResumeViewButton() {
  const { openResume } = useApp()
  return (
    <button
      onClick={openResume}
      className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-ink hover:text-paper hover:shadow-[0_12px_26px_-12px_rgba(20,20,19,0.5)] dark:border-coal/25 dark:text-coal dark:hover:bg-coal dark:hover:text-white dark:hover:shadow-[0_12px_26px_-12px_rgba(0,0,0,0.8)]"
    >
      View PDF · 1 page
    </button>
  )
}
