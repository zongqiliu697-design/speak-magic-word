import type { MonsterKind } from '../data/stages'

const art = import.meta.glob('./cast/*.png', { eager: true, import: 'default' }) as Record<string, string>

function cast(name: string): string {
  const src = art[`./cast/${name}.png`]
  if (!src) throw new Error(`missing cast art: ${name}`)
  return src
}

const WIZARD = {
  idle: cast('wizard-idle'),
  cast: cast('wizard-cast'),
  hurt: cast('wizard-hurt'),
  win: cast('wizard-cast'),
} as const

const CRANE = cast('crane')

const MONSTERS: Record<MonsterKind, string> = {
  puff: cast('puff'),
  cater: cast('cater'),
  mudfrog: cast('mudfrog'),
  treant: cast('treant'),
  crab: cast('crab'),
  starfish: cast('starfish'),
  jelly: cast('jelly'),
  shellknight: cast('shellknight'),
  gumdrop: cast('gumdrop'),
  lolly: cast('lolly'),
  cupcake: cast('cupcake'),
  cakeking: cast('cakeking'),
  starbit: cast('starbit'),
  moonbun: cast('moonbun'),
  comet: cast('comet'),
  galadragon: cast('galadragon'),
  bamboo: cast('bamboo'),
  goose: cast('goose'),
  melon: cast('melon'),
  lion: cast('lion'),
  reed: cast('reed'),
  fishlet: cast('fishlet'),
  drum: cast('drum'),
  windearl: cast('windearl'),
  flowerlamp: cast('flowerlamp'),
  sugar: cast('sugar'),
  hydrangea: cast('hydrangea'),
  gatekeeper: cast('gatekeeper'),
  beidou: cast('beidou'),
  moonboat: cast('moonboat'),
  cloudling: cast('cloudling'),
  starofficial: cast('starofficial'),
}

const INK = '#5c4638'

export function Wizard({ mood = 'idle' }: { mood?: 'idle' | 'cast' | 'hurt' | 'win' }) {
  return <img src={WIZARD[mood]} alt="诸葛亮" draggable={false} className="h-full w-full object-contain select-none" />
}

export function Owl({ mood = 'idle' }: { mood?: 'idle' | 'cheer' | 'think' | 'oops' }) {
  const tilt = mood === 'oops' ? 8 : mood === 'cheer' ? -6 : mood === 'think' ? -3 : 0
  return (
    <img
      src={CRANE}
      alt="小鹤"
      draggable={false}
      className="h-full w-full object-contain select-none"
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined, transformOrigin: '50% 72%' }}
    />
  )
}

export function Monster({ kind, mood = 'idle' }: { kind: MonsterKind; mood?: 'idle' | 'hit' | 'attack' | 'down' }) {
  const motion = mood === 'hit' ? 'hit-slam' : mood === 'down' ? 'monster-down' : mood === 'attack' ? '' : 'bob'
  return (
    <div className={`relative h-full w-full ${motion}`}>
      <img src={MONSTERS[kind]} alt="" draggable={false} className="h-full w-full object-contain select-none" />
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
