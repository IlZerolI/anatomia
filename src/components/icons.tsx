interface IconProps {
  size?: number
  className?: string
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 16 16',
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 1.3,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export function SearchIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="7" cy="7" r="4.2" />
      <path d="M10.2 10.2 L14 14" />
    </svg>
  )
}

export function EyeIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M1.4 8 C3.4 4.6 5.6 3.2 8 3.2 C10.4 3.2 12.6 4.6 14.6 8 C12.6 11.4 10.4 12.8 8 12.8 C5.6 12.8 3.4 11.4 1.4 8 Z" />
      <circle cx="8" cy="8" r="2.1" />
    </svg>
  )
}

export function EyeOffIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2.2 5.2 C1.8 6 1.6 7 1.4 8 C3.4 11.4 5.6 12.8 8 12.8 C9.1 12.8 10.2 12.5 11.3 11.9" />
      <path d="M5.2 3.7 C6 3.4 7 3.2 8 3.2 C10.4 3.2 12.6 4.6 14.6 8 C14.2 8.8 13.7 9.5 13.2 10" />
      <path d="M2.5 2.5 L13.5 13.5" />
    </svg>
  )
}

export function LayersIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M8 1.8 L14 4.8 L8 7.8 L2 4.8 Z" />
      <path d="M2 8 L8 11 L14 8" />
      <path d="M2 11.2 L8 14.2 L14 11.2" />
    </svg>
  )
}

export function BookmarkIcon({ size = 12, className, filled }: IconProps & { filled?: boolean }) {
  return (
    <svg {...base(size)} className={className} fill={filled ? 'currentColor' : 'none'}>
      <path d="M4 2.2 H12 V14 L8 11.1 L4 14 Z" />
    </svg>
  )
}

export function FocusIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2 5.6 V2 H5.6" />
      <path d="M10.4 2 H14 V5.6" />
      <path d="M14 10.4 V14 H10.4" />
      <path d="M5.6 14 H2 V10.4" />
      <circle cx="8" cy="8" r="2" />
    </svg>
  )
}

export function ResetIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M3.2 8 A4.8 4.8 0 1 0 4.6 4.1" />
      <path d="M2.4 2.2 V5.4 H5.6" />
    </svg>
  )
}

export function IsolateIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="8" cy="8" r="5.4" strokeDasharray="2 1.6" />
      <circle cx="8" cy="8" r="2.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function BrainIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M8 2.2 C6 1.6 4.2 2.6 4.4 4.2 C3.2 4.7 2.9 6 3.6 7 C2.9 8.2 3.4 9.7 4.7 10.1 C4.7 11.8 6.3 12.9 8 12.8" />
      <path d="M8 2.2 C10 1.6 11.8 2.6 11.6 4.2 C12.8 4.7 13.1 6 12.4 7 C13.1 8.2 12.6 9.7 11.3 10.1 C11.3 11.8 9.7 12.9 8 12.8" />
      <path d="M8 2.4 V12.8" />
    </svg>
  )
}

export function GraphIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="8" cy="3" r="1.7" />
      <circle cx="3.2" cy="11.4" r="1.7" />
      <circle cx="12.8" cy="11.4" r="1.7" />
      <path d="M8 4.7 L4.1 9.9" />
      <path d="M8 4.7 L11.9 9.9" />
      <path d="M4.9 11.4 H11.1" />
    </svg>
  )
}

export function AssistIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M8 1.8 L9.5 6.5 L14.2 8 L9.5 9.5 L8 14.2 L6.5 9.5 L1.8 8 L6.5 6.5 Z" />
    </svg>
  )
}

export function BookIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2.2 3.2 C4 2.6 6.2 2.8 8 4 C9.8 2.8 12 2.6 13.8 3.2 V12.4 C12 11.8 9.8 12 8 13.2 C6.2 12 4 11.8 2.2 12.4 Z" />
      <path d="M8 4 V13.2" />
    </svg>
  )
}

export function CloseIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M3.6 3.6 L12.4 12.4" />
      <path d="M12.4 3.6 L3.6 12.4" />
    </svg>
  )
}

export function ArrowIcon({ size = 12, className }: IconProps & { direction?: 'left' | 'right' | 'up' | 'down' }) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2.4 8 H13.6" />
      <path d="M9.6 4 L13.6 8 L9.6 12" />
    </svg>
  )
}

export function PlusIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M8 2.8 V13.2" />
      <path d="M2.8 8 H13.2" />
    </svg>
  )
}

export function MinusIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2.8 8 H13.2" />
    </svg>
  )
}

export function HeartIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M8 2.5 C5.8 2.5 3.3 5.2 3.3 8 C3.3 10.8 5.8 13.5 8 13.5 C8.2 13.5 10.7 10.8 10.7 8 C10.7 5.2 8.2 2.5 8 2.5 Z" />
    </svg>
  )
}

export function LungsIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 8 C4 6 7 5 9 5 C11 5 12 6 12 8 C12 10 11 11 9 11 C7 11 4 10 4 8 Z" />
    </svg>
  )
}
