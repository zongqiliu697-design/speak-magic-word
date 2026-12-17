import type { ReactNode } from 'react'
import type { MonsterKind } from '../data/stages'

const INK = '#4a3428'

function Face({ x, y, down = false, s = 1 }: { x: number; y: number; down?: boolean; s?: number }) {
  const gap = 18 * s
  const rx = 11 * s
  const ry = 13 * s
  if (down) {
    return (
      <g fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round">
        <path d={`M ${x - gap - 2} ${y} q 8 9 16 0`} />
        <path d={`M ${x + gap - 14} ${y} q 8 9 16 0`} />
        <path d={`M ${x - 16} ${y + 24} q 16 14 32 0`} />
      </g>
    )
  }
  return (
    <g>
      <ellipse cx={x - gap} cy={y} rx={rx} ry={ry} fill="#fff" stroke={INK} strokeWidth="2.6" />
      <ellipse cx={x + gap} cy={y} rx={rx} ry={ry} fill="#fff" stroke={INK} strokeWidth="2.6" />
      <circle cx={x - gap + 2} cy={y + 2} r={4.3 * s} fill="#2b211c" />
      <circle cx={x + gap + 2} cy={y + 2} r={4.3 * s} fill="#2b211c" />
      <circle cx={x - gap - 2} cy={y - 3} r={1.8 * s} fill="#fff" />
      <circle cx={x + gap - 2} cy={y - 3} r={1.8 * s} fill="#fff" />
      <ellipse cx={x - gap - 14} cy={y + 14} rx={8 * s} ry={4.5 * s} fill="#ff9eb5" opacity="0.9" />
      <ellipse cx={x + gap + 14} cy={y + 14} rx={8 * s} ry={4.5 * s} fill="#ff9eb5" opacity="0.9" />
      <path
        d={`M ${x - 16} ${y + 22} Q ${x} ${y + 36} ${x + 16} ${y + 22}`}
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  )
}

export function Wizard({ mood = 'idle' }: { mood?: 'idle' | 'cast' | 'hurt' | 'win' }) {
  const cast = mood === 'cast'
  return (
    <svg viewBox="0 0 180 210" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="198" rx="48" ry="8" fill="#4a342833" />
      <path
        d="M48 112 Q36 168 46 190 H134 Q144 168 132 112 Q112 128 90 128 Q68 128 48 112 Z"
        fill="#5aa6ff"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M58 150 Q90 170 122 150 L116 190 H64 Z" fill="#3d8eef" />
      <rect x="62" y="176" width="56" height="12" rx="4" fill="#ffd447" stroke={INK} strokeWidth="3" />
      <circle cx="90" cy="148" r="10" fill="#ffe38a" stroke={INK} strokeWidth="2.4" />
      <path d="M90 140 v16 M82 148 h16" stroke="#e39b12" strokeWidth="2" />
      <ellipse cx="70" cy="194" rx="14" ry="7" fill="#ffd447" stroke={INK} strokeWidth="3" />
      <ellipse cx="112" cy="194" rx="14" ry="7" fill="#ffd447" stroke={INK} strokeWidth="3" />
      <path d="M52 120 Q28 138 34 158" fill="none" stroke="#5aa6ff" strokeWidth="16" strokeLinecap="round" />
      <path d="M52 120 Q28 138 34 158" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="34" cy="160" r="8" fill="#ffd2b0" stroke={INK} strokeWidth="2.5" />
      <path
        d={cast ? 'M128 116 Q156 78 150 58' : 'M128 120 Q160 136 152 156'}
        fill="none"
        stroke="#5aa6ff"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d={cast ? 'M128 116 Q156 78 150 58' : 'M128 120 Q160 136 152 156'}
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx={cast ? 150 : 152} cy={cast ? 56 : 158} r="8" fill="#ffd2b0" stroke={INK} strokeWidth="2.5" />
      <circle cx="90" cy="86" r="32" fill="#ffd2b0" stroke={INK} strokeWidth="3" />
      <path d="M64 78 Q72 64 80 76 Q90 60 100 76 Q108 62 118 78 L112 90 H68 Z" fill="#6b3a22" />
      {mood === 'hurt' ? (
        <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d="M72 84 q6 7 12 0" />
          <path d="M96 84 q6 7 12 0" />
          <path d="M80 102 q10 4 20 0" />
        </g>
      ) : mood === 'win' ? (
        <g>
          <path d="M70 84 q8-8 14 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M96 84 q8-8 14 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M74 98 Q90 116 106 98" fill="#ff8b7b" stroke={INK} strokeWidth="3" />
        </g>
      ) : (
        <g>
          <ellipse cx="76" cy="86" rx="8" ry="9" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="104" cy="86" rx="8" ry="9" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="78" cy="88" r="3.3" fill="#2b211c" />
          <circle cx="106" cy="88" r="3.3" fill="#2b211c" />
          <circle cx="76" cy="85" r="1.4" fill="#fff" />
          <circle cx="104" cy="85" r="1.4" fill="#fff" />
          <path d="M78 102 Q90 112 102 102" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      <ellipse cx="66" cy="96" rx="6" ry="3.4" fill="#ff9eb5" />
      <ellipse cx="114" cy="96" rx="6" ry="3.4" fill="#ff9eb5" />
      <path d="M90 18 L126 78 H54 Z" fill="#7c5cff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="90" cy="78" rx="44" ry="12" fill="#6846f0" stroke={INK} strokeWidth="3" />
      <rect x="66" y="66" width="48" height="10" rx="4" fill="#ffd447" stroke={INK} strokeWidth="2.4" />
      <path d="M90 30 l3.2 8 h8.2 l-6.6 5 2.4 8-7.2-5-7.2 5 2.4-8-6.6-5 h8.2 z" fill="#ffe38a" stroke={INK} strokeWidth="1.4" />
      <g transform={cast ? 'translate(132 8) rotate(-18)' : 'translate(138 124) rotate(28)'}>
        <rect x="-3" y="0" width="6" height="40" rx="3" fill="#c9854a" stroke={INK} strokeWidth="2" />
        <path d="M0 -14 l4 10 h10 l-8 6 3 10-9-6-9 6 3-10-8-6 h10 z" fill="#ffd447" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

export function Owl({ mood = 'idle' }: { mood?: 'idle' | 'cheer' | 'think' | 'oops' }) {
  const look = mood === 'think' ? 4 : mood === 'oops' ? 0 : 2
  return (
    <svg viewBox="0 0 160 150" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="80" cy="140" rx="36" ry="6" fill="#4a342822" />
      <g className="wing wing-l">
        <ellipse cx="30" cy="88" rx="22" ry="16" fill="#d0924e" stroke={INK} strokeWidth="3" />
      </g>
      <g className="wing wing-r">
        <ellipse cx="130" cy="88" rx="22" ry="16" fill="#d0924e" stroke={INK} strokeWidth="3" />
      </g>
      <path d="M50 58 L40 30 L64 50 Z" fill="#c9854a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M110 58 L120 30 L96 50 Z" fill="#c9854a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="80" cy="90" rx="40" ry="40" fill="#e0a15c" stroke={INK} strokeWidth="3" />
      <ellipse cx="80" cy="102" rx="24" ry="26" fill="#fff3dd" stroke={INK} strokeWidth="2.4" />
      <path d="M70 108 h8 M82 114 h8 M70 122 h10" stroke="#e7c39a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="62" cy="76" r="16" fill="#fff" stroke={INK} strokeWidth="3" />
      <circle cx="98" cy="76" r="16" fill="#fff" stroke={INK} strokeWidth="3" />
      <circle cx={62 + look} cy="78" r={mood === 'oops' ? 3.2 : 6} fill="#2b211c" />
      <circle cx={98 + look} cy="78" r={mood === 'oops' ? 3.2 : 6} fill="#2b211c" />
      <circle cx={59 + look} cy="75" r="2" fill="#fff" />
      <circle cx={95 + look} cy="75" r="2" fill="#fff" />
      <path d="M74 94 L80 104 L86 94 Z" fill="#ffb703" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="48" cy="128" rx="10" ry="5" fill="#f0a202" stroke={INK} strokeWidth="2" />
      <ellipse cx="112" cy="128" rx="10" ry="5" fill="#f0a202" stroke={INK} strokeWidth="2" />
      <ellipse cx="112" cy="50" rx="8" ry="5" fill="#ff6fa5" stroke={INK} strokeWidth="2" />
      <ellipse cx="126" cy="50" rx="8" ry="5" fill="#ff6fa5" stroke={INK} strokeWidth="2" />
      <circle cx="119" cy="50" r="3.2" fill="#ffe0ec" stroke={INK} strokeWidth="2" />
    </svg>
  )
}

function Puff({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="78" rx="62" ry="40" fill="#ff5d6c" stroke={INK} strokeWidth="3" />
      <circle cx="70" cy="62" r="12" fill="#fff" />
      <circle cx="108" cy="52" r="10" fill="#fff" />
      <circle cx="136" cy="68" r="9" fill="#fff" />
      <rect x="78" y="100" width="44" height="48" rx="18" fill="#fff1d6" stroke={INK} strokeWidth="3" />
      <Face x={100} y={118} down={down} s={0.72} />
      <ellipse cx="70" cy="162" rx="14" ry="8" fill="#f6c9a0" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="130" cy="162" rx="14" ry="8" fill="#f6c9a0" stroke={INK} strokeWidth="2.4" />
    </g>
  )
}

function Cater({ down }: { down: boolean }) {
  return (
    <g>
      <circle cx="48" cy="120" r="26" fill="#8ed85a" stroke={INK} strokeWidth="3" />
      <circle cx="86" cy="112" r="28" fill="#7dce4a" stroke={INK} strokeWidth="3" />
      <circle cx="124" cy="120" r="26" fill="#6ec244" stroke={INK} strokeWidth="3" />
      <circle cx="156" cy="126" r="20" fill="#8ed85a" stroke={INK} strokeWidth="3" />
      <path d="M40 96 Q28 70 48 78" fill="none" stroke="#3cbe6a" strokeWidth="4" />
      <ellipse cx="46" cy="74" rx="10" ry="6" fill="#57c36b" stroke={INK} strokeWidth="2" />
      <Face x={86} y={108} down={down} s={0.7} />
    </g>
  )
}

function MudFrog({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="70" cy="78" rx="22" ry="16" fill="#7dce4a" stroke={INK} strokeWidth="3" />
      <ellipse cx="130" cy="78" rx="22" ry="16" fill="#7dce4a" stroke={INK} strokeWidth="3" />
      <ellipse cx="100" cy="118" rx="58" ry="42" fill="#8ed85a" stroke={INK} strokeWidth="3" />
      <ellipse cx="100" cy="132" rx="28" ry="18" fill="#d9ffb0" />
      <circle cx="70" cy="78" r="8" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="130" cy="78" r="8" fill="#fff" stroke={INK} strokeWidth="2" />
      {down ? (
        <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d="M64 80 q6 6 12 0" />
          <path d="M124 80 q6 6 12 0" />
        </g>
      ) : (
        <>
          <circle cx="72" cy="80" r="3" fill="#2b211c" />
          <circle cx="132" cy="80" r="3" fill="#2b211c" />
        </>
      )}
      <path d="M84 128 Q100 142 116 128" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="140" r="8" fill="#8a6244" />
      <circle cx="160" cy="126" r="6" fill="#8a6244" />
    </g>
  )
}

function Treant({ down }: { down: boolean }) {
  return (
    <g>
      <rect x="78" y="70" width="44" height="90" rx="16" fill="#c9854a" stroke={INK} strokeWidth="3" />
      <circle cx="70" cy="64" r="22" fill="#3cbe6a" stroke={INK} strokeWidth="3" />
      <circle cx="110" cy="46" r="28" fill="#2ea85a" stroke={INK} strokeWidth="3" />
      <circle cx="142" cy="70" r="20" fill="#57c36b" stroke={INK} strokeWidth="3" />
      <path d="M78 110 Q48 100 40 130" fill="none" stroke="#a8743c" strokeWidth="10" strokeLinecap="round" />
      <path d="M122 110 Q156 96 164 128" fill="none" stroke="#a8743c" strokeWidth="10" strokeLinecap="round" />
      <Face x={100} y={108} down={down} s={0.72} />
      <circle cx="126" cy="40" r="6" fill="#ff8fb8" />
    </g>
  )
}

function Crab({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="120" rx="52" ry="36" fill="#ff6a4a" stroke={INK} strokeWidth="3" />
      <path d="M48 100 Q20 70 40 60" fill="none" stroke="#ff6a4a" strokeWidth="10" strokeLinecap="round" />
      <path d="M40 60 L24 48 L46 52" fill="#ff8a68" stroke={INK} strokeWidth="3" />
      <path d="M152 100 Q180 70 160 60" fill="none" stroke="#ff6a4a" strokeWidth="10" strokeLinecap="round" />
      <path d="M160 60 L176 48 L154 52" fill="#ff8a68" stroke={INK} strokeWidth="3" />
      <circle cx="78" cy="78" r="8" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="122" cy="78" r="8" fill="#fff" stroke={INK} strokeWidth="2" />
      {down ? null : (
        <>
          <circle cx="78" cy="80" r="3" fill="#2b211c" />
          <circle cx="122" cy="80" r="3" fill="#2b211c" />
        </>
      )}
      <path d="M82 132 Q100 146 118 132" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="150" cy="48" r="8" fill="#b9ecff" opacity="0.8" stroke={INK} strokeWidth="2" />
      <circle cx="168" cy="70" r="5" fill="#fff" opacity="0.8" stroke={INK} strokeWidth="1.5" />
    </g>
  )
}

function Starfish({ down }: { down: boolean }) {
  return (
    <g>
      <path
        d="M100 28 L118 78 L172 84 L130 116 L146 170 L100 140 L54 170 L70 116 L28 84 L82 78 Z"
        fill="#ffb703"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <Face x={100} y={96} down={down} s={0.78} />
    </g>
  )
}

function JellyFish({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M40 100 Q40 36 100 36 Q160 36 160 100 Z" fill="#ffb3d9" stroke={INK} strokeWidth="3" opacity="0.95" />
      <path d="M56 100 q8 28 0 46 M78 100 q10 36 0 54 M100 100 q6 30 0 50 M122 100 q-8 34 0 52 M144 100 q-6 24 0 42" fill="none" stroke="#ff8ec4" strokeWidth="4" strokeLinecap="round" />
      <Face x={100} y={78} down={down} s={0.75} />
    </g>
  )
}

function ShellKnight({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M120 150 C150 120 160 70 120 48 C90 70 88 120 120 150 Z" fill="#f2c9a0" stroke={INK} strokeWidth="3" />
      <path d="M118 130 C136 112 140 80 122 64" fill="none" stroke="#e0a56a" strokeWidth="3" />
      <circle cx="78" cy="110" r="28" fill="#ffe0b8" stroke={INK} strokeWidth="3" />
      <path d="M60 78 Q78 58 98 74" fill="#7dce4a" stroke={INK} strokeWidth="3" />
      <Face x={78} y={108} down={down} s={0.62} />
    </g>
  )
}

function Gumdrop({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M100 36 C150 36 162 110 150 140 H50 C38 110 50 36 100 36 Z" fill="#ff7eb6" stroke={INK} strokeWidth="3" opacity="0.95" />
      <ellipse cx="72" cy="36" rx="12" ry="28" fill="#ff9ec8" stroke={INK} strokeWidth="3" />
      <ellipse cx="128" cy="36" rx="12" ry="28" fill="#ff9ec8" stroke={INK} strokeWidth="3" />
      <ellipse cx="72" cy="40" rx="5" ry="16" fill="#ffd0e4" />
      <ellipse cx="128" cy="40" rx="5" ry="16" fill="#ffd0e4" />
      <Face x={100} y={100} down={down} s={0.8} />
    </g>
  )
}

function Lolly({ down }: { down: boolean }) {
  return (
    <g>
      <circle cx="100" cy="78" r="48" fill="#ff8fb8" stroke={INK} strokeWidth="3" />
      <path d="M100 30 A48 48 0 0 1 148 78" fill="none" stroke="#fff" strokeWidth="8" />
      <path d="M70 48 A30 30 0 0 0 100 96" fill="none" stroke="#ffd447" strokeWidth="8" />
      <rect x="92" y="122" width="16" height="48" rx="6" fill="#fff" stroke={INK} strokeWidth="3" />
      <Face x={100} y={80} down={down} s={0.72} />
    </g>
  )
}

function Cupcake({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M52 110 H148 L136 168 H64 Z" fill="#ffd0e6" stroke={INK} strokeWidth="3" />
      <path d="M60 124 H140 M64 140 H136 M68 156 H132" stroke="#ff8fb8" strokeWidth="3" />
      <path d="M48 110 Q70 70 100 100 Q130 60 156 110 Z" fill="#fff" stroke={INK} strokeWidth="3" />
      <circle cx="100" cy="78" r="12" fill="#ff4d6d" stroke={INK} strokeWidth="3" />
      <Face x={100} y={108} down={down} s={0.55} />
    </g>
  )
}

function CakeKing({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M40 150 H160 L148 176 H52 Z" fill="#ffb3d1" stroke={INK} strokeWidth="3" />
      <path d="M52 126 H148 L138 150 H62 Z" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M66 100 H134 L126 126 H74 Z" fill="#ffd447" stroke={INK} strokeWidth="3" />
      <path d="M78 70 L100 48 L122 70 H108 V100 H92 V70 Z" fill="#ffd447" stroke={INK} strokeWidth="3" />
      <circle cx="100" cy="58" r="5" fill="#ff5d73" />
      <path d="M36 120 Q20 150 48 160" fill="#7c5cff" stroke={INK} strokeWidth="3" />
      <Face x={100} y={112} down={down} s={0.6} />
    </g>
  )
}

function StarBit({ down }: { down: boolean }) {
  return (
    <g>
      <path
        d="M100 24 L122 78 L180 84 L134 120 L150 176 L100 146 L50 176 L66 120 L20 84 L78 78 Z"
        fill="#ffe14a"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <Face x={100} y={100} down={down} s={0.8} />
    </g>
  )
}

function MoonBun({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M78 30 A70 70 0 1 0 78 170 A52 52 0 1 1 78 30 Z" fill="#ffe27a" stroke={INK} strokeWidth="3" />
      <ellipse cx="70" cy="36" rx="12" ry="26" fill="#fff6d0" stroke={INK} strokeWidth="3" />
      <ellipse cx="108" cy="30" rx="12" ry="26" fill="#fff6d0" stroke={INK} strokeWidth="3" />
      <ellipse cx="70" cy="40" rx="5" ry="14" fill="#ffd0e0" />
      <ellipse cx="108" cy="34" rx="5" ry="14" fill="#ffd0e0" />
      <Face x={96} y={100} down={down} s={0.75} />
    </g>
  )
}

function Comet({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M20 150 Q60 80 120 70" fill="none" stroke="#ffe14a" strokeWidth="16" strokeLinecap="round" opacity="0.7" />
      <path d="M30 130 Q70 90 130 86" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="132" cy="78" r="36" fill="#f6c9a0" stroke={INK} strokeWidth="3" />
      <path d="M112 58 L104 36 L128 54" fill="#f6c9a0" stroke={INK} strokeWidth="3" />
      <path d="M150 56 L164 34 L156 58" fill="#f6c9a0" stroke={INK} strokeWidth="3" />
      <Face x={132} y={78} down={down} s={0.7} />
    </g>
  )
}

function GalaDragon({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="108" cy="112" rx="52" ry="40" fill="#7c5cff" stroke={INK} strokeWidth="3" />
      <circle cx="64" cy="96" r="32" fill="#9178ff" stroke={INK} strokeWidth="3" />
      <path d="M46 74 L36 48 L58 70" fill="#c9b6ff" stroke={INK} strokeWidth="3" />
      <path d="M70 70 L78 44 L86 72" fill="#c9b6ff" stroke={INK} strokeWidth="3" />
      <path d="M130 80 Q170 50 156 100 Q176 120 140 124" fill="#5b45d6" stroke={INK} strokeWidth="3" />
      <ellipse cx="112" cy="124" rx="22" ry="16" fill="#e4d4ff" />
      <circle cx="104" cy="118" r="3" fill="#ffd447" />
      <circle cx="118" cy="128" r="3" fill="#ffd447" />
      <circle cx="108" cy="136" r="2.4" fill="#fff" />
      <Face x={64} y={96} down={down} s={0.68} />
      <path d="M90 150 L80 172 M120 156 L126 176 M146 146 L162 164" stroke="#6846f0" strokeWidth="6" strokeLinecap="round" />
    </g>
  )
}

const DRAW: Record<MonsterKind, (down: boolean) => ReactNode> = {
  puff: (down) => <Puff down={down} />,
  cater: (down) => <Cater down={down} />,
  mudfrog: (down) => <MudFrog down={down} />,
  treant: (down) => <Treant down={down} />,
  crab: (down) => <Crab down={down} />,
  starfish: (down) => <Starfish down={down} />,
  jelly: (down) => <JellyFish down={down} />,
  shellknight: (down) => <ShellKnight down={down} />,
  gumdrop: (down) => <Gumdrop down={down} />,
  lolly: (down) => <Lolly down={down} />,
  cupcake: (down) => <Cupcake down={down} />,
  cakeking: (down) => <CakeKing down={down} />,
  starbit: (down) => <StarBit down={down} />,
  moonbun: (down) => <MoonBun down={down} />,
  comet: (down) => <Comet down={down} />,
  galadragon: (down) => <GalaDragon down={down} />,
}

export function Monster({
  kind,
  mood = 'idle',
}: {
  kind: MonsterKind
  mood?: 'idle' | 'hit' | 'attack' | 'down'
}) {
  const motion = mood === 'hit' ? 'hit-slam' : mood === 'attack' ? 'lunge' : mood === 'down' ? 'monster-down' : 'bob'
  return (
    <div className={`relative h-full w-full ${motion}`}>
      <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden="true">
        <ellipse cx="100" cy="186" rx="48" ry="8" fill="#4a342833" />
        {DRAW[kind](mood === 'down')}
      </svg>
      {mood === 'hit' && (
        <svg viewBox="0 0 40 40" className="dizzy absolute -top-3 right-0 h-14 w-14" aria-hidden="true">
          <path d="M20 4 l3 8 h8 l-6 5 2 8-7-5-7 5 2-8-6-5 h8 z" fill="#ffd447" stroke="#4a3428" strokeWidth="1.4" />
        </svg>
      )}
    </div>
  )
}
