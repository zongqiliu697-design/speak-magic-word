import { useId, type ReactNode } from 'react'

export const INK = '#4a3428'

export const ink = {
  stroke: INK,
  strokeWidth: 2.4,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}

export function Svg({ bg, children }: { bg: string; children: ReactNode }) {
  const fill = `card-${useId().replace(/:/g, '')}`
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={fill} cx="32%" cy="18%" r="85%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="26%" stopColor={bg} />
          <stop offset="100%" stopColor={bg} />
        </radialGradient>
      </defs>
      <rect width="120" height="120" rx="28" fill={`url(#${fill})`} />
      <ellipse cx="44" cy="24" rx="36" ry="14" fill="#fff" opacity="0.5" />
      <rect x="3.5" y="3.5" width="113" height="113" rx="25" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" />
      {children}
    </svg>
  )
}

type Ear = 'cat' | 'point' | 'floppy' | 'bunny' | 'round' | 'tiny' | 'none'
type Tail = 'curl' | 'fluff' | 'short' | 'none'
type Mouth = 'smile' | 'tongue' | 'beak' | 'o' | 'none'

function Ears({ type, fur, inner }: { type: Ear; fur: string; inner: string }) {
  if (type === 'none') return null
  if (type === 'cat' || type === 'point' || type === 'tiny') {
    const h = type === 'point' ? 30 : type === 'tiny' ? 14 : 22
    const spread = type === 'tiny' ? 6 : 0
    return (
      <g>
        <path d={`M${40 - spread} 46 L${32 - spread} ${46 - h} L52 38 Z`} fill={fur} {...ink} />
        <path d={`M${80 + spread} 46 L${88 + spread} ${46 - h} L68 38 Z`} fill={fur} {...ink} />
        <path d={`M${42 - spread} 44 L${36 - spread} ${50 - h} L50 40 Z`} fill={inner} />
        <path d={`M${78 + spread} 44 L${84 + spread} ${50 - h} L70 40 Z`} fill={inner} />
      </g>
    )
  }
  if (type === 'floppy') {
    return (
      <g>
        <ellipse cx="28" cy="66" rx="12" ry="18" fill={fur} {...ink} />
        <ellipse cx="92" cy="66" rx="12" ry="18" fill={fur} {...ink} />
        <ellipse cx="28" cy="68" rx="6" ry="10" fill={inner} />
        <ellipse cx="92" cy="68" rx="6" ry="10" fill={inner} />
      </g>
    )
  }
  if (type === 'bunny') {
    return (
      <g>
        <ellipse cx="42" cy="28" rx="9" ry="22" fill={fur} {...ink} />
        <ellipse cx="78" cy="28" rx="9" ry="22" fill={fur} {...ink} />
        <ellipse cx="42" cy="30" rx="4.4" ry="14" fill={inner} />
        <ellipse cx="78" cy="30" rx="4.4" ry="14" fill={inner} />
      </g>
    )
  }
  return (
    <g>
      <circle cx="34" cy="30" r="13" fill={fur} {...ink} />
      <circle cx="86" cy="30" r="13" fill={fur} {...ink} />
      <circle cx="34" cy="30" r="6.5" fill={inner} />
      <circle cx="86" cy="30" r="6.5" fill={inner} />
    </g>
  )
}

function Eyes({ y, r }: { y: number; r: number }) {
  const gap = r + 9
  return (
    <g>
      <circle cx={60 - gap} cy={y} r={r} fill="#fff" {...ink} />
      <circle cx={60 + gap} cy={y} r={r} fill="#fff" {...ink} />
      <circle cx={60 - gap + 0.6} cy={y + 1} r={r * 0.46} fill="#f3b56a" />
      <circle cx={60 + gap + 0.6} cy={y + 1} r={r * 0.46} fill="#f3b56a" />
      <circle cx={60 - gap + 1} cy={y + 1.4} r={r * 0.24} fill="#3a2a24" />
      <circle cx={60 + gap + 1} cy={y + 1.4} r={r * 0.24} fill="#3a2a24" />
      <circle cx={60 - gap - 1.4} cy={y - 2} r={Math.max(1.6, r * 0.28)} fill="#fff" />
      <circle cx={60 + gap - 1.4} cy={y - 2} r={Math.max(1.6, r * 0.28)} fill="#fff" />
    </g>
  )
}

function Mouth({ y, kind }: { y: number; kind: Mouth }) {
  if (kind === 'none') return null
  if (kind === 'beak') return <path d={`M52 ${y - 2} L60 ${y + 10} L68 ${y - 2} Z`} fill="#ffb703" {...ink} />
  if (kind === 'o') return <ellipse cx="60" cy={y + 2} rx="5.5" ry="6.5" fill="#5c3b32" />
  if (kind === 'tongue') {
    return (
      <g>
        <path d={`M48 ${y} Q60 ${y + 11} 72 ${y}`} fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="60" cy={y + 8} rx="5.5" ry="4.2" fill="#ff7b7b" />
      </g>
    )
  }
  return (
    <path d={`M48 ${y} Q60 ${y + 10} 72 ${y}`} fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
  )
}

export function Creature({
  bg,
  fur,
  belly = '#fff1df',
  inner = '#ffd0c2',
  ear = 'round',
  earColor,
  tail = 'none',
  mouth = 'smile',
  cheek = '#ff9eb5',
  eye = 8,
  chibi = false,
  behind,
  under,
  extra,
}: {
  bg: string
  fur: string
  belly?: string
  inner?: string
  ear?: Ear
  earColor?: string
  tail?: Tail
  mouth?: Mouth
  cheek?: string
  eye?: number
  chibi?: boolean
  behind?: ReactNode
  under?: ReactNode
  extra?: ReactNode
}) {
  const headR = chibi ? 30 : 26
  const headY = chibi ? 56 : 50
  const bodyY = chibi ? 88 : 80
  const bodyRx = chibi ? 24 : 32
  const bodyRy = chibi ? 16 : 23
  return (
    <Svg bg={bg}>
      <ellipse cx="60" cy="110" rx="32" ry="6" fill="#4a342822" />
      {tail === 'curl' && (
        <path d="M84 90c14 4 18-14 8-18" fill="none" stroke={fur} strokeWidth="7" strokeLinecap="round" />
      )}
      {tail === 'fluff' && <ellipse cx="98" cy="78" rx="15" ry="12" fill={fur} {...ink} />}
      {tail === 'short' && <ellipse cx="94" cy="86" rx="10" ry="7" fill={fur} {...ink} />}
      {behind}
      <g transform={chibi ? 'translate(0 6)' : undefined}>
        <Ears type={ear} fur={earColor ?? fur} inner={inner} />
      </g>
      <ellipse cx="60" cy={bodyY} rx={bodyRx} ry={bodyRy} fill={fur} {...ink} />
      <ellipse cx="60" cy={bodyY + 5} rx={bodyRx * 0.55} ry={bodyRy * 0.5} fill={belly} />
      <circle cx="60" cy={headY} r={headR} fill={fur} {...ink} />
      <ellipse cx={60 - headR * 0.32} cy={headY - headR * 0.38} rx={headR * 0.32} ry={headR * 0.18} fill="#fff" opacity="0.6" />
      {under}
      <Eyes y={headY + 1} r={eye} />
      <Mouth y={headY + 14} kind={mouth} />
      <ellipse cx="40" cy={headY + 10} rx="6" ry="3.3" fill={cheek} opacity="0.85" />
      <ellipse cx="80" cy={headY + 10} rx="6" ry="3.3" fill={cheek} opacity="0.85" />
      {extra}
    </Svg>
  )
}

export function Whiskers({ y = 60 }: { y?: number }) {
  return (
    <g fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round">
      <path d={`M22 ${y} H42`} />
      <path d={`M22 ${y + 6} H40`} />
      <path d={`M78 ${y} H98`} />
      <path d={`M80 ${y + 6} H98`} />
    </g>
  )
}

export function Bow({ x, y, color = '#ff5d8f' }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <ellipse cx={x - 7} cy={y} rx="7" ry="5" fill={color} {...ink} />
      <ellipse cx={x + 7} cy={y} rx="7" ry="5" fill={color} {...ink} />
      <circle cx={x} cy={y} r="3.2" fill="#ffe0ec" {...ink} />
    </g>
  )
}

export function CuteFace({
  x = 60,
  y = 58,
  s = 1,
  sleep = false,
}: {
  x?: number
  y?: number
  s?: number
  sleep?: boolean
}) {
  if (sleep) {
    return (
      <g fill="none" stroke={INK} strokeWidth={2.2 * s} strokeLinecap="round">
        <path d={`M${x - 14 * s} ${y} q ${6 * s} ${5 * s} ${12 * s} 0`} />
        <path d={`M${x + 2 * s} ${y} q ${6 * s} ${5 * s} ${12 * s} 0`} />
        <path d={`M${x - 8 * s} ${y + 12 * s} q ${8 * s} ${6 * s} ${16 * s} 0`} />
      </g>
    )
  }
  const g = 12 * s
  const r = 5.5 * s
  return (
    <g>
      <ellipse cx={x - g} cy={y} rx={r * 0.9} ry={r} fill="#fff" {...ink} />
      <ellipse cx={x + g} cy={y} rx={r * 0.9} ry={r} fill="#fff" {...ink} />
      <circle cx={x - g + s} cy={y + s} r={r * 0.42} fill="#2b211c" />
      <circle cx={x + g + s} cy={y + s} r={r * 0.42} fill="#2b211c" />
      <path
        d={`M${x - 8 * s} ${y + 10 * s} Q${x} ${y + 18 * s} ${x + 8 * s} ${y + 10 * s}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  )
}
