import type { MockupKind } from '../../lib/data'
import { HrmsMockup } from './HrmsMockup'
import { TeamflowMockup } from './TeamflowMockup'
import { StoreMockup } from './StoreMockup'
import { GlassTodoMockup } from './GlassTodoMockup'

const MAP: Record<MockupKind, () => React.ReactElement> = {
  hrms: HrmsMockup,
  teamflow: TeamflowMockup,
  store: StoreMockup,
  todo: GlassTodoMockup,
}

/** Frame that stages a coded, theme-aware UI mockup. */
export function MockupFrame({
  kind,
  compact = false,
}: {
  kind: MockupKind
  compact?: boolean
}) {
  const Mock = MAP[kind]
  return (
    <div
      className={
        'group/frame pop-card relative overflow-hidden rounded-2xl border border-line bg-surface p-3 duration-500 dark:border-linedark dark:bg-graphite md:p-4 ' +
        (compact ? '' : 'shadow-[0_18px_44px_-24px_rgba(20,20,19,0.28)] dark:shadow-[0_18px_44px_-20px_rgba(0,0,0,0.65)]')
      }
    >
      {/* Subtle stage glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl transition duration-700 group-hover/frame:bg-brand/15 dark:bg-white/[0.05] dark:group-hover/frame:bg-white/[0.08]"
      />
      <div className="relative transition-transform duration-700 ease-out group-hover/frame:scale-[1.03] group-hover/frame:-translate-y-1.5">
        <Mock />
      </div>
    </div>
  )
}
