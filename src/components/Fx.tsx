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
  if (kind === 'rainbow') return <div className="rainbow-beam" data-testid="spell-rainbow" />
  if (kind === 'fire') return <div className="fireball" data-testid="spell-fire" />
  return (
    <div className="pointer-events-none absolute inset-0" data-testid="spell-stars">
      {Array.from({ length: 14 }, (_, index) => (
        <span key={index} className="star-fall" style={{ left: `${8 + (index % 7) * 12}%`, animationDelay: `${(index % 7) * 0.07}s` }} />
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
      <p className="hit-pow font-display">妙计！</p>
    </div>
  )
}

export function Bonk() {
  return <p className="bonk font-display" data-testid="hero-bonk">哎呀！</p>
}

export function AttackVisual({ kind }: { kind: AttackKind }) {
  return <div className={`attack-piece attack-${kind}`} data-testid="monster-attack" />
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
