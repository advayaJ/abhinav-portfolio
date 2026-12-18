import { BarChart3, Bell, CalendarDays, CheckCircle2, Clock3, FileText, LayoutDashboard, LogOut, Mail, Search, Settings, Users, Wallet } from 'lucide-react'
import { cn } from '../../lib/utils'

/* ------------------------------------------------------------------ */
/* 01 — Aryavratt HRMS: institutional dashboard with RBAC + approvals   */
/* ------------------------------------------------------------------ */

const MODULES = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Users, label: 'Employees' },
  { icon: CalendarDays, label: 'Attendance' },
  { icon: Clock3, label: 'Leave' },
  { icon: Wallet, label: 'Payroll' },
  { icon: FileText, label: 'Reports' },
]

const ROWS = [
  { name: 'Meera Nair', module: 'Leave · CL-2 days', status: 'Approved', step: 'Step 2/2', tone: 'ok' },
  { name: 'Rohit Deshmukh', module: 'Payroll · Revision', status: 'In review', step: 'Step 1/3', tone: 'wait' },
  { name: 'Sana Fernandes', module: 'Recruitment · Offer', status: 'Approved', step: 'Step 3/3', tone: 'ok' },
  { name: 'Aditya Rao', module: 'Attendance · Regularize', status: 'Queued', step: 'Step 1/2', tone: 'queued' },
]

export function HrmsMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface text-[10px] dark:border-linedark dark:bg-charcoal">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2 dark:border-linedark dark:bg-graphite">
        <span className="flex gap-1" aria-hidden>
          <i className="h-2 w-2 rounded-full bg-ink/15 dark:bg-white/20" />
          <i className="h-2 w-2 rounded-full bg-ink/15 dark:bg-white/20" />
          <i className="h-2 w-2 rounded-full bg-ink/15 dark:bg-white/20" />
        </span>
        <span className="ml-2 flex-1 truncate rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[9px] text-ink2 dark:border-linedark dark:bg-charcoal dark:text-dim">
          aryavratt-hrms.bit.edu.in / admin / approvals
        </span>
        <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[8.5px] font-medium text-paper dark:bg-white dark:text-coal">
          RBAC · ADMIN
        </span>
      </div>

      <div className="grid grid-cols-[86px_1fr] sm:grid-cols-[110px_1fr]">
        {/* Sidebar */}
        <div className="border-r border-line bg-card p-2 dark:border-linedark dark:bg-graphite">
          <p className="px-1.5 pb-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-ink2/70 dark:text-dim/70">
            Modules
          </p>
          {MODULES.map((m, i) => (
            <div
              key={m.label}
              className={cn(
                'mb-0.5 flex items-center gap-1.5 rounded-md px-1.5 py-1',
                i === 0
                  ? 'bg-brand/10 font-semibold text-brand dark:bg-white/10 dark:text-white'
                  : 'text-ink2 dark:text-dim',
              )}
            >
              <m.icon className="h-2.5 w-2.5 shrink-0" aria-hidden />
              <span className="truncate">{m.label}</span>
            </div>
          ))}
          <div className="mt-2 border-t border-line pt-1.5 dark:border-linedark">
            <div className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-ink2 dark:text-dim">
              <Settings className="h-2.5 w-2.5" aria-hidden />
              <span className="truncate">Settings</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-ink2 dark:text-dim">
              <LogOut className="h-2.5 w-2.5" aria-hidden />
              <span className="truncate">Sign out</span>
            </div>
          </div>
        </div>

        {/* Main panel */}
        <div className="p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold tracking-tight text-ink dark:text-white">
                Approval workflows
              </p>
              <p className="font-mono text-[8.5px] text-ink2 dark:text-dim">
                9 modules · role-scoped views · full audit trail
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="hidden items-center gap-1 rounded-full border border-line bg-card px-2 py-0.5 text-ink2 dark:border-linedark dark:bg-graphite dark:text-dim sm:flex">
                <Search className="h-2.5 w-2.5" aria-hidden /> Search
              </span>
              <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-line bg-card text-ink2 dark:border-linedark dark:bg-graphite dark:text-dim">
                <Bell className="h-2.5 w-2.5" aria-hidden />
                <i className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-brand dark:bg-white" aria-hidden />
              </span>
            </div>
          </div>

          {/* Role badges */}
          <div className="mt-2.5 flex flex-wrap gap-1">
            {['Admin', 'HR', 'Faculty', 'HOD'].map((r, i) => (
              <span
                key={r}
                className={cn(
                  'rounded-full px-2 py-0.5 font-mono text-[8.5px]',
                  i === 0
                    ? 'bg-ink text-paper dark:bg-white dark:text-coal'
                    : 'border border-line text-ink2 dark:border-linedark dark:text-dim',
                )}
              >
                {r}
              </span>
            ))}
          </div>

          {/* Approval table */}
          <div className="mt-2.5 overflow-hidden rounded-lg border border-line bg-card dark:border-linedark dark:bg-graphite">
            <div className="flex items-center justify-between border-b border-line px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-ink2 dark:border-linedark dark:text-dim">
              <span>Pending requests</span>
              <span className="flex items-center gap-1">
                <BarChart3 className="h-2.5 w-2.5" aria-hidden /> This week
              </span>
            </div>
            {ROWS.map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between gap-2 border-b border-line px-2.5 py-1.5 last:border-b-0 dark:border-linedark"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink dark:text-white">{row.name}</p>
                  <p className="truncate font-mono text-[8px] text-ink2 dark:text-dim">{row.module}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="hidden font-mono text-[8px] text-ink2 dark:text-dim sm:inline">
                    {row.step}
                  </span>
                  <span
                    className={cn(
                      'flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[8px]',
                      row.tone === 'ok' &&
                        'bg-emerald-600/10 text-emerald-700 dark:bg-white/10 dark:text-silver',
                      row.tone === 'wait' &&
                        'bg-sky-600/10 text-sky-700 dark:bg-white/10 dark:text-dim',
                      row.tone === 'queued' &&
                        'border border-line text-ink2 dark:border-linedark dark:text-dim',
                    )}
                  >
                    {row.tone === 'ok' && <CheckCircle2 className="h-2 w-2" aria-hidden />}
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
