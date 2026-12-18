import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { FAQS } from '../lib/data'
import { useApp } from '../context/AppContext'
import { FadeIn, SectionHeading } from './primitives'

const EASE = [0.22, 1, 0.36, 1] as const

function FaqItem({
  index,
  question,
  answer,
  open,
  onToggle,
}: {
  index: number
  question: string
  answer: string
  open: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-line dark:border-linedark">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group -mx-3 flex w-full items-center gap-5 rounded-2xl px-3 py-6 text-left transition-colors duration-300 hover:bg-card dark:hover:bg-graphite md:-mx-4 md:px-4"
      >
        <span className="font-mono text-[12px] font-medium text-brand dark:text-white">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex-1 text-xl font-bold tracking-[-0.02em] text-ink transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-brand dark:text-white dark:group-hover:text-white md:text-2xl">
          {question}
        </span>
        <span
          className={
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ' +
            (open
              ? 'border-brand bg-brand text-white dark:border-white dark:bg-white dark:text-coal'
              : 'border-line text-ink2 group-hover:scale-110 group-hover:border-brand/60 group-hover:text-brand dark:border-linedark dark:text-dim dark:group-hover:border-white/40 dark:group-hover:text-white')
          }
        >
          {open ? <Minus className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 pl-[47px] pr-10 text-[16px] leading-relaxed text-ink2 dark:text-dim md:pl-[51px]">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const { openContact } = useApp()
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-paper py-20 dark:bg-inkblack md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          {/* Left intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker="— FAQ" title="Questions, answered" />
            <FadeIn delay={0.1}>
              <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-ink2 dark:text-dim">
                Quick, honest answers about how I build, what I work with, and how to start a
                conversation.
              </p>
              <button onClick={openContact} className="btn-primary mt-7 text-[15px]">
                Write to me
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </FadeIn>
          </div>

          {/* Accordion */}
          <FadeIn delay={0.05}>
            <div className="border-t border-line dark:border-linedark">
              {FAQS.map((f, i) => (
                <FaqItem
                  key={f.question}
                  index={i}
                  question={f.question}
                  answer={f.answer}
                  open={openIdx === i}
                  onToggle={() => setOpenIdx(openIdx === i ? null : i)}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
