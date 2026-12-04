import { useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ')
}

export function Panel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cx('border border-line bg-deep', className)}>{children}</section>
  )
}

export function Section({
  title,
  latin,
  action,
  children,
  defaultOpen = true,
  dense,
}: {
  title: string
  latin?: string
  action?: ReactNode
  children: ReactNode
  defaultOpen?: boolean
  dense?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-line/70 last:border-b-0">
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="group flex min-w-0 flex-1 items-center gap-1.5 text-left"
          aria-expanded={open}
        >
          <Chevron open={open} />
          <span className="label-caps group-hover:text-ink">{title}</span>
          {latin && <span className="truncate text-[10px] italic text-muted/60">{latin}</span>}
        </button>
        {action}
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className={dense ? 'px-1 pb-1' : 'px-3 pb-3'}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="9"
      height="9"
      viewBox="0 0 10 10"
      className={cx('shrink-0 text-muted transition-transform', open ? 'rotate-90' : '')}
      aria-hidden
    >
      <path d="M3 1.5 L7 5 L3 8.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-3 py-1.5">
      <span className="min-w-0">
        <span className="block text-[12px] leading-tight text-ink/90">{label}</span>
        {description && (
          <span className="mt-0.5 block text-[10px] leading-snug text-muted">{description}</span>
        )}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cx(
          'relative mt-0.5 h-[16px] w-[28px] shrink-0 rounded-full border transition-colors',
          checked ? 'border-cyan/70 bg-cyan/25' : 'border-line bg-panel',
        )}
      >
        <span
          className={cx(
            'absolute top-[2px] h-[10px] w-[10px] rounded-full transition-all',
            checked ? 'left-[14px] bg-cyan' : 'left-[3px] bg-muted/70',
          )}
        />
      </button>
    </label>
  )
}

export function Slider({
  value,
  min,
  max,
  step = 0.01,
  onChange,
  label,
  format = (v) => v.toFixed(2),
  disabled,
}: {
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  label: string
  format?: (value: number) => string
  disabled?: boolean
}) {
  return (
    <div className={cx('py-1.5', disabled && 'opacity-40')}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-muted">{label}</span>
        <span className="font-mono text-ink/80">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
        className="mt-1 h-1 w-full cursor-pointer appearance-none rounded-full bg-line accent-cyan disabled:cursor-not-allowed"
      />
    </div>
  )
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: { value: T; label: string; title?: string }[]
  onChange: (value: T) => void
  label?: string
}) {
  return (
    <div>
      {label && <div className="mb-1 text-[10px] text-muted">{label}</div>}
      <div className="flex rounded-sm border border-line bg-panel/60 p-[2px]">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            title={option.title}
            onClick={() => onChange(option.value)}
            className={cx(
              'flex-1 rounded-[2px] px-2 py-1 text-[10px] transition-colors',
              value === option.value
                ? 'bg-cyan/15 text-cyan'
                : 'text-muted hover:text-ink/80',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Badge({
  children,
  color,
  className,
}: {
  children: ReactNode
  color?: string
  className?: string
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 border border-line/80 bg-panel/70 px-1.5 py-[2px] text-[9.5px] uppercase tracking-[0.1em] text-muted',
        className,
      )}
    >
      {color && (
        <span
          className="h-[5px] w-[5px] rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden
        />
      )}
      {children}
    </span>
  )
}

export function IconButton({
  children,
  label,
  onClick,
  active,
  disabled,
  className,
}: {
  children: ReactNode
  label: string
  onClick?: () => void
  active?: boolean
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cx(
        'inline-flex h-7 w-7 items-center justify-center rounded-sm border border-transparent text-muted transition-colors',
        'hover:border-line hover:bg-panel hover:text-ink',
        active && 'border-cyan/40 bg-cyan/10 text-cyan hover:text-cyan',
        disabled && 'cursor-not-allowed opacity-35 hover:border-transparent hover:bg-transparent hover:text-muted',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function EmptyHint({ children }: { children: ReactNode }) {
  return (
    <p className="px-3 py-2 text-[11px] leading-relaxed text-muted/80">{children}</p>
  )
}

export function KeyValueRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[86px_1fr] gap-2 border-b border-line/40 py-1.5 last:border-b-0">
      <div className="text-[10px] uppercase tracking-[0.08em] text-muted/80">{label}</div>
      <div className="text-[11.5px] leading-snug text-ink/85">{children}</div>
    </div>
  )
}
