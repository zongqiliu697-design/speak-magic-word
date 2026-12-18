import type { ReactNode } from 'react'
import type { MonsterKind } from '../data/stages'
import { MORE_ART } from './more'

const INK = '#5c4638'

function Paints({ id, light, deep }: { id: string; light: string; deep: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fff" />
        <stop offset="22%" stopColor={light} />
        <stop offset="100%" stopColor={deep} />
      </linearGradient>
      <radialGradient id={`${id}-skin`} cx="32%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#fff8f2" />
        <stop offset="46%" stopColor="#ffd4b8" />
        <stop offset="100%" stopColor="#efaa86" />
      </radialGradient>
      <linearGradient id={`${id}-fan`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#f4e2b8" />
        <stop offset="45%" stopColor="#fffdf8" />
        <stop offset="100%" stopColor="#ffffff" />
      </linearGradient>
    </defs>
  )
}

function Face({ x, y, down = false, s = 1 }: { x: number; y: number; down?: boolean; s?: number }) {
  const g = 16 * s
  if (down) {
    return (
      <g>
        <path d={`M${x - g - 2 * s} ${y} q ${9 * s} ${10 * s} ${18 * s} 0`} fill="none" stroke={INK} strokeWidth={3 * s} strokeLinecap="round" />
        <path d={`M${x + g - 16 * s} ${y} q ${9 * s} ${10 * s} ${18 * s} 0`} fill="none" stroke={INK} strokeWidth={3 * s} strokeLinecap="round" />
        <path d={`M${x - 8 * s} ${y + 18 * s} q ${8 * s} ${6 * s} ${16 * s} 0`} fill="none" stroke={INK} strokeWidth={2.4 * s} strokeLinecap="round" />
        <ellipse cx={x - g - 6 * s} cy={y + 10 * s} rx={6 * s} ry={3 * s} fill="#ff9eb5" opacity="0.85" />
        <ellipse cx={x + g + 6 * s} cy={y + 10 * s} rx={6 * s} ry={3 * s} fill="#ff9eb5" opacity="0.85" />
      </g>
    )
  }
  return (
    <g>
      <path d={`M${x - g - 6 * s} ${y - 16 * s} q ${8 * s} -8 ${16 * s} 1`} fill="none" stroke={INK} strokeWidth={2.6 * s} strokeLinecap="round" />
      <path d={`M${x + g + 6 * s} ${y - 16 * s} q ${-8 * s} -8 ${-16 * s} 1`} fill="none" stroke={INK} strokeWidth={2.6 * s} strokeLinecap="round" />
      <ellipse cx={x - g} cy={y} rx={13 * s} ry={13.2 * s} fill="#fff" stroke={INK} strokeWidth={2.8 * s} />
      <ellipse cx={x + g} cy={y} rx={13 * s} ry={13.2 * s} fill="#fff" stroke={INK} strokeWidth={2.8 * s} />
      <circle cx={x - g + 0.4 * s} cy={y + 1.4 * s} r={5.5 * s} fill="#f3b56a" />
      <circle cx={x + g + 0.4 * s} cy={y + 1.4 * s} r={5.5 * s} fill="#f3b56a" />
      <circle cx={x - g + 0.8 * s} cy={y + 2 * s} r={2.9 * s} fill="#3a2a24" />
      <circle cx={x + g + 0.8 * s} cy={y + 2 * s} r={2.9 * s} fill="#3a2a24" />
      <circle cx={x - g - 2.2 * s} cy={y - 3.2 * s} r={3.8 * s} fill="#fff" />
      <circle cx={x + g - 2.2 * s} cy={y - 3.2 * s} r={3.8 * s} fill="#fff" />
      <circle cx={x - g + 2.6 * s} cy={y + 3.4 * s} r={1.5 * s} fill="#fff" />
      <circle cx={x + g + 2.6 * s} cy={y + 3.4 * s} r={1.5 * s} fill="#fff" />
      <ellipse cx={x - g - 11 * s} cy={y + 11 * s} rx={8 * s} ry={4.2 * s} fill="#ff9bb8" opacity="0.9" />
      <ellipse cx={x + g + 11 * s} cy={y + 11 * s} rx={8 * s} ry={4.2 * s} fill="#ff9bb8" opacity="0.9" />
      <path d={`M${x - 9 * s} ${y + 15 * s} Q ${x} ${y + 28 * s} ${x + 10 * s} ${y + 15 * s}`} fill="#ff8b96" stroke={INK} strokeWidth={2.2 * s} strokeLinejoin="round" />
      <path d={`M${x - 3.2 * s} ${y + 18 * s} Q ${x} ${y + 23 * s} ${x + 3.6 * s} ${y + 18 * s}`} fill="#fff" opacity="0.6" />
    </g>
  )
}

function Arm({ d, color }: { d: string; color: string }) {
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" />
    </g>
  )
}

function FeatherFan({ fill }: { fill: string }) {
  const angles = [-42, -21, 0, 21, 42]
  return (
    <g>
      {angles.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0 C 14 -10 18 -40 2 -66 C -2 -68 -6 -64 -4 -58 C -16 -34 -12 -8 0 0 Z" fill={fill} stroke={INK} strokeWidth="1.5" />
          <path d="M-1 -4 C 6 -14 8 -40 0 -58 C -4 -36 -6 -16 -1 -4 Z" fill="#fff" opacity="0.38" />
          <path d="M0 -2 Q 1 -34 0 -56" fill="none" stroke="#e4c98a" strokeWidth="1.2" />
        </g>
      ))}
      <path d="M-2.2 2 H2.2 V24" stroke="#a86b32" strokeWidth="5" strokeLinecap="round" />
      <rect x="-5" y="20" width="10" height="5" rx="2" fill="#e2c36a" stroke={INK} strokeWidth="1.3" />
      <path d="M0 26 Q 6 36 2 44" fill="none" stroke="#e23b4a" strokeWidth="2" strokeLinecap="round" />
      <circle cy="46" r="3.2" fill="#e23b4a" stroke={INK} strokeWidth="1.2" />
    </g>
  )
}

export function Wizard({ mood = 'idle' }: { mood?: 'idle' | 'cast' | 'hurt' | 'win' }) {
  const cast = mood === 'cast' || mood === 'win'
  const hurt = mood === 'hurt'
  return (
    <svg viewBox="0 0 200 250" className="h-full w-full overflow-visible" aria-label="诸葛亮" role="img">
      <Paints id="zhuge" light="#fffdf8" deep="#d7efe6" />
      <ellipse cx="100" cy="238" rx="54" ry="7" fill="#5c463826" />
      <path d="M58 146 C 32 186 46 234 74 242 H 126 C 154 234 168 186 142 146 C 126 166 112 176 100 176 C 88 176 74 166 58 146 Z" fill="url(#zhuge)" stroke={INK} strokeWidth="3" />
      <path d="M86 160 L 80 234 H 120 L 114 160 Z" fill="#c9efe4" />
      <path d="M90 176 Q 100 168 110 176 Q 104 184 100 196 Q 96 184 90 176 Z" fill="#fff" stroke="#1f8a78" strokeWidth="1.8" />
      <path d="M72 198 q 8 -10 14 0 q 6 -8 12 0" fill="none" stroke="#7dcec0" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M112 208 q 7 -8 12 0 q 6 -8 11 0" fill="none" stroke="#7dcec0" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M76 214 q 6 -6 10 0 q 5 -6 9 0" fill="none" stroke="#e2c36a" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M78 168 Q 100 158 122 168 Q 112 178 100 176 Q 88 178 78 168 Z" fill="#e25b55" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="171" r="3.2" fill="#e2c36a" stroke={INK} strokeWidth="1.3" />
      <ellipse cx="74" cy="232" rx="16" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="126" cy="232" rx="16" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <path d="M70 232 H 86 M 118 232 H 134" stroke="#fff6e6" strokeWidth="2" strokeLinecap="round" />
      <Arm d="M66 156 Q 30 176 40 206" color="url(#zhuge)" />
      <circle cx="40" cy="208" r="8.5" fill="url(#zhuge-skin)" stroke={INK} strokeWidth="2" />
      <Arm d={cast ? 'M134 148 Q 172 108 164 74' : 'M134 154 Q 170 172 162 200'} color="url(#zhuge)" />
      <circle cx={cast ? 164 : 162} cy={cast ? 72 : 202} r="8.5" fill="url(#zhuge-skin)" stroke={INK} strokeWidth="2" />
      <g transform={cast ? 'translate(166 68) rotate(-68)' : 'translate(160 194) rotate(-16)'}>
        <g className={cast ? 'fan-cast' : 'fan-idle'}>
          <FeatherFan fill="url(#zhuge-fan)" />
        </g>
      </g>
      {cast ? (
        <g className="wind-puff" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round">
          <path d="M176 46 Q 198 34 190 16" />
          <path d="M182 66 Q 208 58 202 38" />
        </g>
      ) : null}
      <ellipse cx="78" cy="188" rx="16" ry="22" fill="#fff" opacity="0.28" />
      <circle cx="100" cy="98" r="48" fill="url(#zhuge-skin)" stroke={INK} strokeWidth="3" />
      <ellipse cx="78" cy="84" rx="14" ry="10" fill="#fff" opacity="0.45" />
      <path d="M58 96 Q 54 58 100 52 Q 146 58 142 96 Q 128 76 100 70 Q 72 76 58 96 Z" fill="#3a2a24" />
      <path d="M52 94 C 66 40 134 40 148 94 C 132 66 116 56 100 56 C 84 56 68 66 52 94 Z" fill="#f7f3ea" stroke={INK} strokeWidth="3" />
      <path d="M68 86 Q 100 64 132 86" fill="none" stroke="#1f8a78" strokeWidth="7" strokeLinecap="round" />
      <circle cx="100" cy="54" r="6" fill="#2f9d86" stroke={INK} strokeWidth="1.8" />
      <circle cx="98" cy="52" r="1.8" fill="#fff" />
      <path d="M74 94 Q 86 84 96 96" fill="#3a2a24" />
      <path d="M104 96 Q 114 84 126 94" fill="#3a2a24" />
      {hurt ? (
        <g fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round">
          <path d="M78 110 q 8 7 15 0" />
          <path d="M108 110 q 8 7 15 0" />
          <path d="M90 128 q 10 3 20 0" />
        </g>
      ) : mood === 'win' ? (
        <g>
          <path d="M70 104 q 10 -10 18 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M112 104 q 10 -10 18 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M82 124 Q 100 144 118 124" fill="#ff8b86" stroke={INK} strokeWidth="2.2" />
        </g>
      ) : (
        <Face x={100} y={112} s={0.92} />
      )}
      <ellipse cx="100" cy="140" rx="10" ry="7" fill="#4a3428" />
      <ellipse cx="100" cy="138" rx="4" ry="2.4" fill="#6b5344" />
    </svg>
  )
}

export function Owl({ mood = 'idle' }: { mood?: 'idle' | 'cheer' | 'think' | 'oops' }) {
  const tilt = mood === 'oops' ? 8 : mood === 'cheer' ? -6 : 0
  const wink = mood === 'think'
  return (
    <svg viewBox="0 0 180 170" className="h-full w-full overflow-visible" aria-label="小鹤" role="img">
      <Paints id="crane" light="#ffffff" deep="#f4f1ea" />
      <ellipse cx="86" cy="158" rx="40" ry="7" fill="#5c463822" />
      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '86px 118px' }}>
        <path d="M70 112 C 28 128 22 100 52 96 C 36 112 50 124 72 114 Z" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
        <path d="M108 108 C 150 96 156 126 128 132 C 140 116 126 106 108 108 Z" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="86" cy="116" rx="42" ry="32" fill="url(#crane)" stroke={INK} strokeWidth="3" />
        <ellipse cx="80" cy="120" rx="22" ry="16" fill="#fff" opacity="0.72" />
        <path d="M96 100 C 104 78 112 62 118 52 L 136 62 C 126 78 116 98 108 112 Z" fill="#fffdf8" stroke={INK} strokeWidth="2.6" />
        <circle cx="122" cy="48" r="28" fill="#fffdf8" stroke={INK} strokeWidth="3" />
        <ellipse cx="114" cy="28" rx="10" ry="7" fill="#e23b4a" stroke={INK} strokeWidth="1.8" />
        <path d="M108 30 C 112 16 124 14 122 28" fill="#c42838" />
        <ellipse cx="132" cy="50" rx="12" ry="13" fill="#fff" stroke={INK} strokeWidth="2.6" />
        {wink ? (
          <path d="M122 50 q 10 8 20 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        ) : (
          <>
            <ellipse cx="134" cy="52" rx="6.6" ry="7.2" fill="#e8a15a" />
            <ellipse cx="135" cy="53" rx="3.5" ry="4" fill="#241810" />
            <circle cx="131" cy="48" r="2.8" fill="#fff" />
            <circle cx="136" cy="55" r="1.3" fill="#fff" />
          </>
        )}
        <path d="M142 46 L 172 40 L 146 62 Z" fill="#f08a24" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="112" cy="62" rx="7" ry="3.6" fill="#ff8fab" opacity="0.9" />
        <path d="M116 68 Q 124 76 132 68" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M70 140 L 58 156" stroke="#f08a24" strokeWidth="4" strokeLinecap="round" />
        <path d="M104 142 L 118 158" stroke="#f08a24" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 156 H 70 M 106 158 H 132" stroke="#f08a24" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function BookBoy({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="boy" light="#8ec8f5" deep="#3d92d8" />
      <ellipse cx="100" cy="198" rx="46" ry="7" fill="#5c463826" />
      <ellipse cx="76" cy="188" rx="15" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="124" cy="188" rx="15" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <path d="M74 148 H 126 L 120 186 H 104 L 100 166 L 96 186 H 80 Z" fill="#fff8ee" stroke={INK} strokeWidth="2.4" />
      <path d="M62 116 C 46 150 58 168 76 168 H 124 C 142 168 154 150 138 116 C 124 132 112 138 100 138 C 88 138 76 132 62 116 Z" fill="url(#boy)" stroke={INK} strokeWidth="2.5" />
      <path d="M100 122 L 86 160 H 100 L 114 160 Z" fill="#fff" stroke={INK} strokeWidth="2" />
      <Arm d="M66 124 Q 36 146 42 168" color="url(#boy)" />
      <circle cx="42" cy="170" r="8" fill="url(#boy-skin)" stroke={INK} strokeWidth="2" />
      <Arm d="M134 124 Q 162 140 156 160" color="url(#boy)" />
      <g transform="translate(146 146) rotate(-14)">
        <rect width="32" height="24" rx="3" fill="#d4534c" stroke={INK} strokeWidth="2" />
        <path d="M16 2 V 22" stroke="#fff6e6" strokeWidth="2" />
        <rect x="3" y="4" width="11" height="16" fill="#fffdf8" />
        <rect x="18" y="4" width="11" height="16" fill="#fffdf8" />
        <path d="M28 2 Q 36 8 30 16" fill="none" stroke="#e2c36a" strokeWidth="2" />
      </g>
      <circle cx="156" cy="162" r="8" fill="url(#boy-skin)" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="76" r="34" fill="url(#boy-skin)" stroke={INK} strokeWidth="2.5" />
      <path d="M68 74 Q 72 40 100 36 Q 128 40 132 74 Q 120 56 100 52 Q 80 56 68 74 Z" fill="#3a2a24" stroke={INK} strokeWidth="2.2" />
      <circle cx="100" cy="32" r="8" fill="#3a2a24" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="28" r="3" fill="#e2c36a" />
      <Face x={100} y={82} down={down} />
    </g>
  )
}

function Peach({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="peach" light="#ffb3c4" deep="#ff7f9c" />
      <ellipse cx="100" cy="188" rx="40" ry="7" fill="#5c463826" />
      <Arm d="M62 146 Q 34 158 40 140" color="url(#peach)" />
      <Arm d="M138 146 Q 166 158 160 140" color="url(#peach)" />
      <path d="M100 176 C 48 176 30 116 54 78 C 70 52 86 72 100 96 C 114 72 130 52 146 78 C 170 116 152 176 100 176 Z" fill="url(#peach)" stroke={INK} strokeWidth="2.6" />
      <path d="M100 96 C 96 74 100 58 100 58 C 100 58 104 74 100 96" fill="#fff" opacity="0.55" />
      <ellipse cx="78" cy="104" rx="18" ry="12" fill="#fff" opacity="0.35" />
      <path d="M100 70 V 46" stroke="#2f9d56" strokeWidth="4" strokeLinecap="round" />
      <path d="M98 56 C 112 24 142 30 136 46 C 120 40 108 50 100 62 Z" fill="#43c56e" stroke={INK} strokeWidth="2.2" />
      <path d="M112 40 Q 124 36 128 44" fill="none" stroke="#1f8a4a" strokeWidth="1.4" />
      <Face x={100} y={126} down={down} />
    </g>
  )
}

function Koi({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="koi" light="#ffb15a" deep="#ff7a2f" />
      <ellipse cx="100" cy="186" rx="46" ry="7" fill="#8fd4ff66" />
      <path d="M76 138 C 42 112 34 148 70 156 C 52 142 56 128 76 138 Z" fill="#ff9a45" stroke={INK} strokeWidth="2.2" />
      <path d="M78 152 C 46 158 40 182 74 170 C 56 164 62 154 78 152 Z" fill="#ffb067" stroke={INK} strokeWidth="2.2" />
      <path d="M70 156 C 78 92 120 48 168 78 C 186 104 172 146 140 162 C 108 180 78 176 70 156 Z" fill="url(#koi)" stroke={INK} strokeWidth="2.6" />
      <path d="M96 150 C 108 108 140 78 162 96 C 148 128 124 156 96 150 Z" fill="#ffe7c8" />
      <path d="M118 70 C 132 42 156 58 150 84 Z" fill="#ff9a45" stroke={INK} strokeWidth="2" />
      <path d="M108 118 C 96 108 98 128 112 124 Z" fill="#ffb067" stroke={INK} strokeWidth="2" />
      <ellipse cx="120" cy="124" rx="9" ry="6" fill="#fff" opacity="0.85" />
      <ellipse cx="136" cy="142" rx="7" ry="5" fill="#fff" opacity="0.75" />
      <circle cx="156" cy="96" r="15" fill="#fff" stroke={INK} strokeWidth="2.6" />
      {down ? (
        <path d="M146 96 q 8 8 16 0" fill="none" stroke={INK} strokeWidth="2.6" />
      ) : (
        <>
          <circle cx="158" cy="98" r="7.2" fill="#e8a15a" />
          <circle cx="159" cy="99" r="3.8" fill="#241810" />
          <circle cx="155" cy="95" r="2.6" fill="#fff" />
          <circle cx="160" cy="100" r="1.2" fill="#fff" />
        </>
      )}
      <path d="M168 108 Q 182 114 172 124" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="140" cy="114" rx="5" ry="3" fill="#ffb4c8" opacity="0.75" />
    </g>
  )
}

function PineElder({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="pine" light="#c48955" deep="#7a4a28" />
      <ellipse cx="100" cy="198" rx="46" ry="7" fill="#5c463826" />
      <ellipse cx="78" cy="186" rx="16" ry="8" fill="#5c3a22" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="186" rx="16" ry="8" fill="#5c3a22" stroke={INK} strokeWidth="2" />
      <path d="M70 182 C 54 140 66 108 84 102 H 118 C 136 108 148 140 132 182 Z" fill="url(#pine)" stroke={INK} strokeWidth="2.5" />
      <path d="M90 118 V 156 M 108 116 V 156" stroke="#6b4428" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <Arm d="M78 122 Q 48 112 52 92" color="url(#pine)" />
      <path d="M52 90 V 150" stroke="#6b4428" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="154" r="6" fill="#d7b15a" stroke={INK} strokeWidth="1.6" />
      <circle cx="100" cy="84" r="28" fill="url(#pine-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M62 78 C 70 36 96 24 100 52 C 104 24 130 36 138 78 C 120 62 108 70 100 58 C 92 70 80 62 62 78 Z" fill="#2f9d56" stroke={INK} strokeWidth="2.2" />
      <path d="M86 62 C 92 34 108 34 114 62 Z" fill="#43c56e" stroke={INK} strokeWidth="1.8" />
      <path d="M80 108 Q 100 124 120 108 Q 108 118 100 132 Q 92 118 80 108 Z" fill="#fffdf8" stroke={INK} strokeWidth="2" />
      <Face x={100} y={84} down={down} s={0.82} />
    </g>
  )
}

function StrawBoat({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="boat" light="#f0c48a" deep="#c4843e" />
      <path d="M24 162 Q 100 196 176 162" fill="none" stroke="#7ec8f0" strokeWidth="8" strokeLinecap="round" />
      <path d="M36 148 L 56 92 H 144 L 164 148 Z" fill="url(#boat)" stroke={INK} strokeWidth="2.6" />
      <path d="M58 92 H 142 L 134 114 H 66 Z" fill="#f6e2bc" />
      <path d="M78 114 V 144 M 100 108 V 146 M 122 114 V 144" stroke="#b87a3e" strokeWidth="2.4" />
      <rect x="96" y="62" width="6" height="42" rx="2" fill="#8d5a32" />
      <path d="M102 66 L 146 98 H 102 Z" fill="#fffdf8" stroke={INK} strokeWidth="2.3" />
      <path d="M110 78 H 132" stroke="#e25b55" strokeWidth="3" strokeLinecap="round" />
      <circle cx="84" cy="124" r="15" fill="url(#boat-skin)" stroke={INK} strokeWidth="2.2" />
      <Face x={84} y={124} down={down} s={0.52} />
    </g>
  )
}

function Kite({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="kite" light="#ffb0bc" deep="#f26d86" />
      <path className="ribbon" d="M100 164 Q 82 184 64 194" fill="none" stroke="#f0c14a" strokeWidth="5" strokeLinecap="round" />
      <path className="ribbon" d="M100 164 Q 120 186 140 196" fill="none" stroke="#8fd4ff" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 26 L 158 98 L 100 166 L 42 98 Z" fill="url(#kite)" stroke={INK} strokeWidth="2.6" />
      <path d="M100 26 V 166 M 42 98 H 158" stroke="#fff6ea" strokeWidth="2.4" />
      <path d="M100 52 L 132 98 L 100 142 L 68 98 Z" fill="#ffe4ea" />
      <Face x={100} y={96} down={down} s={0.82} />
    </g>
  )
}

function RiverWind({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="wind" light="#ffffff" deep="#c9ecfb" />
      <path d="M30 118 Q 14 82 44 70" fill="none" stroke="#9fd4ee" strokeWidth="5" strokeLinecap="round" />
      <path d="M170 114 Q 190 78 162 64" fill="none" stroke="#9fd4ee" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="76" cy="132" rx="40" ry="28" fill="#e7f7ff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="126" cy="124" rx="44" ry="32" fill="url(#wind)" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="100" cy="102" rx="34" ry="28" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <path d="M68 146 Q 86 176 110 154 Q 128 182 148 146" fill="#d7f1ff" stroke={INK} strokeWidth="2.3" />
      <Face x={100} y={102} down={down} s={0.88} />
    </g>
  )
}

function Officer({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="guard" light="#e7eef2" deep="#b7c8d4" />
      <ellipse cx="100" cy="198" rx="46" ry="7" fill="#5c463826" />
      <ellipse cx="76" cy="188" rx="15" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="124" cy="188" rx="15" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <path d="M66 166 C 50 128 66 104 82 98 H 122 C 138 104 152 128 136 166 Z" fill="url(#guard)" stroke={INK} strokeWidth="2.5" />
      <path d="M84 110 H 120 L 114 150 H 90 Z" fill="#f7fbfd" stroke={INK} strokeWidth="2" />
      <path d="M94 116 H 112 L 108 146 H 98 Z" fill="#e25b55" />
      <Arm d="M72 118 Q 40 104 36 88" color="url(#guard)" />
      <circle cx="32" cy="82" r="16" fill="#f4efe4" stroke={INK} strokeWidth="2.4" />
      <circle cx="32" cy="82" r="7" fill="#e25b55" />
      <circle cx="30" cy="80" r="2" fill="#fff" opacity="0.7" />
      <Arm d="M128 118 Q 158 132 154 154" color="url(#guard)" />
      <g transform="translate(156 146) rotate(18)">
        <path d="M0 0 C 12 -16 14 -36 0 -42 C -14 -36 -12 -16 0 0 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
      </g>
      <circle cx="100" cy="74" r="28" fill="url(#guard-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M70 70 Q 100 40 130 70 Q 118 56 100 52 Q 82 56 70 70 Z" fill="#d4534c" stroke={INK} strokeWidth="2.3" />
      <path d="M100 48 C 108 20 118 18 112 36 Z" fill="#e23b4a" stroke={INK} strokeWidth="1.8" />
      <Face x={100} y={78} down={down} s={0.82} />
    </g>
  )
}

function RedLantern({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="lantern" light="#ff6d6a" deep="#d63a42" />
      <path d="M100 24 V 42" stroke="#c9854a" strokeWidth="3" />
      <rect x="76" y="18" width="48" height="12" rx="4" fill="#e2c36a" stroke={INK} strokeWidth="2.2" />
      <path d="M58 52 H 142 C 152 96 152 132 142 158 H 58 C 48 132 48 96 58 52 Z" fill="url(#lantern)" stroke={INK} strokeWidth="2.6" />
      <path d="M78 56 V 154 M 100 50 V 160 M 122 56 V 154" stroke="#ffd0c8" strokeWidth="2.4" opacity="0.8" />
      <rect x="74" y="84" width="52" height="42" rx="10" fill="#fff3cc" stroke={INK} strokeWidth="2" />
      <rect x="74" y="158" width="52" height="12" rx="4" fill="#e2c36a" stroke={INK} strokeWidth="2.2" />
      <path className="ribbon" d="M100 170 Q 92 188 100 200" fill="none" stroke="#e23b4a" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="100" cy="202" r="4" fill="#e2c36a" stroke={INK} strokeWidth="1.4" />
      <Face x={100} y={104} down={down} s={0.78} />
    </g>
  )
}

function SilkDancer({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="silk" light="#ffc2d8" deep="#f08ab4" />
      <path className="ribbon" d="M48 116 Q 16 78 30 46 Q 42 76 60 96" fill="none" stroke="#ff5d8f" strokeWidth="7" strokeLinecap="round" />
      <path className="ribbon" d="M152 116 Q 186 72 170 40 Q 162 74 140 98" fill="none" stroke="#8b78e8" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="100" cy="198" rx="36" ry="6" fill="#5c463826" />
      <ellipse cx="82" cy="188" rx="12" ry="6" fill="#f4a3c2" stroke={INK} strokeWidth="2" />
      <ellipse cx="118" cy="188" rx="12" ry="6" fill="#f4a3c2" stroke={INK} strokeWidth="2" />
      <path d="M74 146 C 64 176 80 190 90 188 H 110 C 120 190 136 176 126 146 C 116 160 108 164 100 164 C 92 164 84 160 74 146 Z" fill="url(#silk)" stroke={INK} strokeWidth="2.4" />
      <path d="M88 112 H 112 L 108 148 H 92 Z" fill="#fff5f8" stroke={INK} strokeWidth="2" />
      <Arm d="M76 120 Q 52 136 56 154" color="url(#silk)" />
      <Arm d="M124 120 Q 148 136 144 154" color="url(#silk)" />
      <circle cx="100" cy="82" r="30" fill="url(#silk-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M72 80 Q 76 48 100 44 Q 124 48 128 80 Q 116 64 100 60 Q 84 64 72 80 Z" fill="#3a2a24" stroke={INK} strokeWidth="2.2" />
      <circle cx="122" cy="56" r="6.5" fill="#ff8fab" stroke={INK} strokeWidth="1.8" />
      <Face x={100} y={86} down={down} s={0.86} />
    </g>
  )
}

function SkyLantern({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="sky" light="#ffe7a8" deep="#f0b84a" />
      <path d="M64 156 L 82 50 H 118 L 136 156 Z" fill="url(#sky)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="50" rx="24" ry="8" fill="#e2c36a" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="156" rx="38" ry="10" fill="#e2c36a" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="104" rx="20" ry="26" fill="#fff8dc" />
      <path d="M100 166 V 190" stroke="#c9854a" strokeWidth="2.2" />
      <path d="M100 40 Q 110 18 100 10 Q 90 18 100 40 Z" fill="#ff8a3d" stroke={INK} strokeWidth="1.6" />
      <Face x={100} y={104} down={down} s={0.9} />
    </g>
  )
}

function LampOfficial({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="official" light="#e36a62" deep="#b93a3a" />
      <ellipse cx="98" cy="198" rx="44" ry="7" fill="#5c463826" />
      <ellipse cx="76" cy="190" rx="14" ry="6" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="120" cy="190" rx="14" ry="6" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <path d="M64 168 C 50 128 66 104 82 98 H 116 C 132 104 146 128 132 168 Z" fill="url(#official)" stroke={INK} strokeWidth="2.5" />
      <path d="M90 110 H 112 L 106 156 H 96 Z" fill="#f0d48a" stroke={INK} strokeWidth="1.8" />
      <path d="M126 122 L 166 104" stroke="#8d5a32" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(154 66)">
        <rect width="30" height="36" rx="8" y="10" fill="#e23b4a" stroke={INK} strokeWidth="2" />
        <rect x="4" width="22" height="10" rx="3" fill="#e2c36a" stroke={INK} strokeWidth="1.8" />
        <rect x="8" y="20" width="14" height="16" rx="3" fill="#fff3cc" />
      </g>
      <circle cx="98" cy="76" r="28" fill="url(#official-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M42 72 H 154 L 146 56 H 50 Z" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <path d="M64 66 H 136" stroke="#e2c36a" strokeWidth="3" strokeLinecap="round" />
      <path d="M86 104 Q 98 118 110 104" fill="#fff" stroke={INK} strokeWidth="1.8" />
      <Face x={98} y={78} down={down} s={0.8} />
    </g>
  )
}

function StarChild({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="star" light="#6d56c9" deep="#3a2778" />
      <ellipse cx="100" cy="198" rx="42" ry="7" fill="#5c463826" />
      <ellipse cx="78" cy="190" rx="13" ry="6" fill="#24184a" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="190" rx="13" ry="6" fill="#24184a" stroke={INK} strokeWidth="2" />
      <path d="M60 166 C 46 124 62 96 80 90 H 120 C 138 96 154 124 140 166 Z" fill="url(#star)" stroke={INK} strokeWidth="2.5" />
      <path d="M80 100 L 100 78 L 120 100 L 112 148 H 88 Z" fill="#5b43b0" />
      <path d="M92 118 l3 7 h7 l-6 4 2 7-6-4-6 4 2-7-6-4 h7 z" fill="#ffd86a" />
      <path d="M116 136 l2 5 h5 l-4 3 2 5-5-3-5 3 2-5-4-3 h5 z" fill="#fff" />
      <path d="M132 116 L 160 92" stroke="#e2c36a" strokeWidth="4" strokeLinecap="round" />
      <path d="M160 92 l4 10 h10 l-8 6 3 10-9-6-9 6 3-10-8-6 h10 z" fill="#ffd86a" stroke={INK} strokeWidth="1.5" />
      <circle cx="100" cy="70" r="28" fill="url(#star-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M74 66 Q 100 40 126 66 Q 114 54 100 50 Q 86 54 74 66 Z" fill="#2a1860" stroke={INK} strokeWidth="2.2" />
      <path d="M100 44 l3 7 h7 l-6 4 2 7-6-4-6 4 2-7-6-4 h7 z" fill="#ffd86a" stroke={INK} strokeWidth="1.2" />
      <Face x={100} y={74} down={down} s={0.8} />
    </g>
  )
}

function JadeRabbit({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="rabbit" light="#ffffff" deep="#f4eee6" />
      <ellipse cx="100" cy="198" rx="40" ry="6" fill="#5c463826" />
      <ellipse cx="76" cy="36" rx="12" ry="28" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="124" cy="36" rx="12" ry="28" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="76" cy="38" rx="6" ry="16" fill="#ffd0e0" />
      <ellipse cx="124" cy="38" rx="6" ry="16" fill="#ffd0e0" />
      <ellipse cx="74" cy="188" rx="16" ry="8" fill="#fff" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="126" cy="188" rx="16" ry="8" fill="#fff" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="100" cy="128" rx="46" ry="52" fill="url(#rabbit)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="82" cy="108" rx="14" ry="10" fill="#fff" opacity="0.55" />
      <circle cx="148" cy="150" r="12" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <circle cx="62" cy="116" r="16" fill="#ffe27a" stroke={INK} strokeWidth="2.2" />
      <path d="M62 108 V 124 M 54 116 H 70" stroke="#e2c36a" strokeWidth="2" />
      <Face x={100} y={122} down={down} />
    </g>
  )
}

function Comet({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="comet" light="#ffe9a0" deep="#f0c14a" />
      <path d="M118 150 C 70 160 28 132 36 108 C 8 96 24 64 70 78 C 48 96 62 130 100 128 C 86 146 100 156 118 150 Z" fill="#ff8a3d" stroke={INK} strokeWidth="2.3" />
      <path d="M110 140 C 78 132 58 112 70 96 C 88 108 96 124 112 122 Z" fill="#ffd86a" />
      <circle cx="124" cy="108" r="44" fill="url(#comet)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="108" cy="92" rx="16" ry="10" fill="#fff" opacity="0.45" />
      <ellipse cx="100" cy="146" rx="12" ry="7" fill="#f0b84a" stroke={INK} strokeWidth="2" />
      <ellipse cx="148" cy="146" rx="12" ry="7" fill="#f0b84a" stroke={INK} strokeWidth="2" />
      <Face x={124} y={108} down={down} />
    </g>
  )
}

function Dragon({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="dragon" light="#8ee7b0" deep="#2f9d56" />
      <ellipse cx="112" cy="198" rx="44" ry="7" fill="#5c463826" />
      <path d="M86 156 C 48 150 36 118 62 108 C 46 128 58 152 88 160 Z" fill="#247a44" stroke={INK} strokeWidth="2.2" />
      <path d="M78 168 C 64 124 92 100 114 106 H 136 C 158 114 164 146 146 172 Z" fill="url(#dragon)" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="124" cy="140" rx="22" ry="26" fill="#eaffd8" />
      <circle cx="114" cy="128" r="3.2" fill="#d4f5c4" stroke="#2f9d56" strokeWidth="1.4" />
      <circle cx="124" cy="140" r="3.2" fill="#d4f5c4" stroke="#2f9d56" strokeWidth="1.4" />
      <circle cx="116" cy="152" r="3.2" fill="#d4f5c4" stroke="#2f9d56" strokeWidth="1.4" />
      <path d="M108 118 C 78 100 74 128 96 134 C 88 120 100 118 110 116 Z" fill="#b6f3cf" stroke={INK} strokeWidth="2.2" />
      <circle cx="136" cy="78" r="32" fill="#7ee2a0" stroke={INK} strokeWidth="2.5" />
      <path d="M118 58 L 126 28 L 138 56 Z" fill="#ffd86a" stroke={INK} strokeWidth="2" />
      <path d="M144 56 L 162 24 L 164 60 Z" fill="#ffd86a" stroke={INK} strokeWidth="2" />
      <path d="M160 86 Q 178 80 172 98" fill="none" stroke="#2c2420" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M156 100 Q 176 104 168 118" fill="none" stroke="#2c2420" strokeWidth="2.2" strokeLinecap="round" />
      <Face x={134} y={82} down={down} s={0.84} />
    </g>
  )
}

const ART: Record<MonsterKind, (down: boolean) => ReactNode> = {
  ...(MORE_ART as Record<MonsterKind, (down: boolean) => ReactNode>),
  puff: (down) => <BookBoy down={down} />,
  cater: (down) => <Peach down={down} />,
  mudfrog: (down) => <Koi down={down} />,
  treant: (down) => <PineElder down={down} />,
  crab: (down) => <StrawBoat down={down} />,
  starfish: (down) => <Kite down={down} />,
  jelly: (down) => <RiverWind down={down} />,
  shellknight: (down) => <Officer down={down} />,
  gumdrop: (down) => <RedLantern down={down} />,
  lolly: (down) => <SilkDancer down={down} />,
  cupcake: (down) => <SkyLantern down={down} />,
  cakeking: (down) => <LampOfficial down={down} />,
  starbit: (down) => <StarChild down={down} />,
  moonbun: (down) => <JadeRabbit down={down} />,
  comet: (down) => <Comet down={down} />,
  galadragon: (down) => <Dragon down={down} />,
}

export function Monster({ kind, mood = 'idle' }: { kind: MonsterKind; mood?: 'idle' | 'hit' | 'attack' | 'down' }) {
  const motion = mood === 'hit' ? 'hit-slam' : mood === 'down' ? 'monster-down' : mood === 'attack' ? '' : 'bob'
  const down = mood === 'down' || mood === 'hit'
  return (
    <div className={`relative h-full w-full ${motion}`}>
      <svg viewBox="0 0 200 210" className="h-full w-full overflow-visible" aria-hidden="true">
        {ART[kind](down)}
      </svg>
      {mood === 'attack' ? (
        <svg viewBox="0 0 80 80" className="speed-lines absolute top-6 -left-2 h-16 w-16" aria-hidden="true">
          <path d="M6 22 H70 M2 40 H58 M12 58 H74" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <path d="M6 22 H70 M2 40 H58 M12 58 H74" fill="none" stroke="#ffd447" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ) : null}
      {mood === 'hit' ? (
        <svg viewBox="0 0 40 40" className="dizzy absolute -top-2 right-0 h-12 w-12" aria-hidden="true">
          <path d="M20 4 l3 8 h8 l-6 5 2 8-7-5-7 5 2-8-6-5 h8 z" fill="#ffd447" stroke={INK} strokeWidth="1.4" />
        </svg>
      ) : null}
    </div>
  )
}
