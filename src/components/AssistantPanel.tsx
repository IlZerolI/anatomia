import { useEffect, useMemo, useRef, useState } from 'react'
import { SYSTEM_BY_ID, findStructure } from '@/data'
import type { Structure } from '@/types/anatomy'
import { useAnatomyStore } from '@/store/anatomyStore'
import { IconButton, cx } from './ui'
import { AssistIcon, CloseIcon } from './icons'

interface Settings {
  endpoint: string
  model: string
  apiKey: string
}

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SETTINGS_KEY = 'anatomia.assistant.settings'

const DEFAULT_SETTINGS: Settings = {
  endpoint: 'https://api.openai.com/v1',
  model: 'gpt-4o-mini',
  apiKey: '',
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw) as Partial<Settings>
    return { ...DEFAULT_SETTINGS, ...parsed }
  } catch {
    return DEFAULT_SETTINGS
  }
}

/** The structure record serialised as grounding context for the model. */
function structureContext(structure: Structure | undefined): string {
  if (!structure) return 'No structure is selected.'
  const system = SYSTEM_BY_ID.get(structure.system)
  return [
    `Name: ${structure.name}`,
    structure.latin ? `Latin: ${structure.latin}` : '',
    structure.scientificName ? `Synonym: ${structure.scientificName}` : '',
    `System: ${system?.name ?? structure.system}`,
    `Region: ${structure.region}`,
    `Location: ${structure.location}`,
    `Functions: ${structure.functions.join('; ')}`,
    `Description: ${structure.description}`,
    ...structure.attributes.map((attribute) => `${attribute.label}: ${attribute.value}`),
    ...(structure.terminology ?? []).map((entry) => `${entry.term}: ${entry.meaning}`),
    `References: ${structure.references
      .map((reference) => `${reference.work}${reference.edition ? ` (${reference.edition})` : ''}`)
      .join('; ')}`,
  ]
    .filter(Boolean)
    .join('\n')
}

const SYSTEM_PROMPT =
  'You are an anatomy teaching assistant inside the ANATOMIA atlas. Answer only from the supplied structure record and generally established anatomy. Never invent a structure, a function, a citation, a page number or a URL. If the record does not cover the question, say what is missing and answer only what is well established, clearly marked as general anatomy. Keep answers concise (under 180 words) and cite the works named in the record by name when you use them.'

export function AssistantPanel({ onClose }: { onClose: () => void }) {
  const selectedId = useAnatomyStore((state) => state.selectedId)
  const view = useAnatomyStore((state) => state.view)
  const structure = findStructure(selectedId, view)

  const [settings, setSettings] = useState<Settings>(() => loadSettings())
  const [showSettings, setShowSettings] = useState(() => !loadSettings().apiKey)
  const [messages, setMessages] = useState<Message[]>([])
  const [prompt, setPrompt] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)

  const context = useMemo(() => structureContext(structure), [structure])

  useEffect(() => {
    if (!showSettings) localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings, showSettings])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight })
  }, [messages, busy])

  const send = async () => {
    const question = prompt.trim()
    if (!question || busy) return
    if (!settings.apiKey.trim()) {
      setShowSettings(true)
      setError('Add an API key to use the assistant. The atlas works fully without it.')
      return
    }

    setPrompt('')
    setError(null)
    const nextMessages: Message[] = [...messages, { role: 'user', content: question }]
    setMessages(nextMessages)
    setBusy(true)

    try {
      const endpoint = settings.endpoint.replace(/\/+$/, '')
      const response = await fetch(`${endpoint}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${settings.apiKey}`,
        },
        body: JSON.stringify({
          model: settings.model,
          temperature: 0.2,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            {
              role: 'system',
              content: `Selected structure record:\n${context}`,
            },
            ...nextMessages.map((message) => ({
              role: message.role,
              content: message.content,
            })),
          ],
        }),
      })

      if (!response.ok) {
        throw new Error(`The provider replied ${response.status}. Check the endpoint, model and key.`)
      }

      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[]
      }
      const answer = data.choices?.[0]?.message?.content?.trim()
      if (!answer) throw new Error('The provider returned an empty answer.')
      setMessages([...nextMessages, { role: 'assistant', content: answer }])
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The request failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="absolute inset-y-0 right-0 z-40 flex w-[372px] flex-col border-l border-line bg-deep shadow-2xl">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="text-violet">
            <AssistIcon size={13} />
          </span>
          <span className="label-caps text-ink/80">Anatomy assistant</span>
          <span className="text-[8.5px] uppercase tracking-[0.1em] text-muted/50">optional</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowSettings((current) => !current)}
            className={cx(
              'border px-1.5 py-[1px] text-[9px] uppercase tracking-[0.08em]',
              showSettings ? 'border-violet/50 text-violet' : 'border-line text-muted hover:text-ink',
            )}
          >
            Setup
          </button>
          <IconButton label="Close the assistant" onClick={onClose} className="h-6 w-6">
            <CloseIcon size={11} />
          </IconButton>
        </div>
      </div>

      <div className="border-b border-line px-3 py-2">
        <div className="text-[9px] uppercase tracking-[0.12em] text-muted/60">Selected structure</div>
        <div className="mt-0.5 text-[12px] text-ink">
          {structure ? structure.name : 'Nothing selected'}
        </div>
        <p className="mt-0.5 text-[10px] leading-snug text-muted/80">
          {structure
            ? 'Questions are answered against this record. The assistant cannot change the model or the database.'
            : 'Select a structure first so the assistant has a record to work from.'}
        </p>
      </div>

      {showSettings && (
        <div className="border-b border-line px-3 py-2">
          <p className="text-[10px] leading-relaxed text-muted">
            This is a bring-your-own-provider assistant. It calls an OpenAI-compatible endpoint of
            your choice; the address and key stay in this browser's local storage and are sent only to
            that endpoint. The atlas is fully functional without it.
          </p>
          <label className="mt-2 block text-[9px] uppercase tracking-[0.1em] text-muted/70">
            Endpoint
            <input
              value={settings.endpoint}
              onChange={(event) => setSettings({ ...settings, endpoint: event.target.value })}
              className="mt-0.5 w-full border border-line bg-panel/60 px-1.5 py-1 text-[10.5px] normal-case tracking-normal text-ink focus:border-violet/50 focus:outline-none"
              placeholder="https://api.openai.com/v1"
              spellCheck={false}
            />
          </label>
          <p className="mt-1 text-[9.5px] leading-snug text-muted/60">
            Any OpenAI-compatible API works. For Gemini, enter{' '}
            <span className="font-mono text-[9px]">
              https://generativelanguage.googleapis.com/v1beta/openai
            </span>{' '}
            and a Gemini model name. A local server such as Ollama works the same way.
          </p>
          <label className="mt-1.5 block text-[9px] uppercase tracking-[0.1em] text-muted/70">
            Model
            <input
              value={settings.model}
              onChange={(event) => setSettings({ ...settings, model: event.target.value })}
              className="mt-0.5 w-full border border-line bg-panel/60 px-1.5 py-1 text-[10.5px] normal-case tracking-normal text-ink focus:border-violet/50 focus:outline-none"
              placeholder="gpt-4o-mini"
              spellCheck={false}
            />
          </label>
          <label className="mt-1.5 block text-[9px] uppercase tracking-[0.1em] text-muted/70">
            API key
            <input
              type="password"
              value={settings.apiKey}
              onChange={(event) => setSettings({ ...settings, apiKey: event.target.value })}
              className="mt-0.5 w-full border border-line bg-panel/60 px-1.5 py-1 text-[10.5px] normal-case tracking-normal text-ink focus:border-violet/50 focus:outline-none"
              placeholder="sk-…"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <div className="mt-1.5 flex justify-between">
            <span className="text-[9px] text-muted/60">Stored locally, never sent anywhere else.</span>
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="text-[9.5px] text-cyan/80 hover:text-cyan"
            >
              done
            </button>
          </div>
        </div>
      )}

      <div ref={scroller} className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-2">
        {messages.length === 0 && (
          <div className="space-y-1.5 text-[10.5px] leading-relaxed text-muted/80">
            <p className="text-[11px] text-ink/80">Ask about the selected structure:</p>
            {[
              'What does this structure do?',
              'Where is it located and what surrounds it?',
              'What is it connected to?',
              'Which structures does it supply or receive?',
            ].map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setPrompt(suggestion)}
                className="block w-full border border-line/60 px-2 py-1 text-left text-[10.5px] text-ink/75 hover:border-violet/40 hover:text-violet"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={cx(
              'border px-2 py-1.5 text-[11px] leading-relaxed',
              message.role === 'user'
                ? 'border-line bg-panel/50 text-ink/85'
                : 'border-violet/25 bg-violet/5 text-ink/90',
            )}
          >
            <div className="mb-0.5 text-[8.5px] uppercase tracking-[0.12em] text-muted/60">
              {message.role === 'user' ? 'You' : 'Assistant'}
            </div>
            <div className="whitespace-pre-wrap">{message.content}</div>
          </div>
        ))}
        {busy && (
          <div className="border border-line/60 px-2 py-1.5 text-[10.5px] text-muted">
            Waiting for the provider…
          </div>
        )}
        {error && (
          <div className="border border-rose/40 bg-rose/10 px-2 py-1.5 text-[10.5px] leading-snug text-rose">
            {error}
          </div>
        )}
      </div>

      <div className="border-t border-line p-2">
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              void send()
            }
          }}
          rows={2}
          placeholder={structure ? `Ask about the ${structure.name.toLowerCase()}…` : 'Select a structure first'}
          disabled={!structure || busy}
          className="w-full resize-none border border-line bg-panel/50 px-2 py-1.5 text-[11px] leading-snug text-ink placeholder:text-muted/60 focus:border-violet/40 focus:outline-none disabled:opacity-50"
        />
        <div className="mt-1 flex items-center justify-between">
          <span className="text-[9px] text-muted/55">Enter to send · Shift+Enter for a new line</span>
          <button
            type="button"
            onClick={() => void send()}
            disabled={!structure || busy || prompt.trim().length === 0}
            className="border border-violet/40 bg-violet/10 px-2.5 py-1 text-[10.5px] text-violet transition-colors hover:bg-violet/20 disabled:opacity-40"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  )
}
