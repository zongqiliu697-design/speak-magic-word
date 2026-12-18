import { useMemo, type CSSProperties } from 'react'
import type { AttackKind } from '../data/stages'
import type { spellKind } from '../lib/battle'

const COLORS = ['#ff5d73', '#ffd447', '#57c36b', '#4aa3ff', '#c9b6ff', '#ff8fb8', '#fff']

export function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 42 }, (_, index) => ({
        id: index,
        left: Math.round((index * 37) % 100),
        delay: (index % 8) * 0.08,
        duration: 1.8 + (index % 5) * 0.25,
        color: COLORS[index % COLORS.length],
        size: 8 + (index % 4) * 4,
        round: index % 3 === 0,
      })),
    [],
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {bits.map((bit) => (
        <span
          key={bit.id}
          className="confetti"
          style={{
            left: `${bit.left}%`,
            width: bit.size,
            height: bit.round ? bit.size : bit.size * 1.4,
            background: bit.color,
            borderRadius: bit.round ? 999 : 3,
            animationDelay: `${bit.delay}s`,
            animationDuration: `${bit.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

export function SpellVisual({ kind }: { kind: ReturnType<typeof spellKind> }) {
  if (kind === 'rainbow') {
    return (
      <div className="pointer-events-none absolute inset-0 z-20" data-testid="spell-rainbow">
        <svg className="wind-sweep" viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 48 C28 8 58 6 100 28" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          <path d="M0 58 C30 22 62 24 100 42" fill="none" stroke="#f6e2a8" strokeWidth="5" strokeLinecap="round" />
          <path d="M2 68 C34 38 66 40 98 56" fill="none" stroke="#7dcec0" strokeWidth="4" strokeLinecap="round" />
        </svg>
        {Array.from({ length: 6 }, (_, index) => (
          <svg
            key={index}
            viewBox="0 0 40 64"
            className="feather-fly"
            style={{ top: `${18 + (index % 3) * 14}%`, animationDelay: `${index * 0.06}s` }}
            aria-hidden="true"
          >
            <path d="M20 58 Q28 30 20 6 Q12 30 20 58" fill="#fffdf8" stroke="#4a3428" strokeWidth="2" />
            <path d="M20 54 V12" stroke="#e2c36a" strokeWidth="1.6" />
          </svg>
        ))}
      </div>
    )
  }
  if (kind === 'fire') {
    return (
      <div className="pointer-events-none absolute inset-0 z-20" data-testid="spell-fire">
        {[0, 1, 2].map((index) => (
          <svg
            key={index}
            viewBox="0 0 50 78"
            className="lantern-fly"
            style={{ top: `${16 + index * 12}%`, animationDelay: `${index * 0.1}s`, width: 48 + index * 8 }}
            aria-hidden="true"
          >
            <rect x="12" y="8" width="26" height="8" rx="2" fill="#e2c36a" stroke="#4a3428" strokeWidth="2" />
            <path d="M10 18 H40 L34 62 H16 Z" fill={index === 1 ? '#ffd27a' : '#e23b4a'} stroke="#4a3428" strokeWidth="2.4" />
            <ellipse cx="25" cy="38" rx="8" ry="12" fill="#fff6d0" />
            <path d="M25 10 Q29 2 25 0 Q21 2 25 10" fill="#ff8a3d" />
          </svg>
        ))}
      </div>
    )
  }
  return (
    <div className="pointer-events-none absolute inset-0 z-20" data-testid="spell-stars">
      <div className="bagua-spin">
        <svg viewBox="0 0 120 120" className="h-full w-full" style={{ animation: 'spin 0.9s linear infinite' }} aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="none" stroke="#ffd447" strokeWidth="8" />
          <circle cx="60" cy="60" r="46" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="8 18" />
          <path d="M60 28 l6 16 h16 l-13 10 5 16-14-9-14 9 5-16-13-10 h16 z" fill="#fff6c8" stroke="#4a3428" strokeWidth="2" />
        </svg>
      </div>
      {Array.from({ length: 10 }, (_, index) => (
        <span key={index} className="star-fall" style={{ left: `${8 + (index % 5) * 16}%`, animationDelay: `${(index % 5) * 0.08}s` }} />
      ))}
    </div>
  )
}

export function ImpactBurst() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30" data-testid="hit-burst">
      <div className="hit-flash" />
      <div className="hit-ring" />
      <div className="hit-ring hit-ring-2" />
      {Array.from({ length: 8 }, (_, index) => (
        <span key={index} className="hit-star" style={{ '--i': index } as CSSProperties} />
      ))}
      <svg viewBox="0 0 120 80" className="fan-burst" aria-hidden="true">
        {[-40, -20, 0, 20, 40].map((angle) => (
          <path key={angle} d="M60 70 Q70 30 60 8 Q50 30 60 70" fill="#fffdf8" stroke="#4a3428" strokeWidth="2" transform={`rotate(${angle} 60 70)`} />
        ))}
      </svg>
      <p className="hit-pow font-display">妙计！</p>
    </div>
  )
}

export function Bonk() {
  return <p className="bonk font-display" data-testid="hero-bonk">哎呀！</p>
}

export function StrikeImpact({ side }: { side: 'hero' | 'foe' }) {
  return (
    <div className={`strike-impact strike-impact-${side}`} data-testid={`strike-${side}`} aria-hidden="true">
      <span className="strike-flash" />
      <span className="strike-ring" />
      <span className="strike-star" />
    </div>
  )
}

function AttackPiece({ kind }: { kind: AttackKind }) {
  if (kind === 'leaf') {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <path d="M32 58 C 50 36 52 18 34 6 C 16 20 12 40 32 58" fill="#ff8aa3" stroke="#4a3428" strokeWidth="2.4" />
        <path d="M32 50 V16" stroke="#fff" strokeWidth="2" />
      </svg>
    )
  }
  if (kind === 'bubble') {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <path d="M32 8 C18 28 14 40 32 58 C50 40 46 28 32 8 Z" fill="#b9ecff" stroke="#4a3428" strokeWidth="2.4" />
        <path d="M24 24 Q28 18 34 22" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }
  if (kind === 'jelly') {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <path d="M10 40 Q24 10 40 28 Q52 8 56 36 Q40 24 28 48 Q18 58 10 40 Z" fill="none" stroke="#7ecbff" strokeWidth="6" strokeLinecap="round" />
        <path d="M16 44 Q30 20 46 34" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }
  if (kind === 'pillow') {
    return (
      <svg viewBox="0 0 64 72" className="h-full w-full">
        <rect x="16" y="8" width="32" height="8" rx="2" fill="#e2c36a" stroke="#4a3428" strokeWidth="2" />
        <path d="M12 18 H52 L46 58 H18 Z" fill="#ff5d8f" stroke="#4a3428" strokeWidth="2.4" />
        <ellipse cx="32" cy="36" rx="8" ry="10" fill="#fff" opacity="0.8" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full">
      <path d="M32 4 l6 18 h18 l-14 11 5 18-15-10-15 10 5-18-14-11 h18 z" fill="#ffd447" stroke="#4a3428" strokeWidth="2.4" />
    </svg>
  )
}

export function AttackVisual({ kind }: { kind: AttackKind }) {
  const bits = [
    { dx: '-78px', dy: '-52px', rot: '-36deg' },
    { dx: '-8px', dy: '-86px', rot: '8deg' },
    { dx: '62px', dy: '-28px', rot: '42deg' },
    { dx: '-70px', dy: '18px', rot: '-56deg' },
    { dx: '28px', dy: '34px', rot: '18deg' },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 z-20" data-testid="monster-attack">
      {bits.map((bit, index) => (
        <div
          key={bit.dx}
          className="splash"
          style={{
            animationDelay: `${0.48 + index * 0.03}s`,
            ['--dx' as string]: bit.dx,
            ['--dy' as string]: bit.dy,
            ['--rot' as string]: bit.rot,
          }}
        >
          <AttackPiece kind={kind} />
        </div>
      ))}
    </div>
  )
}

export function SparkleField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => (
        <span
          key={index}
          className="sparkle"
          style={{ left: `${(index * 17) % 100}%`, top: `${(index * 29) % 80}%`, animationDelay: `${index * 0.25}s` }}
        />
      ))}
    </div>
  )
}
