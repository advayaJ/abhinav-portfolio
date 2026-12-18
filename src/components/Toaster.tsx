import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useApp } from '../context/AppContext'

/** Bottom-center mono toasts (email copied, etc.). */
export function Toaster() {
  const { toasts } = useApp()
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[130] flex -translate-x-1/2 flex-col items-center gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 rounded-full bg-ink px-4 py-2.5 font-mono text-[12px] font-medium text-paper shadow-xl shadow-ink/25 dark:bg-white dark:text-void dark:shadow-black/40"
          >
            <Check className="h-3.5 w-3.5" aria-hidden />
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
