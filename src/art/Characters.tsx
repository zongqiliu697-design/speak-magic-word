import type { MonsterKind } from '../data/stages'
import { MONSTER_ART, WizardArt } from './models'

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


export function Wizard({ mood = 'idle' }: { mood?: 'idle' | 'cast' | 'hurt' | 'win' }) {
  return (
    <svg viewBox="0 0 200 250" className="h-full w-full overflow-visible" aria-label="诸葛亮" role="img">
      <WizardArt mood={mood} />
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

export function Monster({ kind, mood = 'idle' }: { kind: MonsterKind; mood?: 'idle' | 'hit' | 'attack' | 'down' }) {
  const motion = mood === 'hit' ? 'hit-slam' : mood === 'down' ? 'monster-down' : mood === 'attack' ? '' : 'bob'
  const down = mood === 'down' || mood === 'hit'
  return (
    <div className={`relative h-full w-full ${motion}`}>
      <svg viewBox="0 0 200 210" className="h-full w-full overflow-visible" aria-hidden="true">
        {MONSTER_ART[kind](down)}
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
