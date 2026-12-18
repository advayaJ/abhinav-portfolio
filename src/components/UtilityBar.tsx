import { Mail, MapPin } from 'lucide-react'
import { PROFILE } from '../config/assets'
import { useApp } from '../context/AppContext'
import { copyText } from '../lib/utils'

/** Desktop utility strip above the navbar. */
export function UtilityBar() {
  const { pushToast } = useApp()

  const copyEmail = async () => {
    const ok = await copyText(PROFILE.email)
    pushToast(ok ? 'Email copied to clipboard' : 'Could not copy — long-press to select')
  }

  return (
    <div className="hidden border-b border-line bg-paper dark:border-linedark dark:bg-inkblack md:block">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono text-xs tracking-wide text-ink2 dark:text-dim">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          <span>{PROFILE.location}</span>
          <span aria-hidden className="opacity-50">·</span>
          <button
            onClick={copyEmail}
            className="group inline-flex items-center gap-1.5 rounded px-1 py-0.5 transition hover:text-ink dark:hover:text-white"
            title="Copy email address"
          >
            <Mail className="h-3.5 w-3.5 opacity-70 transition group-hover:opacity-100" aria-hidden />
            <span>{PROFILE.email}</span>
          </button>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink2 dark:text-dim">
          {PROFILE.roleLong}
        </p>
      </div>
    </div>
  )
}
