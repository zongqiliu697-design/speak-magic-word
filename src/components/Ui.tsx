import type { ReactNode } from 'react'

const COLORS = ['#ff4d8d', '#ff8a00', '#0eab98', '#7a5cff', '#2fbe63']

export function HeartIcon({ filled, className = 'h-8 w-8' }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 48 44" className={className} aria-hidden="true">
      <path
        d="M24 40 L6 22 C-2 12 6 2 16 6 C20 8 22 12 24 16 C26 12 28 8 32 6 C42 2 50 12 42 22 Z"
        fill={filled ? '#ff4d6d' : '#e7d7c4'}
        stroke="#4a3428"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function StarIcon({ filled, className = 'h-6 w-6' }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 4 L30 18 H44 L33 26 L37 42 L24 33 L11 42 L15 26 L4 18 H18 Z"
        fill={filled ? '#ffd447' : '#eadcc6'}
        stroke="#4a3428"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MicIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <rect x="16" y="6" width="16" height="24" rx="8" fill="#fff" stroke="#4a3428" strokeWidth="3" />
      <path d="M10 22 a14 14 0 0 0 28 0" fill="none" stroke="#4a3428" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 36 V44 M16 44 H32" stroke="#4a3428" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Hearts({ hp, max = 5 }: { hp: number; max?: number }) {
  return (
    <div className="flex flex-nowrap justify-center gap-1" data-testid="hero-hp" data-hp={hp}>
      {Array.from({ length: max }, (_, index) => (
        <HeartIcon key={index} filled={index < hp} className="h-7 w-7 sm:h-8 sm:w-8" />
      ))}
    </div>
  )
}

export function Stars({ n, of = 3 }: { n: number; of?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} 颗星`}>
      {Array.from({ length: of }, (_, index) => (
        <StarIcon key={index} filled={index < n} />
      ))}
    </span>
  )
}

type Tone = 'sun' | 'berry' | 'leaf' | 'sky' | 'cream' | 'grape'

const TONES: Record<Tone, string> = {
  sun: 'bg-[#ffd447]',
  berry: 'bg-[#ff8fb8]',
  leaf: 'bg-[#8ee4b0]',
  sky: 'bg-[#8fd4ff]',
  cream: 'bg-[#fff6e6]',
  grape: 'bg-[#d5c6ff]',
}

export function Btn({
  children,
  onClick,
  tone = 'sun',
  className = '',
  disabled,
  testId,
}: {
  children: ReactNode
  onClick?: () => void
  tone?: Tone
  className?: string
  disabled?: boolean
  testId?: string
}) {
  return (
    <button type="button" disabled={disabled} data-testid={testId} onClick={onClick} className={`btn-chunky ${TONES[tone]} ${className}`}>
      {children}
    </button>
  )
}

export function Modal({
  title,
  children,
  onClose,
  titleTestId,
}: {
  title?: string
  children: ReactNode
  onClose?: () => void
  titleTestId?: string
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center" role="dialog">
      <div className="absolute inset-0 bg-[#4a3428]/45" onClick={onClose} />
      <div className="card-pop relative max-h-[88dvh] w-full max-w-lg overflow-auto p-5">
        {title ? (
          <h2 className="font-display mb-3 text-center text-4xl" data-testid={titleTestId}>
            {title}
          </h2>
        ) : null}
        {children}
      </div>
    </div>
  )
}

export function PhonicsWord({
  chunks,
  pulse,
  testId,
  compact = false,
  huge = false,
  chips = true,
  sentence = false,
}: {
  chunks: string[]
  pulse: number | null
  testId?: string
  compact?: boolean
  huge?: boolean
  chips?: boolean
  sentence?: boolean
}) {
  const text = sentence ? chunks.join(' ') : chunks.join('')
  const big = text.length >= 8
  const wordSize = sentence
    ? text.length > 14
      ? 'text-3xl sm:text-4xl'
      : 'text-4xl sm:text-5xl'
    : huge
      ? big
        ? 'text-5xl sm:text-7xl'
        : 'text-7xl sm:text-8xl'
      : compact
        ? big
          ? 'text-4xl'
          : 'text-5xl'
        : big
          ? 'text-5xl sm:text-6xl'
          : 'text-6xl sm:text-7xl'
  return (
    <div className={`flex flex-col items-center ${huge ? 'gap-3' : compact ? 'gap-2' : 'gap-3'}`}>
      <div
        className={`flex max-w-full justify-center font-black leading-none ${sentence ? 'flex-wrap gap-x-2 gap-y-1' : 'flex-nowrap'} ${wordSize}`}
        data-testid={testId}
        data-word={text}
      >
        {chunks.map((chunk, index) => (
          <span key={`${chunk}-${index}`} className={pulse === index ? 'phonics-pulse' : ''} style={{ color: COLORS[index % COLORS.length] }}>
            {chunk}
          </span>
        ))}
      </div>
      {chips ? <div className="flex flex-wrap justify-center gap-2">
        {chunks.map((chunk, index) => (
          <span
            key={`chip-${chunk}-${index}`}
            className={`rounded-full font-bold text-white ${huge ? 'px-4 py-1 text-2xl' : compact ? 'px-2 py-0.5 text-base' : 'px-3 py-1 text-lg'}`}
            style={{ background: COLORS[index % COLORS.length] }}
          >
            {chunk}
          </span>
        ))}
      </div> : null}
    </div>
  )
}

export function TopBar({ title, onBack, extra }: { title: string; onBack?: () => void; extra?: ReactNode }) {
  return (
    <header className="m-3 flex items-center gap-2 rounded-full border-[3px] border-[#4a3428] bg-[#fff6e6] px-3 py-2 text-[#4a3428] shadow-[0_5px_0_#4a3428]">
      {onBack ? (
        <Btn tone="sky" className="!min-h-12 !px-4" onClick={onBack} testId="back">
          返回
        </Btn>
      ) : null}
      <h1 className="font-display min-w-0 flex-1 truncate text-2xl sm:text-3xl">{title}</h1>
      {extra}
    </header>
  )
}
