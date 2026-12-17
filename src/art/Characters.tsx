import type { MonsterKind } from '../data/stages'

const INK = '#4a3428'

export function Wizard({ mood = 'idle' }: { mood?: 'idle' | 'cast' | 'hurt' | 'win' }) {
  const cast = mood === 'cast' || mood === 'win'
  const hurt = mood === 'hurt'
  return (
    <svg viewBox="0 0 180 220" className="h-full w-full overflow-visible" aria-label="诸葛亮" role="img">
      <ellipse cx="90" cy="210" rx="52" ry="8" fill="#4a342833" />
      <path d="M46 124 C28 176 38 204 54 212 H126 C142 204 152 176 134 124 C118 140 104 146 90 146 C76 146 62 140 46 124 Z" fill="#f7f6f1" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M72 140 C80 178 78 206 76 212 H104 C102 206 100 178 108 140 Z" fill="#d9f3ec" />
      <path d="M64 148 H116" stroke="#1f8a78" strokeWidth="5" strokeLinecap="round" />
      <path d="M58 128 Q90 150 122 128" fill="none" stroke="#c4554a" strokeWidth="5" strokeLinecap="round" />
      <path d="M40 126 Q18 150 28 176" fill="none" stroke="#f7f6f1" strokeWidth="18" strokeLinecap="round" />
      <path d="M40 126 Q18 150 28 176" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="178" r="8" fill="#ffd3b6" stroke={INK} strokeWidth="2.4" />
      <path d={cast ? 'M136 118 Q168 86 162 64' : 'M136 126 Q166 146 158 170'} fill="none" stroke="#f7f6f1" strokeWidth="18" strokeLinecap="round" />
      <path d={cast ? 'M136 118 Q168 86 162 64' : 'M136 126 Q166 146 158 170'} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx={cast ? 162 : 158} cy={cast ? 62 : 172} r="8" fill="#ffd3b6" stroke={INK} strokeWidth="2.4" />
      <g className={cast ? 'fan-cast' : undefined} style={{ transformOrigin: cast ? '162px 62px' : '150px 150px' }}>
        <path
          d={cast ? 'M162 66 C196 58 204 18 168 8 C160 36 150 58 138 66 Z' : 'M150 156 C186 148 196 112 164 100 C156 126 146 148 132 158 Z'}
          fill="#fffdf8"
          stroke={INK}
          strokeWidth="2.6"
        />
        <path
          d={cast ? 'M162 66 C188 40 190 20 170 12 M162 66 C176 28 168 14 158 10 M162 66 C154 30 146 18 140 16' : 'M150 156 C176 132 180 112 166 104 M150 156 C164 124 156 108 148 102 M150 156 C140 128 132 114 128 112'}
          fill="none"
          stroke="#d7b15a"
          strokeWidth="2"
        />
      </g>
      <ellipse cx="64" cy="208" rx="16" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="116" cy="208" rx="16" ry="7" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <path d="M54 84 Q46 108 58 118" fill="#f4efe4" stroke={INK} strokeWidth="3" />
      <path d="M126 84 Q134 108 122 118" fill="#f4efe4" stroke={INK} strokeWidth="3" />
      <circle cx="90" cy="86" r="34" fill="#ffd3b6" stroke={INK} strokeWidth="3" />
      <path d="M50 76 Q90 28 130 76 Q116 52 90 46 Q64 52 50 76 Z" fill="#f4efe4" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M62 68 Q90 46 118 68" fill="none" stroke="#1f8a78" strokeWidth="5" strokeLinecap="round" />
      <circle cx="90" cy="54" r="4.5" fill="#2f9d86" stroke={INK} strokeWidth="2" />
      <path d="M68 74 Q78 66 86 74" fill="#3a2a22" />
      <path d="M94 74 Q102 66 112 74" fill="#3a2a22" />
      {hurt ? (
        <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d="M72 88 q7 8 14 0" />
          <path d="M96 88 q7 8 14 0" />
          <path d="M80 108 q10 2 20 0" />
        </g>
      ) : mood === 'win' ? (
        <g>
          <path d="M70 86 q8 -8 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M96 86 q8 -8 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M76 104 Q90 118 104 104" fill="#ff8b7b" stroke={INK} strokeWidth="2.6" />
        </g>
      ) : (
        <g>
          <ellipse cx="76" cy="90" rx="8" ry="9" fill="#fff" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="106" cy="90" rx="8" ry="9" fill="#fff" stroke={INK} strokeWidth="2.4" />
          <circle cx="78" cy="92" r="3.4" fill="#2b211c" />
          <circle cx="108" cy="92" r="3.4" fill="#2b211c" />
          <circle cx="76" cy="89" r="1.4" fill="#fff" />
          <circle cx="106" cy="89" r="1.4" fill="#fff" />
          <path d="M78 106 Q90 116 102 106" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      <ellipse cx="64" cy="100" rx="6" ry="3.2" fill="#ff9eb5" />
      <ellipse cx="116" cy="100" rx="6" ry="3.2" fill="#ff9eb5" />
      <path d="M80 116 Q90 132 100 116 Q90 124 80 116 Z" fill="#3a2a22" />
    </svg>
  )
}

export function Owl({ mood = 'idle' }: { mood?: 'idle' | 'cheer' | 'think' | 'oops' }) {
  const tilt = mood === 'oops' ? 8 : mood === 'cheer' ? -8 : 0
  return (
    <svg viewBox="0 0 160 150" className="h-full w-full overflow-visible" aria-label="小鹤" role="img">
      <ellipse cx="80" cy="142" rx="36" ry="6" fill="#4a342822" />
      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '80px 90px' }}>
        <g className="wing wing-l">
          <ellipse cx="42" cy="92" rx="24" ry="12" fill="#f7f7f7" stroke={INK} strokeWidth="3" />
          <path d="M28 92 Q40 84 54 92" fill="none" stroke="#2c2420" strokeWidth="3" />
        </g>
        <g className="wing wing-r">
          <ellipse cx="118" cy="92" rx="24" ry="12" fill="#f7f7f7" stroke={INK} strokeWidth="3" />
          <path d="M106 92 Q118 84 132 92" fill="none" stroke="#2c2420" strokeWidth="3" />
        </g>
        <ellipse cx="80" cy="96" rx="28" ry="24" fill="#fffdf8" stroke={INK} strokeWidth="3" />
        <path d="M80 78 Q86 48 108 36" fill="none" stroke="#fffdf8" strokeWidth="12" strokeLinecap="round" />
        <path d="M80 78 Q86 48 108 36" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <circle cx="112" cy="32" r="8" fill="#fffdf8" stroke={INK} strokeWidth="3" />
        <path d="M118 30 L132 26 L122 36 Z" fill="#f08a24" stroke={INK} strokeWidth="2" />
        <path d="M108 22 Q112 12 118 20" fill="#e23b4a" stroke={INK} strokeWidth="2" />
        <circle cx="114" cy="30" r="1.6" fill="#2b211c" />
        <path d="M68 132 L64 146 M92 132 L98 146" stroke="#f08a24" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function Face({ x, y, down }: { x: number; y: number; down: boolean }) {
  if (down) {
    return (
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
        <path d={`M${x - 16} ${y} q 8 8 16 0`} />
        <path d={`M${x + 4} ${y} q 8 8 16 0`} />
        <path d={`M${x - 10} ${y + 18} q 12 8 24 0`} />
      </g>
    )
  }
  return (
    <g>
      <ellipse cx={x - 12} cy={y} rx="7" ry="8" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx={x + 12} cy={y} rx="7" ry="8" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <circle cx={x - 10} cy={y + 1} r="2.8" fill="#2b211c" />
      <circle cx={x + 14} cy={y + 1} r="2.8" fill="#2b211c" />
      <path d={`M${x - 10} ${y + 16} Q${x} ${y + 26} ${x + 12} ${y + 16}`} fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}

function Rival({ kind, down }: { kind: MonsterKind; down: boolean }) {
  if (kind === 'mudfrog') {
    return (
      <g>
        <ellipse cx="100" cy="128" rx="58" ry="28" fill="#ff8a3d" stroke={INK} strokeWidth="3" />
        <ellipse cx="100" cy="132" rx="28" ry="14" fill="#ffe0b0" />
        <path d="M46 120 Q20 100 34 86 Q52 104 60 112" fill="#ffb067" stroke={INK} strokeWidth="3" />
        <path d="M154 120 Q180 100 166 86 Q148 104 140 112" fill="#ffb067" stroke={INK} strokeWidth="3" />
        <circle cx="150" cy="96" r="16" fill="#ff8a3d" stroke={INK} strokeWidth="3" />
        <circle cx="156" cy="94" r="3" fill="#2b211c" />
        <path d="M164 100 Q174 104 168 112" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>
    )
  }
  if (kind === 'crab') {
    return (
      <g>
        <path d="M36 150 L52 96 H148 L164 150 Z" fill="#c9864a" stroke={INK} strokeWidth="3" />
        <path d="M48 96 Q100 70 152 96" fill="#e7c28a" stroke={INK} strokeWidth="3" />
        <rect x="92" y="78" width="6" height="28" fill="#8d5a32" />
        <path d="M98 78 L124 64 H98 Z" fill="#f4efe4" stroke={INK} strokeWidth="2" />
        <circle cx="100" cy="118" r="16" fill="#ffd3b6" stroke={INK} strokeWidth="2.4" />
        <Face x={100} y={114} down={down} />
      </g>
    )
  }
  if (kind === 'starfish') {
    return (
      <g>
        <path d="M100 36 L118 78 H164 L126 104 L142 150 L100 122 L58 150 L74 104 L36 78 H82 Z" fill="#f26d7d" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 58 L70 150" fill="none" stroke="#fff" strokeWidth="3" />
        <Face x={100} y={92} down={down} />
      </g>
    )
  }
  if (kind === 'jelly') {
    return (
      <g>
        <ellipse cx="100" cy="108" rx="52" ry="36" fill="#d9f4ff" stroke={INK} strokeWidth="3" />
        <path d="M60 120 Q70 150 84 128 Q100 156 116 128 Q132 152 144 118" fill="#b7e7ff" stroke={INK} strokeWidth="3" />
        <Face x={100} y={100} down={down} />
      </g>
    )
  }
  if (kind === 'gumdrop' || kind === 'cupcake') {
    const sky = kind === 'cupcake'
    return (
      <g>
        <path d="M100 150 L92 78 H108 Z" fill="#f4efe4" stroke={INK} strokeWidth="3" />
        <rect x="58" y="46" width="84" height="62" rx="28" fill={sky ? '#ffd27a' : '#e23b4a'} stroke={INK} strokeWidth="3" />
        <rect x="70" y="58" width="60" height="28" rx="10" fill="#fff6d8" opacity="0.85" />
        <Face x={100} y={78} down={down} />
      </g>
    )
  }
  if (kind === 'galadragon') {
    return (
      <g>
        <ellipse cx="100" cy="124" rx="62" ry="36" fill="#3cbe6a" stroke={INK} strokeWidth="3" />
        <path d="M40 116 Q16 80 36 70 Q40 96 58 108" fill="#2f9d56" stroke={INK} strokeWidth="3" />
        <circle cx="132" cy="86" r="28" fill="#7ee2a0" stroke={INK} strokeWidth="3" />
        <path d="M118 64 L126 40 L140 66 Z" fill="#ffd447" stroke={INK} strokeWidth="2.4" />
        <path d="M146 64 L160 42 L162 70 Z" fill="#ffd447" stroke={INK} strokeWidth="2.4" />
        <Face x={134} y={86} down={down} />
      </g>
    )
  }
  if (kind === 'moonbun') {
    return (
      <g>
        <ellipse cx="78" cy="52" rx="12" ry="28" fill="#fff" stroke={INK} strokeWidth="3" />
        <ellipse cx="112" cy="52" rx="12" ry="28" fill="#fff" stroke={INK} strokeWidth="3" />
        <ellipse cx="78" cy="54" rx="6" ry="16" fill="#ffd0e0" />
        <ellipse cx="112" cy="54" rx="6" ry="16" fill="#ffd0e0" />
        <circle cx="100" cy="108" r="40" fill="#fffdf8" stroke={INK} strokeWidth="3" />
        <Face x={100} y={104} down={down} />
      </g>
    )
  }
  const robe = kind === 'treant' ? '#2f9d56' : kind === 'shellknight' ? '#1f8a78' : kind === 'cakeking' ? '#e23b4a' : kind === 'lolly' ? '#f4a3c2' : kind === 'starbit' || kind === 'comet' ? '#7c5cff' : '#7eb6e0'
  const hat = kind === 'treant' ? '#246b38' : kind === 'cakeking' ? '#ffd447' : kind === 'puff' ? '#f4efe4' : kind === 'cater' ? '#ff8fab' : '#f7f4ea'
  return (
    <g>
      <ellipse cx="78" cy="176" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="124" cy="176" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2.4" />
      <path d="M64 168 C46 132 58 108 74 100 H126 C142 108 154 132 136 168 Z" fill={robe} stroke={INK} strokeWidth="3" />
      <path d="M70 118 Q42 136 50 158" fill="none" stroke={robe} strokeWidth="16" strokeLinecap="round" />
      <path d="M70 118 Q42 136 50 158" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="160" r="8" fill="#ffd3b6" stroke={INK} strokeWidth="2.4" />
      <path d="M130 118 Q158 136 150 158" fill="none" stroke={robe} strokeWidth="16" strokeLinecap="round" />
      <path d="M130 118 Q158 136 150 158" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="150" cy="160" r="8" fill="#ffd3b6" stroke={INK} strokeWidth="2.4" />
      {kind === 'puff' ? <rect x="34" y="150" width="22" height="16" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="2" /> : null}
      <circle cx="100" cy="78" r="30" fill="#ffd3b6" stroke={INK} strokeWidth="3" />
      <path d="M70 68 Q100 40 130 68 Q118 54 100 50 Q82 54 70 68 Z" fill={hat} stroke={INK} strokeWidth="3" />
      {kind === 'cater' ? <circle cx="124" cy="46" r="12" fill="#ff8a9a" stroke={INK} strokeWidth="2.4" /> : null}
      {kind === 'treant' ? <path d="M88 42 L100 14 L112 42 Z" fill="#2f9d56" stroke={INK} strokeWidth="2.4" /> : null}
      {kind === 'shellknight' || kind === 'cakeking' ? <path d="M150 150 L176 132 L170 158 Z" fill="#fffdf8" stroke={INK} strokeWidth="2.4" /> : null}
      {kind === 'starbit' || kind === 'comet' ? <path d="M100 16 l4 10 h10 l-8 6 3 10-9-6-9 6 3-10-8-6 h10 z" fill="#ffd447" stroke={INK} strokeWidth="1.6" /> : null}
      <Face x={100} y={78} down={down} />
    </g>
  )
}

export function Monster({ kind, mood = 'idle' }: { kind: MonsterKind; mood?: 'idle' | 'hit' | 'attack' | 'down' }) {
  const motion = mood === 'hit' ? 'hit-slam' : mood === 'attack' ? 'lunge' : mood === 'down' ? 'monster-down' : 'bob'
  const down = mood === 'down' || mood === 'hit'
  return (
    <div className={`relative h-full w-full ${motion}`}>
      <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden="true">
        <ellipse cx="100" cy="186" rx="48" ry="8" fill="#4a342833" />
        <Rival kind={kind} down={down} />
      </svg>
      {mood === 'hit' ? (
        <svg viewBox="0 0 40 40" className="dizzy absolute -top-3 right-0 h-14 w-14" aria-hidden="true">
          <path d="M20 4 l3 8 h8 l-6 5 2 8-7-5-7 5 2-8-6-5 h8 z" fill="#ffd447" stroke="#4a3428" strokeWidth="1.4" />
        </svg>
      ) : null}
    </div>
  )
}
