import { Bell, GitBranch, MessageSquare, Paperclip, Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

/* ------------------------------------------------------------------ */
/* 02 — TEAMFLOW: kanban workspace with comments & notifications        */
/* ------------------------------------------------------------------ */

type Card = {
  title: string
  project: string
  comments: number
  attachments?: number
  assigned: string
  flag?: boolean
}

const COLUMNS: Array<{ name: string; count: number; dot: string; cards: Card[] }> = [
  {
    name: 'In Progress',
    count: 3,
    dot: 'bg-brand dark:bg-white',
    cards: [
      {
        title: 'Notification service + read states',
        project: 'TEAMFLOW · Backend',
        comments: 4,
        attachments: 2,
        assigned: 'AK',
      },
      {
        title: 'Project settings — role picker',
        project: 'TEAMFLOW · UI',
        comments: 2,
        assigned: 'MJ',
        flag: true,
      },
    ],
  },
  {
    name: 'Review',
    count: 2,
    dot: 'bg-sky-500 dark:bg-silver',
    cards: [
      {
        title: 'Threaded comments component',
        project: 'TEAMFLOW · Frontend',
        comments: 7,
        attachments: 1,
        assigned: 'RS',
      },
    ],
  },
  {
    name: 'Done',
    count: 5,
    dot: 'bg-emerald-600 dark:bg-dim',
    cards: [
      {
        title: 'Seed demo dataset (users · tasks)',
        project: 'TEAMFLOW · Data',
        comments: 3,
        assigned: 'AK',
      },
      {
        title: 'Activity feed — event schema',
        project: 'TEAMFLOW · Backend',
        comments: 1,
        attachments: 3,
        assigned: 'MJ',
      },
    ],
  },
]

export function TeamflowMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface dark:border-linedark dark:bg-charcoal">
      {/* Workspace header */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-card px-3 py-2 dark:border-linedark dark:bg-graphite">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-ink font-mono text-[8.5px] font-bold text-paper dark:bg-white dark:text-coal">
            TF
          </span>
          <span className="text-[10.5px] font-bold tracking-tight text-ink dark:text-white">
            Teamflow workspace
          </span>
          <span className="hidden items-center gap-1 rounded-full border border-line px-1.5 py-0.5 font-mono text-[8px] text-ink2 dark:border-linedark dark:text-dim sm:flex">
            <GitBranch className="h-2 w-2" aria-hidden /> main
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-line bg-surface text-ink2 dark:border-linedark dark:bg-charcoal dark:text-dim">
            <Bell className="h-2.5 w-2.5" aria-hidden />
            <i className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-brand dark:bg-white" aria-hidden />
          </span>
          <span className="flex -space-x-1">
            {['AK', 'MJ', 'RS'].map((a) => (
              <span
                key={a}
                className="flex h-5 w-5 items-center justify-center rounded-full border border-line bg-card font-mono text-[7px] font-bold text-ink dark:border-linedark dark:bg-graphite dark:text-white"
              >
                {a}
              </span>
            ))}
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-line bg-card font-mono text-[7px] text-ink2 dark:border-linedark dark:bg-graphite dark:text-dim">
              +2
            </span>
          </span>
        </div>
      </div>

      {/* Kanban columns */}
      <div className="grid grid-cols-3 gap-2 p-3">
        {COLUMNS.map((col) => (
          <div key={col.name} className="min-w-0">
            <div className="mb-1.5 flex items-center justify-between px-0.5">
              <span className="flex items-center gap-1 text-[9px] font-bold tracking-tight text-ink dark:text-white">
                <i className={cn('h-1.5 w-1.5 rounded-full', col.dot)} aria-hidden />
                {col.name}
              </span>
              <span className="font-mono text-[8px] text-ink2 dark:text-dim">{col.count}</span>
            </div>

            <div className="space-y-1.5">
              {col.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg border border-line bg-card p-2 shadow-[0_1px_2px_rgba(20,20,19,0.05)] dark:border-linedark dark:bg-graphite"
                >
                  <div className="flex items-start justify-between gap-1">
                    <p className="line-clamp-2 text-[9px] font-semibold leading-snug text-ink dark:text-white">
                      {card.title}
                    </p>
                    {card.flag && (
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand dark:bg-white" aria-hidden />
                    )}
                  </div>
                  <p className="mt-1 truncate font-mono text-[7.5px] uppercase tracking-[0.08em] text-ink2 dark:text-dim">
                    {card.project}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-ink2 dark:text-dim">
                      <span className="flex items-center gap-0.5 font-mono text-[7.5px]">
                        <MessageSquare className="h-2 w-2" aria-hidden />
                        {card.comments}
                      </span>
                      {card.attachments && (
                        <span className="flex items-center gap-0.5 font-mono text-[7.5px]">
                          <Paperclip className="h-2 w-2" aria-hidden />
                          {card.attachments}
                        </span>
                      )}
                    </div>
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-ink font-mono text-[6.5px] font-bold text-paper dark:bg-white dark:text-coal">
                      {card.assigned}
                    </span>
                  </div>
                </div>
              ))}

              <span
                className="flex w-full items-center gap-1 rounded-lg border border-dashed border-line px-2 py-1.5 text-[8.5px] font-medium text-ink2 dark:border-linedark dark:text-dim"
                aria-hidden
              >
                <Plus className="h-2.5 w-2.5" aria-hidden />
                New task
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Activity footer */}
      <div className="flex items-center justify-between gap-2 border-t border-line bg-card px-3 py-1.5 font-mono text-[8px] text-ink2 dark:border-linedark dark:bg-graphite dark:text-dim">
        <span>Activity: RS commented · task moved to Review · 2m ago</span>
        <span className="hidden sm:inline">API: healthy · seeded demo data</span>
      </div>
    </div>
  )
}
