import type { PetId } from '../data/pets'

const art = import.meta.glob('./cast/*.png', { eager: true, import: 'default' }) as Record<string, string>

function cast(name: string): string {
  const src = art[`./cast/${name}.png`]
  if (!src) throw new Error(`missing cast art: ${name}`)
  return src
}

const PHOTO: Partial<Record<PetId, string>> = {
  crane: cast('crane'),
  dragon: cast('galadragon'),
}

export function PetFigure({
  id,
  stage,
  equipped,
  mood,
}: {
  id: PetId
  stage: 1 | 2 | 3
  equipped: readonly string[]
  mood: 'idle' | 'chew' | 'jump' | 'giggle'
}) {
  const motion = mood === 'jump' ? 'pet-jump' : mood === 'chew' ? 'pet-chew' : mood === 'giggle' ? 'pet-giggle' : 'bob'
  const scale = stage === 1 ? 0.84 : stage === 2 ? 1 : 1.08
  const tint = equipped.includes('red') ? '#ff5d73' : equipped.includes('blue') ? '#6bb6ff' : null
  return (
    <div className={`relative h-full w-full ${motion}`} data-testid="pet-figure" data-pet={id} data-stage={stage}>
      <div className="h-full w-full" style={{ transform: `scale(${scale})` }}>
      {stage === 3 ? <div className="pet-aura" /> : null}
      {stage >= 3 ? <Wings /> : null}
      <div className="relative h-full w-full">
        {id === 'panda' ? <Panda /> : <img src={PHOTO[id]} alt="" draggable={false} className="h-full w-full object-contain select-none" />}
        {tint ? <div className="pointer-events-none absolute inset-[18%] rounded-full opacity-40" style={{ background: tint }} /> : null}
      </div>
      {equipped.includes('hat') ? <Hat /> : null}
      {equipped.includes('king') ? <Crown /> : null}
      {equipped.includes('star') ? <Charm kind="star" /> : null}
      {equipped.includes('sun') ? <Charm kind="sun" /> : null}
      {stage === 3 && !equipped.includes('king') ? <Crown faint /> : null}
      </div>
    </div>
  )
}

function Panda() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <ellipse cx="60" cy="108" rx="28" ry="6" fill="#000" opacity="0.12" />
      <circle cx="28" cy="28" r="16" fill="#2b211c" stroke="#4a3428" strokeWidth="3" />
      <circle cx="92" cy="28" r="16" fill="#2b211c" stroke="#4a3428" strokeWidth="3" />
      <circle cx="60" cy="62" r="40" fill="#fffaf1" stroke="#4a3428" strokeWidth="3" />
      <ellipse cx="42" cy="58" rx="14" ry="16" fill="#2b211c" />
      <ellipse cx="78" cy="58" rx="14" ry="16" fill="#2b211c" />
      <circle cx="44" cy="60" r="5" fill="#fff" />
      <circle cx="80" cy="60" r="5" fill="#fff" />
      <ellipse cx="60" cy="74" rx="8" ry="6" fill="#2b211c" />
      <path d="M52 82 Q60 90 68 82" fill="none" stroke="#c4554a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function Wings() {
  return (
    <svg viewBox="0 0 160 80" className="pointer-events-none absolute top-6 -left-6 h-16 w-[120%]" aria-hidden="true">
      <path d="M70 40 Q30 10 8 28 Q28 36 70 48" fill="#fff6e6" stroke="#4a3428" strokeWidth="3" />
      <path d="M90 40 Q130 10 152 28 Q132 36 90 48" fill="#fff6e6" stroke="#4a3428" strokeWidth="3" />
    </svg>
  )
}

function Hat() {
  return (
    <svg viewBox="0 0 64 40" className="pointer-events-none absolute top-0 left-1/2 h-10 w-16 -translate-x-1/2" aria-hidden="true">
      <ellipse cx="32" cy="28" rx="26" ry="8" fill="#ff8a00" stroke="#4a3428" strokeWidth="3" />
      <rect x="18" y="8" width="28" height="20" rx="6" fill="#ff4d8d" stroke="#4a3428" strokeWidth="3" />
    </svg>
  )
}

function Crown({ faint = false }: { faint?: boolean }) {
  return (
    <svg viewBox="0 0 70 36" className={`pointer-events-none absolute top-0 left-1/2 h-9 w-16 -translate-x-1/2 ${faint ? 'opacity-80' : ''}`} aria-hidden="true">
      <path d="M6 28 L14 10 L26 22 L35 6 L44 22 L56 10 L64 28 Z" fill="#ffd447" stroke="#4a3428" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

function Charm({ kind }: { kind: 'star' | 'sun' }) {
  return (
    <svg viewBox="0 0 40 40" className="pointer-events-none absolute right-2 bottom-6 h-10 w-10" aria-hidden="true">
      {kind === 'star' ? (
        <path d="M20 4 L24 15 H36 L26 22 L30 34 L20 27 L10 34 L14 22 L4 15 H16 Z" fill="#ffd447" stroke="#4a3428" strokeWidth="2" />
      ) : (
        <>
          <circle cx="20" cy="20" r="8" fill="#ffd447" stroke="#4a3428" strokeWidth="2" />
          <path d="M20 4 V8 M20 32 V36 M4 20 H8 M32 20 H36 M8 8 L11 11 M29 29 L32 32 M32 8 L29 11 M11 29 L8 32" stroke="#f0a202" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
