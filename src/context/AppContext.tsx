import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

type Theme = 'light' | 'dark'

interface Toast {
  id: number
  message: string
}

interface AppState {
  theme: Theme
  toggleTheme: () => void
  /* Toasts */
  toasts: Toast[]
  pushToast: (message: string) => void
  /* Contact drawer */
  contactOpen: boolean
  openContact: () => void
  closeContact: () => void
  /* Case study drawer */
  activeProjectId: string | null
  openCase: (id: string) => void
  closeCase: () => void
  /* Résumé modal */
  resumeOpen: boolean
  openResume: () => void
  closeResume: () => void
  /* Mobile nav */
  mobileNavOpen: boolean
  setMobileNavOpen: (open: boolean) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light',
  )
  const [toasts, setToasts] = useState<Toast[]>([])
  const [contactOpen, setContactOpen] = useState(false)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const toastId = useRef(0)

  const pushToast = useCallback((message: string) => {
    const id = ++toastId.current
    setToasts((prev) => [...prev.slice(-2), { id, message }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 2400)
  }, [])

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    root.classList.add('theme-anim')
    root.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem('abhinav-theme', next)
    } catch {
      /* storage unavailable — theme still applies for the session */
    }
    setTheme(next)
    window.setTimeout(() => root.classList.remove('theme-anim'), 420)
  }, [theme])

  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])
  const openCase = useCallback((id: string) => setActiveProjectId(id), [])
  const closeCase = useCallback(() => setActiveProjectId(null), [])
  const openResume = useCallback(() => setResumeOpen(true), [])
  const closeResume = useCallback(() => setResumeOpen(false), [])

  const value = useMemo<AppState>(
    () => ({
      theme,
      toggleTheme,
      toasts,
      pushToast,
      contactOpen,
      openContact,
      closeContact,
      activeProjectId,
      openCase,
      closeCase,
      resumeOpen,
      openResume,
      closeResume,
      mobileNavOpen,
      setMobileNavOpen,
    }),
    [
      theme,
      toggleTheme,
      toasts,
      pushToast,
      contactOpen,
      openContact,
      closeContact,
      activeProjectId,
      openCase,
      closeCase,
      resumeOpen,
      openResume,
      closeResume,
      mobileNavOpen,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
