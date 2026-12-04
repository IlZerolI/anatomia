import { useMemo, useState } from 'react'
import { SYSTEM_BY_ID, TOURS, structuresFor } from '@/data'
import type { Structure } from '@/types/anatomy'
import { useAnatomyStore } from '@/store/anatomyStore'
import { Badge, EmptyHint, cx } from './ui'
import { ArrowIcon, BookIcon, CloseIcon, EyeIcon, SearchIcon } from './icons'

const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim()

function ToursTab() {
  const view = useAnatomyStore((state) => state.view)
  const activeTourId = useAnatomyStore((state) => state.activeTourId)
  const tourStep = useAnatomyStore((state) => state.tourStep)
  const startTour = useAnatomyStore((state) => state.startTour)
  const setTourStep = useAnatomyStore((state) => state.setTourStep)
  const endTour = useAnatomyStore((state) => state.endTour)
  const selectAndFocus = useAnatomyStore((state) => state.selectAndFocus)

  const tour = TOURS.find((entry) => entry.id === activeTourId)
  const step = tour?.steps[Math.min(tourStep, tour.steps.length - 1)]

  return (
    <div className="space-y-2">
      {!tour && (
        <>
          <p className="text-[11px] leading-relaxed text-muted">
            Guided tours walk the model structure by structure. Each step loads the real record and
            frames the structure in the viewport.
          </p>
          <ul className="space-y-1.5">
            {TOURS.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => {
                    startTour(entry.id)
                    const first = entry.steps[0]
                    selectAndFocus(first.id, first.view)
                  }}
                  className="group w-full border border-line/70 px-2.5 py-2 text-left transition-colors hover:border-cyan/40 hover:bg-panel/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] text-ink/90">{entry.title}</span>
                    <span className="font-mono text-[9px] text-muted/60">
                      {entry.steps.length} steps
                    </span>
                  </div>
                  <span className="mt-0.5 block text-[10.5px] leading-snug text-muted">
                    {entry.summary}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {tour && step && (
        <div>
          <div className="flex items-center justify-between">
            <span className="label-caps">{tour.title}</span>
            <span className="font-mono text-[9.5px] text-muted/70">
              step {Math.min(tourStep + 1, tour.steps.length)} / {tour.steps.length}
            </span>
          </div>

          <div className="mt-2 border border-line/70 bg-panel/40 p-2.5">
            <div className="text-[14px] text-ink">{step.id.replace(/-/g, ' ')}</div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">{step.note}</p>
            <div className="mt-2 h-[3px] w-full bg-line">
              <div
                className="h-full bg-cyan/70 transition-all"
                style={{
                  width: `${((Math.min(tourStep, tour.steps.length - 1) + 1) / tour.steps.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-2 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTourStep(Math.max(0, tourStep - 1))}
              disabled={tourStep === 0}
              className="flex flex-1 items-center justify-center gap-1 border border-line py-1.5 text-[10.5px] text-ink/80 transition-colors hover:border-cyan/40 hover:text-cyan disabled:opacity-35"
            >
              <ArrowIcon size={9} className="rotate-180" /> Previous
            </button>
            <button
              type="button"
              onClick={() => {
                const next = Math.min(tour.steps.length - 1, tourStep + 1)
                setTourStep(next)
                const target = tour.steps[next]
                selectAndFocus(target.id, target.view)
              }}
              disabled={tourStep >= tour.steps.length - 1}
              className="flex flex-1 items-center justify-center gap-1 border border-line py-1.5 text-[10.5px] text-ink/80 transition-colors hover:border-cyan/40 hover:text-cyan disabled:opacity-35"
            >
              Next <ArrowIcon size={9} />
            </button>
            <button
              type="button"
              onClick={endTour}
              className="border border-line px-2 py-1.5 text-[10.5px] text-muted hover:text-ink"
            >
              End
            </button>
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            {tour.steps.map((entry, index) => (
              <button
                key={`${entry.id}-${index}`}
                type="button"
                onClick={() => {
                  setTourStep(index)
                  selectAndFocus(entry.id, entry.view)
                }}
                className={cx(
                  'border px-1.5 py-[2px] text-[9.5px]',
                  index === tourStep
                    ? 'border-cyan/50 bg-cyan/10 text-cyan'
                    : 'border-line/60 text-muted hover:text-ink',
                )}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <p className="mt-2 text-[9.5px] text-muted/60">
            Explorer for this tour: {step.view === 'brain' ? 'brain' : 'full body'} —{' '}
            {view === step.view ? 'currently open' : 'switches automatically'}.
          </p>
        </div>
      )}
    </div>
  )
}

function shuffleDeterministic<T>(items: T[], seed: number): T[] {
  const output = items.slice()
  let state = seed * 9301 + 49297
  for (let i = output.length - 1; i > 0; i--) {
    state = (state * 9301 + 49297) % 233280
    const j = Math.floor((state / 233280) * (i + 1))
    const temp = output[i]
    output[i] = output[j]
    output[j] = temp
  }
  return output
}

function ExerciseTab() {
  const view = useAnatomyStore((state) => state.view)
  const selectAndFocus = useAnatomyStore((state) => state.selectAndFocus)
  const [seed, setSeed] = useState(1)
  const [index, setIndex] = useState(0)
  const [guess, setGuess] = useState('')
  const [status, setStatus] = useState<'idle' | 'right' | 'wrong' | 'revealed'>('idle')
  const [score, setScore] = useState(0)

  const questions = useMemo(
    () =>
      shuffleDeterministic(
        structuresFor(view).filter((structure) => structure.parts.length > 0),
        seed,
      ).slice(0, 5),
    [view, seed],
  )

  const question = questions[index]
  const done = index >= questions.length

  const check = () => {
    if (!question) return
    const value = normalise(guess)
    if (value.length === 0) return
    const correct = [question.name, question.latin ?? '', question.scientificName ?? '']
      .map(normalise)
      .some((candidate) => candidate === value || candidate.includes(value))
    if (correct) {
      setStatus('right')
      setScore((current) => current + 1)
      const system = SYSTEM_BY_ID.get(question.system)
      void system
    } else {
      setStatus('wrong')
    }
  }

  if (done) {
    return (
      <div className="border border-line/70 bg-panel/40 p-3">
        <div className="label-caps">Session complete</div>
        <div className="mt-1 font-mono text-[20px] text-ink">
          {score} / {questions.length}
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-muted">
          Identification is scored on the structure name, its Latin name or its scientific synonym.
        </p>
        <button
          type="button"
          onClick={() => {
            setSeed((current) => current + 1)
            setIndex(0)
            setGuess('')
            setStatus('idle')
            setScore(0)
          }}
          className="mt-2 border border-line px-2 py-1.5 text-[10.5px] text-ink/85 hover:border-cyan/40 hover:text-cyan"
        >
          New set
        </button>
      </div>
    )
  }

  return (
    <div>
      <p className="text-[11px] leading-relaxed text-muted">
        Read the description and name the structure. Answers accept the common name, the Latin name
        or a scientific synonym.
      </p>

      <div className="mt-2 border border-line/70 bg-panel/40 p-2.5">
        <div className="flex items-center justify-between">
          <span className="label-caps">Identify structure {index + 1} of 5</span>
          <span className="font-mono text-[9.5px] text-muted/70">score {score}</span>
        </div>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/85">{question.description}</p>
        <p className="mt-1 text-[10.5px] text-muted">{question.location}</p>
      </div>

      <div className="mt-2 flex gap-1">
        <input
          value={guess}
          onChange={(event) => {
            setGuess(event.target.value)
            setStatus('idle')
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') check()
          }}
          placeholder="Structure name…"
          aria-label="Your answer"
          className="flex-1 border border-line bg-panel/50 px-2 py-1.5 text-[11px] text-ink placeholder:text-muted/60 focus:border-cyan/40 focus:outline-none"
        />
        <button
          type="button"
          onClick={check}
          className="border border-cyan/40 bg-cyan/10 px-2.5 text-[10.5px] text-cyan hover:bg-cyan/20"
        >
          Check
        </button>
      </div>

      {status !== 'idle' && (
        <div
          className={cx(
            'mt-2 border px-2 py-1.5 text-[11px]',
            status === 'right'
              ? 'border-jade/40 bg-jade/10 text-jade'
              : 'border-rose/40 bg-rose/10 text-rose',
          )}
        >
          {status === 'right' ? (
            <>Correct — {question.name}.</>
          ) : (
            <>
              Not this one. The structure is <strong>{question.name}</strong>
              {question.latin ? ` (${question.latin})` : ''}.
            </>
          )}
          <div className="mt-1 flex gap-1">
            <button
              type="button"
              onClick={() => selectAndFocus(question.id, view)}
              className="border border-line/70 px-1.5 py-[1px] text-[9.5px] text-ink/80 hover:text-cyan"
            >
              Open record
            </button>
            <button
              type="button"
              onClick={() => {
                setIndex((current) => current + 1)
                setGuess('')
                setStatus('idle')
              }}
              className="border border-line/70 px-1.5 py-[1px] text-[9.5px] text-ink/80 hover:text-cyan"
            >
              Next structure
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function TerminologyTab() {
  const [filter, setFilter] = useState('')
  const selectAndFocus = useAnatomyStore((state) => state.selectAndFocus)

  const entries = useMemo(() => {
    const all = structuresFor('body').concat(structuresFor('brain'))
    const seen = new Set<string>()
    const list: { term: string; meaning: string; structure: Structure }[] = []
    for (const structure of all) {
      for (const entry of structure.terminology ?? []) {
        const key = entry.term.toLowerCase()
        if (seen.has(key)) continue
        seen.add(key)
        list.push({ ...entry, structure })
      }
    }
    const query = filter.trim().toLowerCase()
    return list
      .filter(
        (entry) =>
          !query ||
          entry.term.toLowerCase().includes(query) ||
          entry.meaning.toLowerCase().includes(query),
      )
      .sort((a, b) => a.term.localeCompare(b.term))
  }, [filter])

  return (
    <div>
      <div className="relative">
        <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted">
          <SearchIcon size={10} />
        </span>
        <input
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          placeholder="Filter anatomical terminology…"
          aria-label="Filter terminology"
          className="w-full border border-line bg-panel/50 py-1.5 pl-7 pr-2 text-[11px] text-ink placeholder:text-muted/60 focus:border-cyan/40 focus:outline-none"
        />
      </div>
      <ul className="mt-2 max-h-[58vh] space-y-1.5 overflow-y-auto pr-1">
        {entries.map((entry) => (
          <li key={`${entry.term}-${entry.structure.id}`} className="border-b border-line/50 pb-1.5">
            <button
              type="button"
              onClick={() =>
                selectAndFocus(
                  entry.structure.id,
                  entry.structure.view === 'brain' ? 'brain' : 'body',
                )
              }
              className="text-left text-[11.5px] text-ink/90 hover:text-cyan"
            >
              {entry.term}
            </button>
            <p className="text-[10.5px] leading-snug text-muted">{entry.meaning}</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-muted/50">
              {entry.structure.name}
            </p>
          </li>
        ))}
      </ul>
      {entries.length === 0 && <EmptyHint>No terminology matches that filter.</EmptyHint>}
    </div>
  )
}

export function EducationPanel({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<'tours' | 'exercise' | 'terms'>('tours')

  return (
    <div
      className="absolute inset-0 z-40 flex items-center justify-center bg-abyss/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Learning environment"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="animate-in-fade flex max-h-[82vh] w-[560px] flex-col border border-line bg-deep shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="text-cyan">
              <BookIcon size={13} />
            </span>
            <span className="label-caps text-ink/80">Learning environment</span>
            <Badge color="#5fd3a8">optional</Badge>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close the learning environment"
            className="text-muted hover:text-ink"
          >
            <CloseIcon size={12} />
          </button>
        </div>

        <div className="flex gap-[2px] border-b border-line px-2 py-1.5">
          {(
            [
              ['tours', 'Guided tours'],
              ['exercise', 'Identification'],
              ['terms', 'Terminology'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cx(
                'flex-1 py-1 text-[10.5px] transition-colors',
                tab === id ? 'bg-panel text-ink' : 'text-muted hover:text-ink/80',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {tab === 'tours' && <ToursTab />}
          {tab === 'exercise' && <ExerciseTab />}
          {tab === 'terms' && <TerminologyTab />}
        </div>

        <div className="flex items-center justify-between border-t border-line px-3 py-1.5 text-[9.5px] text-muted/60">
          <span>Bookmarks and notes persist in this browser.</span>
          <span className="flex items-center gap-1">
            <EyeIcon size={9} /> {structuresFor('body').length + structuresFor('brain').length} records
          </span>
        </div>
      </div>
    </div>
  )
}
