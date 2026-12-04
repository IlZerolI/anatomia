import { useAnatomyStore, type ViewMode } from '@/store/anatomyStore'
import { cx } from './ui'
import { AssistIcon, BookIcon, BrainIcon, GraphIcon } from './icons'

function BrandMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="text-cyan">
      <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <path d="M12 3.8 V8.2 M12 15.8 V20.2 M3.8 12 H8.2 M15.8 12 H20.2" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
    </svg>
  )
}

export function TopBar({
  onToggleEducation,
  onToggleAssistant,
}: {
  onToggleEducation: () => void
  onToggleAssistant: () => void
}) {
  const view = useAnatomyStore((state) => state.view)
  const sex = useAnatomyStore((state) => state.sex)
  const setSex = useAnatomyStore((state) => state.setSex)
  const showGraph = useAnatomyStore((state) => state.showGraph)
  const setView = useAnatomyStore((state) => state.setView)
  const toggleGraph = useAnatomyStore((state) => state.toggleGraph)
  const assistantOpen = useAnatomyStore((state) => state.assistantOpen)
  const educationOpen = useAnatomyStore((state) => state.educationOpen)

  const modes: { id: ViewMode | 'graph'; label: string; icon: typeof BrainIcon }[] = [
    { id: 'body', label: 'Body', icon: BrainIcon },
    { id: 'brain', label: 'Brain', icon: BrainIcon },
    { id: 'graph', label: 'Knowledge graph', icon: GraphIcon },
  ]

  const active = showGraph ? 'graph' : view

  return (
    <header className="flex h-12 shrink-0 items-center gap-4 border-b border-line/80 bg-abyss/85 px-4 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <div className="flex items-center gap-2.5">
        <BrandMark />
        <div className="leading-none">
          <div className="text-[13px] font-semibold tracking-[0.24em] text-ink">ANATOMIA</div>
          <div className="mt-1 text-[8.5px] uppercase tracking-[0.18em] text-muted/70">
            Interactive anatomical atlas
          </div>
        </div>
      </div>

      <div className="mx-2 h-6 w-px bg-line" aria-hidden />

      <nav className="flex items-center gap-0.5" aria-label="Explorer">
        {modes.map((mode) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => {
              if (mode.id === 'graph') toggleGraph()
              else {
                if (showGraph) toggleGraph()
                setView(mode.id)
              }
            }}
            className={cx(
              'relative flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-[11px] transition-colors',
              active === mode.id
                ? 'bg-panel text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
                : 'text-muted hover:bg-panel/60 hover:text-ink/80',
              active === mode.id &&
                'after:absolute after:inset-x-2 after:-bottom-[7px] after:h-px after:bg-cyan/70',
            )}
            aria-current={active === mode.id ? 'page' : undefined}
          >
            <mode.icon size={11} />
            {mode.label}
          </button>
        ))}
      </nav>

      <div className="ml-3 flex items-center gap-1.5" aria-label="Reference body">
        <span className="label-caps hidden text-muted/50 2xl:inline">Body</span>
        <div className="flex rounded-sm border border-line bg-panel/40 p-[1px]">
          {(['male', 'female'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSex(option)}
              aria-pressed={sex === option}
              className={cx(
                'px-2 py-1 text-[10.5px] capitalize transition-colors',
                sex === option
                  ? 'bg-cyan/15 text-cyan'
                  : 'text-muted hover:text-ink/80',
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <span className="mr-1 hidden font-mono text-[9.5px] text-muted/60 xl:inline">
          LOCAL ANATOMICAL DATABASE
        </span>
        <button
          type="button"
          onClick={onToggleEducation}
          className={cx(
            'flex items-center gap-1.5 rounded-sm border px-2 py-1.5 text-[10.5px] transition-colors',
            educationOpen
              ? 'border-cyan/40 bg-cyan/10 text-cyan'
              : 'border-line text-muted hover:text-ink',
          )}
        >
          <BookIcon size={11} />
          Learn
        </button>
        <button
          type="button"
          onClick={onToggleAssistant}
          className={cx(
            'flex items-center gap-1.5 rounded-sm border px-2 py-1.5 text-[10.5px] transition-colors',
            assistantOpen
              ? 'border-violet/50 bg-violet/10 text-violet'
              : 'border-line text-muted hover:text-ink',
          )}
        >
          <AssistIcon size={11} />
          Assistant
        </button>
      </div>
    </header>
  )
}
