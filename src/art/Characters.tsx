import type { ReactNode } from 'react'
import type { MonsterKind } from '../data/stages'

const INK = '#4a3428'
const SKIN = '#ffd2b4'

function Face({ x, y, down = false, s = 1 }: { x: number; y: number; down?: boolean; s?: number }) {
  const g = 13 * s
  if (down) {
    return (
      <g fill="none" stroke={INK} strokeWidth={3 * s} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${x - g - 2} ${y} l ${7 * s} ${6 * s} l ${7 * s} ${-6 * s}`} />
        <path d={`M${x + 2} ${y} l ${7 * s} ${6 * s} l ${7 * s} ${-6 * s}`} />
        <path d={`M${x - 8 * s} ${y + 16 * s} q ${9 * s} ${5 * s} ${18 * s} 0`} />
      </g>
    )
  }
  return (
    <g>
      <path d={`M${x - g - 6} ${y - 12 * s} q ${8 * s} -7 ${15 * s} 1`} fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d={`M${x + g + 6} ${y - 12 * s} q ${-8 * s} -7 ${-15 * s} 1`} fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx={x - g} cy={y} rx={8 * s} ry={9.5 * s} fill="#fff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx={x + g} cy={y} rx={8 * s} ry={9.5 * s} fill="#fff" stroke={INK} strokeWidth="2.4" />
      <circle cx={x - g + 1.6 * s} cy={y + 1.6 * s} r={3.4 * s} fill="#2b211c" />
      <circle cx={x + g + 1.6 * s} cy={y + 1.6 * s} r={3.4 * s} fill="#2b211c" />
      <circle cx={x - g - 0.6 * s} cy={y - 1.4 * s} r={1.6 * s} fill="#fff" />
      <circle cx={x + g - 0.6 * s} cy={y - 1.4 * s} r={1.6 * s} fill="#fff" />
      <ellipse cx={x - g - 11 * s} cy={y + 10 * s} rx={6.5 * s} ry={3.4 * s} fill="#ff9eb5" />
      <ellipse cx={x + g + 11 * s} cy={y + 10 * s} rx={6.5 * s} ry={3.4 * s} fill="#ff9eb5" />
      <path d={`M${x - 9 * s} ${y + 16 * s} Q ${x} ${y + 27 * s} ${x + 10 * s} ${y + 16 * s}`} fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
    </g>
  )
}

function FeatherFan() {
  const angles = [-46, -23, 0, 23, 46]
  return (
    <g>
      {angles.map((angle) => (
        <path
          key={angle}
          d="M0 2 C 18 -18 20 -46 0 -64 C -20 -46 -18 -18 0 2 Z"
          fill={angle === 0 ? '#fff' : '#f7f1e4'}
          stroke={INK}
          strokeWidth="1.7"
          transform={`rotate(${angle})`}
        />
      ))}
      <path d="M0 4 V26" stroke="#c9854a" strokeWidth="5" strokeLinecap="round" />
      <circle cy="28" r="4.5" fill="#f0d48a" stroke={INK} strokeWidth="2" />
    </g>
  )
}

export function Wizard({ mood = 'idle' }: { mood?: 'idle' | 'cast' | 'hurt' | 'win' }) {
  const cast = mood === 'cast' || mood === 'win'
  const hurt = mood === 'hurt'
  return (
    <svg viewBox="0 0 200 250" className="h-full w-full overflow-visible" aria-label="诸葛亮" role="img">
      <ellipse cx="100" cy="236" rx="58" ry="8" fill="#4a342833" />
      <path d="M58 148 C36 196 48 226 68 234 H132 C152 226 164 196 142 148 C126 166 112 174 100 174 C88 174 74 166 58 148 Z" fill="#f7f4ee" stroke={INK} strokeWidth="3" />
      <path d="M84 162 L78 232 H122 L116 162 Z" fill="#d5f1e8" />
      <path d="M92 188 Q108 180 116 196 Q104 192 100 204 Q96 190 92 188 Z" fill="#fff" stroke="#1f8a78" strokeWidth="2" />
      <path d="M68 166 Q100 184 132 166" fill="none" stroke="#c4554a" strokeWidth="6" strokeLinecap="round" />
      <path d="M70 196 H130" stroke="#1f8a78" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="76" cy="230" rx="18" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="124" cy="230" rx="18" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <path d="M62 154 Q24 176 34 206" fill="none" stroke="#f7f4ee" strokeWidth="18" strokeLinecap="round" />
      <path d="M62 154 Q24 176 34 206" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="34" cy="208" r="9" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <path d={cast ? 'M138 146 Q176 104 168 72' : 'M138 150 Q174 174 166 202'} fill="none" stroke="#f7f4ee" strokeWidth="18" strokeLinecap="round" />
      <path d={cast ? 'M138 146 Q176 104 168 72' : 'M138 150 Q174 174 166 202'} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx={cast ? 168 : 166} cy={cast ? 70 : 204} r="9" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <g transform={cast ? 'translate(168 66) rotate(-72)' : 'translate(164 196) rotate(-18)'}>
        <g className={cast ? 'fan-cast' : 'fan-idle'}>
          <FeatherFan />
        </g>
      </g>
      {cast ? (
        <g className="wind-puff" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
          <path d="M176 48 Q198 36 188 18" />
          <path d="M182 70 Q210 62 206 40" />
          <path d="M168 40 Q186 22 176 8" />
        </g>
      ) : null}
      <circle cx="100" cy="108" r="40" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M64 104 Q58 70 100 62 Q142 70 136 104 Q120 86 100 82 Q80 86 64 104 Z" fill="#2c2420" />
      <path d="M58 100 Q100 46 142 100 Q128 74 100 66 Q72 74 58 100 Z" fill="#f4efe4" stroke={INK} strokeWidth="3" />
      <path d="M72 92 Q100 72 128 92" fill="none" stroke="#1f8a78" strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="64" r="5" fill="#2f9d86" stroke={INK} strokeWidth="2" />
      <path d="M78 96 Q88 88 96 98" fill="#2c2420" />
      <path d="M104 98 Q112 88 122 96" fill="#2c2420" />
      {hurt ? (
        <g fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round">
          <path d="M78 112 q8 8 16 0" />
          <path d="M108 112 q8 8 16 0" />
          <path d="M88 132 q12 3 24 0" />
        </g>
      ) : mood === 'win' ? (
        <g>
          <path d="M76 110 q9 -9 18 0" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M108 110 q9 -9 18 0" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M84 128 Q100 148 116 128" fill="#ff8b7b" stroke={INK} strokeWidth="2.6" />
        </g>
      ) : (
        <Face x={100} y={112} />
      )}
      <path d="M86 132 Q94 138 100 132 Q106 138 114 132" fill="none" stroke="#2c2420" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M93 136 Q100 158 107 136 Q100 146 93 136 Z" fill="#2c2420" />
    </svg>
  )
}

export function Owl({ mood = 'idle' }: { mood?: 'idle' | 'cheer' | 'think' | 'oops' }) {
  const tilt = mood === 'oops' ? 10 : mood === 'cheer' ? -8 : mood === 'think' ? 4 : 0
  return (
    <svg viewBox="0 0 180 170" className="h-full w-full overflow-visible" aria-label="小鹤" role="img">
      <ellipse cx="86" cy="158" rx="40" ry="7" fill="#4a342822" />
      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '86px 100px' }}>
        <path d="M70 118 Q40 150 28 132 Q58 128 74 112 Z" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
        <path d="M86 118 Q112 146 130 128 Q108 126 90 110 Z" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
        <g className="wing wing-l">
          <path d="M62 96 Q18 78 22 112 Q40 100 66 108 Z" fill="#f7f7f7" stroke={INK} strokeWidth="3" />
          <path d="M40 92 Q28 104 34 114" fill="none" stroke="#2c2420" strokeWidth="3" />
        </g>
        <g className="wing wing-r">
          <path d="M108 96 Q152 78 148 112 Q130 100 104 108 Z" fill="#f7f7f7" stroke={INK} strokeWidth="3" />
          <path d="M130 92 Q142 104 136 114" fill="none" stroke="#2c2420" strokeWidth="3" />
        </g>
        <ellipse cx="86" cy="104" rx="32" ry="28" fill="#fffdf8" stroke={INK} strokeWidth="3" />
        <path d="M78 104 Q86 118 96 104" fill="none" stroke="#f0e6d4" strokeWidth="3" />
        <path d="M86 86 Q92 48 124 28" fill="none" stroke="#fffdf8" strokeWidth="14" strokeLinecap="round" />
        <path d="M86 86 Q92 48 124 28" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M108 40 Q116 24 124 34" fill="#2c2420" />
        <circle cx="128" cy="26" r="10" fill="#fffdf8" stroke={INK} strokeWidth="3" />
        <path d="M124 14 Q130 4 136 16" fill="#e23b4a" stroke={INK} strokeWidth="2" />
        <path d="M136 24 L154 18 L140 32 Z" fill="#f08a24" stroke={INK} strokeWidth="2.2" />
        <circle cx="130" cy="24" r="1.8" fill="#2b211c" />
        <path d="M72 128 L66 152" stroke="#f08a24" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M98 128 L106 152" stroke="#f08a24" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M60 152 H74 M98 152 H114" stroke="#f08a24" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function BookBoy({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="198" rx="48" ry="8" fill="#4a342833" />
      <ellipse cx="76" cy="188" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="124" cy="188" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <path d="M72 146 H128 L122 186 H102 L100 164 L98 186 H78 Z" fill="#fff6e6" stroke={INK} strokeWidth="3" />
      <path d="M60 116 C46 150 58 168 74 168 H126 C142 168 154 150 140 116 C124 132 110 140 100 140 C90 140 76 132 60 116 Z" fill="#5aa7e6" stroke={INK} strokeWidth="3" />
      <path d="M100 120 L84 162 H100 L116 162 Z" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <path d="M64 122 Q34 146 40 170" fill="none" stroke="#5aa7e6" strokeWidth="16" strokeLinecap="round" />
      <path d="M64 122 Q34 146 40 170" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="172" r="9" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <path d="M136 122 Q166 142 160 164" fill="none" stroke="#5aa7e6" strokeWidth="16" strokeLinecap="round" />
      <path d="M136 122 Q166 142 160 164" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(148 148) rotate(-18)">
        <rect width="30" height="24" rx="2" fill="#c4554a" stroke={INK} strokeWidth="2.2" />
        <rect x="3" y="3" width="24" height="18" fill="#fffdf8" />
        <path d="M7 8 H23 M7 12 H19" stroke="#e23b4a" strokeWidth="1.6" />
      </g>
      <circle cx="160" cy="166" r="9" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <circle cx="100" cy="78" r="36" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M66 76 Q70 38 100 34 Q130 38 134 76 Q122 56 100 52 Q78 56 66 76 Z" fill="#3a2a22" stroke={INK} strokeWidth="3" />
      <circle cx="100" cy="30" r="9" fill="#3a2a22" stroke={INK} strokeWidth="2.4" />
      <Face x={100} y={84} down={down} />
    </g>
  )
}

function Peach({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="190" rx="42" ry="8" fill="#4a342833" />
      <path d="M46 132 Q24 116 32 98" fill="none" stroke="#ff8aa3" strokeWidth="14" strokeLinecap="round" />
      <path d="M46 132 Q24 116 32 98" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M154 132 Q176 116 168 98" fill="none" stroke="#ff8aa3" strokeWidth="14" strokeLinecap="round" />
      <path d="M154 132 Q176 116 168 98" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M100 180 C46 180 28 118 52 80 C68 54 84 74 100 98 C116 74 132 54 148 80 C172 118 154 180 100 180 Z" fill="#ff8aa3" stroke={INK} strokeWidth="3" />
      <path d="M76 108 Q100 78 124 108" fill="#fff" opacity="0.35" />
      <path d="M100 86 V52" stroke="#2f9d56" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 58 Q112 24 138 38 Q116 46 104 62 Z" fill="#3cbe6a" stroke={INK} strokeWidth="2.6" />
      <Face x={100} y={128} down={down} />
    </g>
  )
}

function Koi({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="108" cy="186" rx="46" ry="8" fill="#8fd4ff88" />
      <path d="M64 156 Q28 132 36 102 Q14 86 40 70 Q62 92 70 112" fill="#ffb067" stroke={INK} strokeWidth="3" />
      <path d="M72 164 C62 92 112 40 162 72 C178 96 168 140 142 166 C118 188 86 186 72 164 Z" fill="#ff8a3d" stroke={INK} strokeWidth="3" />
      <path d="M96 160 C102 108 136 74 156 90 C144 128 122 158 96 160 Z" fill="#ffe4c4" />
      <path d="M118 112 Q132 102 140 116 M120 132 Q136 124 146 138" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M126 92 Q150 70 146 108" fill="#ffb067" stroke={INK} strokeWidth="2.4" />
      <circle cx="138" cy="96" r="9" fill="#fff" stroke={INK} strokeWidth="2.3" />
      {down ? (
        <path d="M130 96 l8 6 l8 -6" fill="none" stroke={INK} strokeWidth="2.6" />
      ) : (
        <circle cx="140" cy="97" r="3.6" fill="#2b211c" />
      )}
      <path d="M154 108 Q168 114 158 124" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="124" cy="118" r="5" fill="#ff9eb5" opacity="0.8" />
    </g>
  )
}

function PineElder({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="196" rx="50" ry="8" fill="#4a342833" />
      <path d="M78 196 H122 L116 168 H84 Z" fill="#6b4428" stroke={INK} strokeWidth="3" />
      <path d="M70 168 C52 132 62 108 78 100 H122 C138 108 148 132 130 168 Z" fill="#8d5a32" stroke={INK} strokeWidth="3" />
      <path d="M86 112 V160 M100 108 V166 M114 112 V160" stroke="#6b4428" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 124 Q48 112 52 92" fill="none" stroke="#8d5a32" strokeWidth="14" strokeLinecap="round" />
      <path d="M78 124 Q48 112 52 92" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M52 92 V150" stroke="#6b4428" strokeWidth="6" strokeLinecap="round" />
      <circle cx="52" cy="154" r="7" fill="#c9854a" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="78" r="32" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M70 70 Q100 18 130 70 L118 78 H82 Z" fill="#2f9d56" stroke={INK} strokeWidth="3" />
      <path d="M86 62 L100 28 L114 62 Z" fill="#3cbe6a" stroke={INK} strokeWidth="2.4" />
      <path d="M78 112 Q100 132 122 112 Q108 126 100 140 Q92 126 78 112 Z" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <Face x={100} y={78} down={down} s={0.9} />
    </g>
  )
}

function StrawBoat({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M28 168 Q100 196 172 168" fill="none" stroke="#7ecbff" strokeWidth="10" strokeLinecap="round" />
      <path d="M36 150 L54 96 H146 L164 150 Z" fill="#d59a58" stroke={INK} strokeWidth="3" />
      <path d="M54 96 H146 L138 118 H62 Z" fill="#e7c28a" />
      <path d="M70 118 V146 M100 112 V148 M130 118 V146" stroke="#b87a3e" strokeWidth="3" />
      <rect x="96" y="70" width="6" height="46" fill="#8d5a32" />
      <path d="M102 74 L142 96 H102 Z" fill="#fffdf6" stroke={INK} strokeWidth="2.6" />
      <path d="M108 82 L132 94" stroke="#e23b4a" strokeWidth="3" />
      <circle cx="86" cy="128" r="16" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <Face x={86} y={126} down={down} s={0.55} />
    </g>
  )
}

function Kite({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M100 168 Q86 188 70 196" fill="none" className="ribbon" stroke="#ffd447" strokeWidth="6" strokeLinecap="round" />
      <path d="M100 168 Q114 190 132 198" fill="none" className="ribbon" stroke="#7ecbff" strokeWidth="6" strokeLinecap="round" />
      <path d="M100 28 L156 100 L100 168 L44 100 Z" fill="#f26d7d" stroke={INK} strokeWidth="3" />
      <path d="M100 28 V168 M44 100 H156" stroke="#fff6e6" strokeWidth="3" />
      <path d="M100 48 L132 100 L100 148 L68 100 Z" fill="#ffd0d6" />
      <Face x={100} y={96} down={down} s={0.85} />
    </g>
  )
}

function RiverWind({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M36 120 Q20 80 48 70" fill="none" stroke="#9fd8f2" strokeWidth="5" strokeLinecap="round" />
      <path d="M164 116 Q184 78 156 66" fill="none" stroke="#9fd8f2" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="78" cy="132" rx="40" ry="28" fill="#e9f8ff" stroke={INK} strokeWidth="3" />
      <ellipse cx="124" cy="124" rx="44" ry="32" fill="#d4f1ff" stroke={INK} strokeWidth="3" />
      <ellipse cx="100" cy="104" rx="36" ry="30" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M70 150 Q86 176 108 156 Q126 184 146 150" fill="#bfe8fb" stroke={INK} strokeWidth="3" />
      <Face x={100} y={104} down={down} s={0.9} />
      {down ? null : <circle cx="118" cy="122" r="5" fill="#9fd8f2" />}
    </g>
  )
}

function Officer({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="196" rx="48" ry="8" fill="#4a342833" />
      <ellipse cx="76" cy="188" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="124" cy="188" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <path d="M64 168 C50 132 64 108 80 102 H124 C140 108 152 132 136 168 Z" fill="#d5e2ea" stroke={INK} strokeWidth="3" />
      <path d="M80 112 H124 L118 150 H86 Z" fill="#eef5f8" stroke={INK} strokeWidth="2.4" />
      <path d="M92 118 H112 L108 146 H96 Z" fill="#c4554a" />
      <path d="M70 118 Q40 108 36 92" fill="none" stroke="#d5e2ea" strokeWidth="14" strokeLinecap="round" />
      <path d="M70 118 Q40 108 36 92" fill="none" stroke={INK} strokeWidth="3" />
      <circle cx="34" cy="86" r="18" fill="#f4efe4" stroke={INK} strokeWidth="3" />
      <circle cx="34" cy="86" r="8" fill="#e23b4a" />
      <path d="M138 120 Q168 132 160 156" fill="none" stroke="#d5e2ea" strokeWidth="14" strokeLinecap="round" />
      <path d="M138 120 Q168 132 160 156" fill="none" stroke={INK} strokeWidth="3" />
      <g transform="translate(162 148) rotate(20)">
        <path d="M0 0 Q 8 -28 0 -36 Q -8 -28 0 0" fill="#fff" stroke={INK} strokeWidth="1.6" />
        <path d="M0 0 Q 16 -20 10 -34" fill="#fff" stroke={INK} strokeWidth="1.6" />
      </g>
      <circle cx="100" cy="74" r="30" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M68 70 Q100 36 132 70 Q120 58 100 54 Q80 58 68 70 Z" fill="#c4554a" stroke={INK} strokeWidth="3" />
      <path d="M100 42 V24" stroke="#e23b4a" strokeWidth="4" />
      <circle className="ribbon" cx="100" cy="20" r="6" fill="#e23b4a" stroke={INK} strokeWidth="2" />
      <Face x={100} y={78} down={down} s={0.9} />
    </g>
  )
}

function RedLantern({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M100 28 V46" stroke="#c9854a" strokeWidth="3" />
      <rect x="78" y="22" width="44" height="10" rx="3" fill="#e2c36a" stroke={INK} strokeWidth="2.4" />
      <path d="M58 56 H142 C150 96 150 132 142 156 H58 C50 132 50 96 58 56 Z" fill="#e23b4a" stroke={INK} strokeWidth="3" />
      <path d="M78 58 V154 M100 54 V158 M122 58 V154" stroke="#ff8b7b" strokeWidth="3" opacity="0.85" />
      <rect x="74" y="86" width="52" height="40" rx="8" fill="#fff1c9" stroke={INK} strokeWidth="2.2" />
      <rect x="76" y="158" width="48" height="10" rx="3" fill="#e2c36a" stroke={INK} strokeWidth="2.4" />
      <path className="ribbon" d="M100 168 Q92 186 100 198" fill="none" stroke="#e23b4a" strokeWidth="4" strokeLinecap="round" />
      <Face x={100} y={104} down={down} s={0.8} />
    </g>
  )
}

function SilkDancer({ down }: { down: boolean }) {
  return (
    <g>
      <path className="ribbon" d="M46 120 Q16 80 28 48 Q40 78 58 96" fill="none" stroke="#ff5d8f" strokeWidth="8" strokeLinecap="round" />
      <path className="ribbon" d="M154 120 Q186 70 168 40 Q160 74 142 98" fill="none" stroke="#7c5cff" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="100" cy="196" rx="40" ry="7" fill="#4a342833" />
      <ellipse cx="82" cy="186" rx="14" ry="7" fill="#f4a3c2" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="118" cy="186" rx="14" ry="7" fill="#f4a3c2" stroke={INK} strokeWidth="2.4" />
      <path d="M72 150 C64 176 78 188 88 186 H112 C122 188 136 176 128 150 C118 164 108 168 100 168 C92 168 82 164 72 150 Z" fill="#f4a3c2" stroke={INK} strokeWidth="3" />
      <path d="M88 118 H112 L108 152 H92 Z" fill="#fff0f6" stroke={INK} strokeWidth="2.4" />
      <path d="M74 124 Q48 140 52 158" fill="none" stroke="#f4a3c2" strokeWidth="12" strokeLinecap="round" />
      <path d="M74 124 Q48 140 52 158" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M126 124 Q152 140 148 158" fill="none" stroke="#f4a3c2" strokeWidth="12" strokeLinecap="round" />
      <path d="M126 124 Q152 140 148 158" fill="none" stroke={INK} strokeWidth="3" />
      <circle cx="100" cy="86" r="32" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M70 84 Q74 50 100 46 Q126 50 130 84 Q118 66 100 62 Q82 66 70 84 Z" fill="#3a2a22" stroke={INK} strokeWidth="3" />
      <circle cx="124" cy="58" r="7" fill="#ff8fab" stroke={INK} strokeWidth="2" />
      <Face x={100} y={90} down={down} s={0.9} />
    </g>
  )
}

function SkyLantern({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M62 154 L80 52 H120 L138 154 Z" fill="#ffd27a" stroke={INK} strokeWidth="3" />
      <ellipse cx="100" cy="52" rx="26" ry="9" fill="#e2c36a" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="154" rx="40" ry="11" fill="#e2c36a" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="104" rx="22" ry="28" fill="#fff6d0" />
      <path d="M100 162 V188" stroke="#c9854a" strokeWidth="2.4" />
      <path d="M100 40 Q110 18 100 12 Q90 18 100 40" fill="#ff8a3d" />
      <Face x={100} y={104} down={down} s={0.95} />
    </g>
  )
}

function LampOfficial({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="96" cy="196" rx="46" ry="8" fill="#4a342833" />
      <ellipse cx="74" cy="188" rx="15" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="118" cy="188" rx="15" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2.2" />
      <path d="M62 168 C50 130 64 108 80 102 H118 C134 108 146 130 132 168 Z" fill="#c4554a" stroke={INK} strokeWidth="3" />
      <path d="M88 112 H112 L106 160 H94 Z" fill="#f0d48a" />
      <path d="M128 124 L168 108" stroke="#8d5a32" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(156 70)">
        <rect x="0" y="8" width="28" height="34" rx="8" fill="#e23b4a" stroke={INK} strokeWidth="2.2" />
        <rect x="4" y="0" width="20" height="8" rx="2" fill="#e2c36a" stroke={INK} strokeWidth="2" />
      </g>
      <circle cx="98" cy="78" r="30" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M46 74 H150 L142 58 H54 Z" fill="#2c2420" stroke={INK} strokeWidth="3" />
      <path d="M62 66 H134" stroke="#e2c36a" strokeWidth="3" />
      <path d="M86 108 Q98 122 110 108 Q98 116 86 108 Z" fill="#fff" stroke={INK} strokeWidth="2" />
      <Face x={98} y={80} down={down} s={0.85} />
    </g>
  )
}

function StarChild({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="196" rx="44" ry="8" fill="#4a342833" />
      <ellipse cx="78" cy="188" rx="14" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="122" cy="188" rx="14" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2.2" />
      <path d="M58 168 C44 124 60 96 78 90 H122 C140 96 156 124 142 168 Z" fill="#3d2a86" stroke={INK} strokeWidth="3" />
      <path d="M78 100 L100 78 L122 100 L112 150 H88 Z" fill="#5b43b0" />
      <path d="M92 118 l3 7 h7 l-6 4 2 7-6-4-6 4 2-7-6-4 h7 z" fill="#ffd447" />
      <path d="M118 136 l2 5 h5 l-4 3 1 5-4-3-4 3 1-5-4-3 h5 z" fill="#fff" />
      <path d="M136 120 L164 96" stroke="#e2c36a" strokeWidth="4" strokeLinecap="round" />
      <path d="M164 96 l4 10 h10 l-8 6 3 10-9-6-9 6 3-10-8-6 h10 z" fill="#ffd447" stroke={INK} strokeWidth="1.6" />
      <circle cx="100" cy="72" r="30" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M72 68 Q100 40 128 68 Q116 56 100 52 Q84 56 72 68 Z" fill="#2a1860" stroke={INK} strokeWidth="3" />
      <path d="M100 46 l3 8 h8 l-6 5 2 8-7-5-7 5 2-8-6-5 h8 z" fill="#ffd447" stroke={INK} strokeWidth="1.4" />
      <Face x={100} y={76} down={down} s={0.85} />
    </g>
  )
}

function JadeRabbit({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="196" rx="40" ry="7" fill="#4a342833" />
      <ellipse cx="78" cy="40" rx="12" ry="30" fill="#fff" stroke={INK} strokeWidth="3" />
      <ellipse cx="122" cy="40" rx="12" ry="30" fill="#fff" stroke={INK} strokeWidth="3" />
      <ellipse cx="78" cy="42" rx="6" ry="18" fill="#ffd0e0" />
      <ellipse cx="122" cy="42" rx="6" ry="18" fill="#ffd0e0" />
      <ellipse cx="74" cy="186" rx="16" ry="8" fill="#fff" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="126" cy="186" rx="16" ry="8" fill="#fff" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="130" rx="46" ry="52" fill="#fffdf8" stroke={INK} strokeWidth="3" />
      <circle cx="146" cy="150" r="12" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <circle cx="64" cy="118" r="16" fill="#ffe27a" stroke={INK} strokeWidth="2.4" />
      <path d="M58 118 H70 M64 112 V124" stroke="#e2c36a" strokeWidth="2" />
      <Face x={100} y={124} down={down} />
    </g>
  )
}

function Comet({ down }: { down: boolean }) {
  return (
    <g>
      <path d="M40 150 Q20 120 48 108 Q16 96 46 78 Q70 100 78 124 Q60 140 40 150 Z" fill="#ff8a3d" stroke={INK} strokeWidth="3" />
      <path d="M58 132 Q30 124 24 140" fill="#ffd447" />
      <circle cx="118" cy="112" r="46" fill="#ffe27a" stroke={INK} strokeWidth="3" />
      <path d="M96 92 Q118 74 140 92" fill="#fff" opacity="0.45" />
      <ellipse cx="92" cy="150" rx="12" ry="7" fill="#ffb067" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="142" cy="150" rx="12" ry="7" fill="#ffb067" stroke={INK} strokeWidth="2.2" />
      <Face x={118} y={112} down={down} />
    </g>
  )
}

function Dragon({ down }: { down: boolean }) {
  return (
    <g>
      <ellipse cx="108" cy="196" rx="48" ry="8" fill="#4a342833" />
      <path d="M40 160 Q16 120 40 108 Q28 92 52 100" fill="#2f9d56" stroke={INK} strokeWidth="3" />
      <path d="M70 168 C58 120 86 92 108 100 H132 C154 108 160 140 142 170 Z" fill="#3cbe6a" stroke={INK} strokeWidth="3" />
      <path d="M96 118 H132 L126 156 H102 Z" fill="#eaffd8" />
      <g className="wing wing-l">
        <path d="M78 112 Q40 80 48 124 Q66 112 84 122 Z" fill="#8ee7b0" stroke={INK} strokeWidth="2.6" />
      </g>
      <circle cx="132" cy="78" r="34" fill="#7ee2a0" stroke={INK} strokeWidth="3" />
      <path d="M112 58 L120 28 L132 56 Z" fill="#ffd447" stroke={INK} strokeWidth="2.4" />
      <path d="M138 56 L156 24 L158 60 Z" fill="#ffd447" stroke={INK} strokeWidth="2.4" />
      <path d="M154 84 Q176 78 170 96" fill="none" stroke="#2c2420" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M150 96 Q174 98 166 112" fill="none" stroke="#2c2420" strokeWidth="2.4" strokeLinecap="round" />
      <Face x={130} y={82} down={down} s={0.9} />
    </g>
  )
}

const ART: Record<MonsterKind, (down: boolean) => ReactNode> = {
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
  const motion = mood === 'hit' ? 'hit-slam' : mood === 'attack' ? 'lunge' : mood === 'down' ? 'monster-down' : 'bob'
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
