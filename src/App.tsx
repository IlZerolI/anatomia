import { useEffect, useRef, useState } from 'react'
import { EducationPanel } from '@/components/EducationPanel'
import { AssistantPanel } from '@/components/AssistantPanel'
import { KnowledgeGraph } from '@/components/KnowledgeGraph'
import { LeftSidebar } from '@/components/LeftSidebar'
import { RightInfoPanel } from '@/components/RightInfoPanel'
import { StatusBar } from '@/components/StatusBar'
import { TopBar } from '@/components/TopBar'
import { Viewport } from '@/scene/Viewport'
import { useAnatomyStore } from '@/store/anatomyStore'

export default function App() {
  const view = useAnatomyStore((state) => state.view)
  const showGraph = useAnatomyStore((state) => state.showGraph)
  const educationOpen = useAnatomyStore((state) => state.educationOpen)
  const assistantOpen = useAnatomyStore((state) => state.assistantOpen)
  const setEducationOpen = useAnatomyStore((state) => state.setEducationOpen)
  const setAssistantOpen = useAnatomyStore((state) => state.setAssistantOpen)
  const toggleGraph = useAnatomyStore((state) => state.toggleGraph)

  const [windowWidth, setWindowWidth] = useState(() => window.innerWidth)
  // Desktop-first: below this width the panels become overlays so the 3D
  // viewport always keeps the full remaining width.
  const narrow = windowWidth < 1024

  const [leftOpen, setLeftOpen] = useState(() => window.innerWidth >= 1024)
  const [rightOpen, setRightOpen] = useState(() => window.innerWidth >= 1024)
  const [leftWidth, setLeftWidth] = useState(286)
  const [rightWidth, setRightWidth] = useState(372)

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const wasNarrow = useRef(narrow)
  useEffect(() => {
    if (wasNarrow.current === narrow) return
    wasNarrow.current = narrow
    // Only react to crossing the breakpoint, never to a user toggle.
    setLeftOpen(!narrow)
    setRightOpen(!narrow)
  }, [narrow])

  useEffect(() => {
    document.title = `ANATOMIA — ${view === 'body' ? 'Human body' : 'Brain'} explorer`
  }, [view])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (assistantOpen) setAssistantOpen(false)
      else if (educationOpen) setEducationOpen(false)
      else if (showGraph) toggleGraph()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [assistantOpen, educationOpen, showGraph, setAssistantOpen, setEducationOpen, toggleGraph])

  return (
    <div className="flex h-full min-h-0 flex-col bg-abyss text-ink">
      <TopBar
        onToggleEducation={() => setEducationOpen(!educationOpen)}
        onToggleAssistant={() => setAssistantOpen(!assistantOpen)}
      />

      <div className="relative flex min-h-0 flex-1">
        {!narrow &&
          (leftOpen ? (
            <LeftSidebar
              width={leftWidth}
              onResize={setLeftWidth}
              onCollapse={() => setLeftOpen(false)}
            />
          ) : (
            <div className="flex w-8 shrink-0 flex-col items-center gap-2 border-r border-line bg-abyss py-2">
              <button
                type="button"
                onClick={() => setLeftOpen(true)}
                aria-label="Open the atlas sidebar"
                className="text-muted transition-colors hover:text-ink"
              >
                ›
              </button>
              <span className="mt-1 rotate-180 text-[9px] uppercase tracking-[0.2em] text-muted/50 [writing-mode:vertical-rl]">
                Atlas
              </span>
            </div>
          ))}

        {showGraph ? <KnowledgeGraph /> : <Viewport />}

        {!narrow &&
          (rightOpen ? (
            <RightInfoPanel
              width={rightWidth}
              onResize={setRightWidth}
              onCollapse={() => setRightOpen(false)}
            />
          ) : (
            <div className="flex w-8 shrink-0 flex-col items-center gap-2 border-l border-line bg-abyss py-2">
              <button
                type="button"
                onClick={() => setRightOpen(true)}
                aria-label="Open the information panel"
                className="text-muted transition-colors hover:text-ink"
              >
                ‹
              </button>
              <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted/50 [writing-mode:vertical-rl]">
                Record
              </span>
            </div>
          ))}

        {/* Narrow windows: the panels become overlay drawers. */}
        {narrow && leftOpen && (
          <div className="absolute inset-y-0 left-0 z-30 flex shadow-2xl">
            <LeftSidebar
              width={Math.min(300, Math.max(240, windowWidth - 72))}
              onResize={setLeftWidth}
              onCollapse={() => setLeftOpen(false)}
            />
          </div>
        )}
        {narrow && rightOpen && (
          <div className="absolute inset-y-0 right-0 z-30 flex shadow-2xl">
            <RightInfoPanel
              width={Math.min(360, Math.max(280, windowWidth - 56))}
              onResize={setRightWidth}
              onCollapse={() => setRightOpen(false)}
            />
          </div>
        )}
        {narrow && !leftOpen && (
          <button
            type="button"
            onClick={() => setLeftOpen(true)}
            aria-label="Open the atlas sidebar"
            className="absolute left-0 top-1/2 z-20 -translate-y-1/2 border border-l-0 border-line bg-deep/95 px-1.5 py-3 text-[9px] uppercase tracking-[0.2em] text-muted [writing-mode:vertical-rl] hover:text-ink"
          >
            Atlas
          </button>
        )}
        {narrow && !rightOpen && (
          <button
            type="button"
            onClick={() => setRightOpen(true)}
            aria-label="Open the information panel"
            className="absolute right-0 top-1/2 z-20 -translate-y-1/2 border border-r-0 border-line bg-deep/95 px-1.5 py-3 text-[9px] uppercase tracking-[0.2em] text-muted [writing-mode:vertical-rl] hover:text-ink"
          >
            Record
          </button>
        )}

        {educationOpen && <EducationPanel onClose={() => setEducationOpen(false)} />}
        {assistantOpen && <AssistantPanel onClose={() => setAssistantOpen(false)} />}
      </div>

      <StatusBar />
    </div>
  )
}
