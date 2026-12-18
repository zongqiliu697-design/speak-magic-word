import type { ReactNode } from 'react'
import type { MonsterKind } from '../data/stages'

const INK = '#5c4638'

function Paints({ id, light, deep, skin = '#ffd4b8' }: { id: string; light: string; deep: string; skin?: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fff" />
        <stop offset="28%" stopColor={light} />
        <stop offset="100%" stopColor={deep} />
      </linearGradient>
      <radialGradient id={`${id}-skin`} cx="34%" cy="30%" r="72%">
        <stop offset="0%" stopColor="#fff8f2" />
        <stop offset="55%" stopColor={skin} />
        <stop offset="100%" stopColor="#efaa86" />
      </radialGradient>
    </defs>
  )
}

function Ground({ y = 198, rx = 48 }: { y?: number; rx?: number }) {
  return <ellipse cx="100" cy={y} rx={rx} ry="7" fill="#5c463826" />
}

export function KidFace({
  x,
  y,
  s = 1,
  look = 'open',
}: {
  x: number
  y: number
  s?: number
  look?: 'open' | 'down' | 'joy'
}) {
  const g = 17 * s
  if (look !== 'open') {
    const bend = look === 'joy' ? -8 * s : 8 * s
    return (
      <g>
        <path d={`M${x - g - 8 * s} ${y} q ${9 * s} ${bend} ${18 * s} 0`} fill="none" stroke={INK} strokeWidth={3.2 * s} strokeLinecap="round" />
        <path d={`M${x + g - 10 * s} ${y} q ${9 * s} ${bend} ${18 * s} 0`} fill="none" stroke={INK} strokeWidth={3.2 * s} strokeLinecap="round" />
        <ellipse cx={x - g - 2 * s} cy={y + 10 * s} rx={5.5 * s} ry={3.4 * s} fill="#ff8fb3" />
        <ellipse cx={x + g + 2 * s} cy={y + 10 * s} rx={5.5 * s} ry={3.4 * s} fill="#ff8fb3" />
        <path d={`M${x - 8 * s} ${y + 16 * s} Q ${x} ${y + (look === 'joy' ? 28 : 22) * s} ${x + 8 * s} ${y + 16 * s}`} fill="#ff8b96" stroke={INK} strokeWidth={2 * s} />
      </g>
    )
  }
  return (
    <g>
      <ellipse cx={x - g} cy={y} rx={9.2 * s} ry={13 * s} fill="#fff" stroke={INK} strokeWidth={2.5 * s} />
      <ellipse cx={x + g} cy={y} rx={9.2 * s} ry={13 * s} fill="#fff" stroke={INK} strokeWidth={2.5 * s} />
      <ellipse cx={x - g + 0.4 * s} cy={y + 1.2 * s} rx={5.4 * s} ry={7.4 * s} fill="#6a4bb8" />
      <ellipse cx={x + g + 0.4 * s} cy={y + 1.2 * s} rx={5.4 * s} ry={7.4 * s} fill="#6a4bb8" />
      <ellipse cx={x - g + 0.6 * s} cy={y + 2 * s} rx={2.7 * s} ry={3.6 * s} fill="#24183a" />
      <ellipse cx={x + g + 0.6 * s} cy={y + 2 * s} rx={2.7 * s} ry={3.6 * s} fill="#24183a" />
      <circle cx={x - g - 2.2 * s} cy={y - 4 * s} r={2.6 * s} fill="#fff" />
      <circle cx={x + g - 2.2 * s} cy={y - 4 * s} r={2.6 * s} fill="#fff" />
      <path d={`M${x - g + 2.4 * s} ${y + 0.5 * s} l${1.3 * s} ${2.2 * s} h${2.4 * s} l${-1.9 * s} ${1.4 * s} l${0.7 * s} ${2.2 * s} l${-2.4 * s} ${-1.5 * s} l${-2.4 * s} ${1.5 * s} l${0.7 * s} ${-2.2 * s} l${-1.9 * s} ${-1.4 * s} h${2.4 * s} z`} fill="#fff" />
      <path d={`M${x + g + 2.4 * s} ${y + 0.5 * s} l${1.3 * s} ${2.2 * s} h${2.4 * s} l${-1.9 * s} ${1.4 * s} l${0.7 * s} ${2.2 * s} l${-2.4 * s} ${-1.5 * s} l${-2.4 * s} ${1.5 * s} l${0.7 * s} ${-2.2 * s} l${-1.9 * s} ${-1.4 * s} h${2.4 * s} z`} fill="#fff" />
      <ellipse cx={x} cy={y + 12 * s} rx={3.2 * s} ry={2.2 * s} fill="#efaa86" />
      <circle cx={x - g - 1 * s} cy={y + 14 * s} r={5.2 * s} fill="#ff8fb3" />
      <circle cx={x + g + 1 * s} cy={y + 14 * s} r={5.2 * s} fill="#ff8fb3" />
      <path d={`M${x - 11 * s} ${y + 18 * s} Q ${x} ${y + 30 * s} ${x + 11 * s} ${y + 18 * s}`} fill="#ff8b96" stroke={INK} strokeWidth={2.1 * s} />
      <ellipse cx={x} cy={y + 22 * s} rx={4 * s} ry={2.4 * s} fill="#ff5d73" />
    </g>
  )
}

function Pinwheel() {
  const colors = ['#fffdf8', '#7ee0c8', '#ffd447', '#ff8fb3']
  return (
    <g>
      {colors.map((fill, index) => (
        <ellipse key={fill} cx="0" cy="-26" rx="9" ry="16" fill={fill} stroke={INK} strokeWidth="1.5" transform={`rotate(${index * 90})`} />
      ))}
      <circle r="9" fill="#e2c36a" stroke={INK} strokeWidth="1.8" />
      <circle r="3.2" fill="#fff" />
    </g>
  )
}

export function WizardArt({ mood }: { mood: 'idle' | 'cast' | 'hurt' | 'win' }) {
  const cast = mood === 'cast' || mood === 'win'
  const look = mood === 'hurt' ? 'down' : mood === 'win' ? 'joy' : 'open'
  return (
    <g>
      <Paints id="zhuge" light="#8ef0d4" deep="#14967f" />
      <ellipse cx="100" cy="236" rx="62" ry="8" fill="#5c463826" />
      <path d="M46 158 C 18 186 28 214 62 220 H 138 C 172 214 182 186 154 158 C 140 176 122 186 100 186 C 78 186 60 176 46 158 Z" fill="#0e6d60" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="72" cy="224" rx="22" ry="13" fill="#ffd447" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="128" cy="224" rx="22" ry="13" fill="#ffd447" stroke={INK} strokeWidth="2.4" />
      <path d="M64 188 H86 V220 H64 Z" fill="#fffdf8" stroke={INK} strokeWidth="2.2" />
      <path d="M114 188 H136 V220 H114 Z" fill="#fffdf8" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="168" rx="54" ry="46" fill="url(#zhuge)" stroke={INK} strokeWidth="3" />
      <ellipse cx="100" cy="176" rx="28" ry="24" fill="#fffdf8" stroke={INK} strokeWidth="2" />
      <path d="M100 160 l4 8 h9 l-7 5 3 9-9-6-9 6 3-9-7-5 h9 z" fill="#ffd447" stroke={INK} strokeWidth="1.4" />
      <path d="M62 146 Q 100 128 138 146 Q 124 156 100 152 Q 76 156 62 146 Z" fill="#ff8b6a" stroke={INK} strokeWidth="2.2" />
      <path d="M58 150 Q 28 168 36 196" fill="none" stroke="#14967f" strokeWidth="16" strokeLinecap="round" />
      <path d="M58 150 Q 28 168 36 196" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="34" cy="198" r="12" fill="url(#zhuge-skin)" stroke={INK} strokeWidth="2.2" />
      <path d={cast ? 'M142 142 Q 176 96 168 62' : 'M142 150 Q 158 162 150 176'} fill="none" stroke="#14967f" strokeWidth="16" strokeLinecap="round" />
      <path d={cast ? 'M142 142 Q 176 96 168 62' : 'M142 150 Q 158 162 150 176'} fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx={cast ? 168 : 150} cy={cast ? 58 : 176} r="12" fill="url(#zhuge-skin)" stroke={INK} strokeWidth="2.2" />
      <g transform={cast ? 'translate(168 52) rotate(-18)' : 'translate(146 174) rotate(24)'}>
        <g className={cast ? 'fan-cast' : 'fan-idle'}>
          <Pinwheel />
        </g>
      </g>
      {cast ? (
        <g className="wind-puff" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round">
          <path d="M178 34 Q 198 22 188 8" />
          <path d="M184 52 Q 208 44 198 26" />
        </g>
      ) : null}
      <circle cx="100" cy="96" r="52" fill="url(#zhuge-skin)" stroke={INK} strokeWidth="3" />
      <ellipse cx="78" cy="82" rx="16" ry="10" fill="#fff" opacity="0.55" />
      <path d="M58 96 C 62 58 138 58 142 96 C 128 78 112 70 100 70 C 88 70 72 78 58 96 Z" fill="#2a211c" />
      <ellipse cx="78" cy="92" rx="10" ry="12" fill="#2a211c" />
      <ellipse cx="122" cy="92" rx="10" ry="12" fill="#2a211c" />
      <ellipse cx="100" cy="58" rx="40" ry="22" fill="#fffdf8" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="46" rx="24" ry="16" fill="#14967f" stroke={INK} strokeWidth="2.2" />
      <circle cx="100" cy="34" r="9" fill="#2fbf9a" stroke={INK} strokeWidth="2" />
      <circle cx="97" cy="31" r="2.4" fill="#fff" />
      <ellipse cx="62" cy="78" rx="12" ry="16" fill="#fffdf8" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="138" cy="78" rx="12" ry="16" fill="#fffdf8" stroke={INK} strokeWidth="2.2" />
      <KidFace x={100} y={108} s={0.96} look={look} />
    </g>
  )
}

function face(x: number, y: number, s: number, down: boolean) {
  return <KidFace x={x} y={y} s={s} look={down ? 'down' : 'open'} />
}

function BookBoy({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="boy" light="#9fd4ff" deep="#3d8fd8" />
      <Ground />
      <ellipse cx="100" cy="168" rx="46" ry="36" fill="url(#boy)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="176" rx="22" ry="16" fill="#fffdf8" />
      <path d="M86 164 H114 L108 186 H92 Z" fill="#ff8b6a" />
      <ellipse cx="72" cy="190" rx="18" ry="10" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="128" cy="190" rx="18" ry="10" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <circle cx="46" cy="150" r="16" fill="#d4534c" stroke={INK} strokeWidth="2.2" />
      <path d="M46 140 V160 M36 150 H56" stroke="#fff6e6" strokeWidth="2" />
      <rect x="34" y="146" width="12" height="18" rx="2" fill="#fffdf8" />
      <rect x="48" y="146" width="12" height="18" rx="2" fill="#fffdf8" />
      <circle cx="100" cy="96" r="40" fill="url(#boy-skin)" stroke={INK} strokeWidth="2.6" />
      <circle cx="100" cy="62" r="14" fill="#2a211c" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="56" r="5" fill="#ffd447" />
      <path d="M68 92 Q 100 70 132 92" fill="#2a211c" />
      {face(100, 104, 0.86, down)}
    </g>
  )
}

function Peach({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="peach" light="#ffb7c8" deep="#ff6d8a" />
      <Ground y={196} />
      <ellipse cx="74" cy="186" rx="16" ry="9" fill="#ff8fb0" stroke={INK} strokeWidth="2" />
      <ellipse cx="126" cy="186" rx="16" ry="9" fill="#ff8fb0" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="124" r="52" fill="url(#peach)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="78" cy="104" rx="16" ry="10" fill="#fff" opacity="0.4" />
      <path d="M100 74 V 40" stroke="#2f9d56" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="124" cy="52" rx="28" ry="14" fill="#43c56e" stroke={INK} strokeWidth="2.2" transform="rotate(-28 124 52)" />
      <path d="M112 46 Q 124 40 132 48" fill="none" stroke="#1f8a4a" strokeWidth="1.6" />
      <circle cx="58" cy="132" r="10" fill="url(#peach)" stroke={INK} strokeWidth="2" />
      <circle cx="142" cy="132" r="10" fill="url(#peach)" stroke={INK} strokeWidth="2" />
      {face(100, 128, 0.9, down)}
    </g>
  )
}

function Koi({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="koi" light="#ffb15a" deep="#ff7a2f" />
      <ellipse cx="100" cy="196" rx="50" ry="8" fill="#8fd4ff66" />
      <path d="M100 168 C 70 176 48 150 62 128 C 78 146 90 150 100 146 C 110 150 122 146 138 128 C 152 150 130 176 100 168 Z" fill="#ff9a45" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="112" rx="48" ry="44" fill="url(#koi)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="124" rx="28" ry="24" fill="#fff1dc" />
      <ellipse cx="62" cy="112" rx="18" ry="12" fill="#ffb067" stroke={INK} strokeWidth="2" />
      <ellipse cx="138" cy="112" rx="18" ry="12" fill="#ffb067" stroke={INK} strokeWidth="2" />
      <circle cx="78" cy="96" r="7" fill="#fff" opacity="0.8" />
      <circle cx="118" cy="132" r="6" fill="#fff" opacity="0.75" />
      {face(100, 108, 0.78, down)}
    </g>
  )
}

function PineElder({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="pine" light="#d7a36a" deep="#8a5a32" />
      <Ground rx={52} />
      <ellipse cx="72" cy="188" rx="16" ry="8" fill="#6b4428" stroke={INK} strokeWidth="2" />
      <ellipse cx="128" cy="188" rx="16" ry="8" fill="#6b4428" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="132" r="48" fill="url(#pine)" stroke={INK} strokeWidth="2.6" />
      <path d="M70 118 Q 100 150 130 118" fill="none" stroke="#6b4428" strokeWidth="3" opacity="0.45" />
      <path d="M100 78 L 70 108 H 130 Z" fill="#2f9d56" stroke={INK} strokeWidth="2.2" />
      <path d="M100 58 L 78 90 H 122 Z" fill="#43c56e" stroke={INK} strokeWidth="2.2" />
      <path d="M100 40 L 86 68 H 114 Z" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <circle cx="52" cy="124" r="10" fill="#8a5a32" stroke={INK} strokeWidth="2" />
      <circle cx="148" cy="124" r="10" fill="#8a5a32" stroke={INK} strokeWidth="2" />
      {face(100, 136, 0.82, down)}
    </g>
  )
}

function Bamboo({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="bamboo" light="#c6f59a" deep="#2f9d4a" />
      <Ground />
      <path d="M70 186 L 100 46 L 130 186 Z" fill="url(#bamboo)" stroke={INK} strokeWidth="2.6" />
      <path d="M78 120 H 122 M 74 150 H 126" stroke="#1f7a38" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 70 C 70 50 48 64 40 40 C 72 48 88 62 100 78 Z" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <path d="M100 78 C 132 52 160 66 168 40 C 136 52 118 68 100 84 Z" fill="#43c56e" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="118" rx="16" ry="22" fill="#eaffd4" opacity="0.45" />
      {face(100, 124, 0.7, down)}
    </g>
  )
}

function Goose({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="goose" light="#ffffff" deep="#efe8dc" />
      <Ground rx={54} />
      <ellipse cx="68" cy="186" rx="18" ry="8" fill="#f08a24" stroke={INK} strokeWidth="2" />
      <ellipse cx="132" cy="186" rx="18" ry="8" fill="#f08a24" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="132" rx="52" ry="46" fill="url(#goose)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="146" rx="24" ry="16" fill="#fff" />
      <ellipse cx="58" cy="124" rx="16" ry="12" fill="#fff" stroke={INK} strokeWidth="2" />
      <ellipse cx="142" cy="124" rx="16" ry="12" fill="#fff" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="108" rx="22" ry="16" fill="#f08a24" stroke={INK} strokeWidth="2.3" />
      <path d="M86 108 Q 100 120 114 108" fill="#e23b4a" />
      <circle cx="100" cy="78" r="8" fill="#e23b4a" stroke={INK} strokeWidth="1.8" />
      <path d="M84 92 H 116" stroke="#e23b4a" strokeWidth="4" strokeLinecap="round" />
      {face(100, 128, 0.72, down)}
    </g>
  )
}

function Melon({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="melon" light="#d4f5a8" deep="#3cbe55" />
      <Ground />
      <ellipse cx="74" cy="186" rx="14" ry="8" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <ellipse cx="126" cy="186" rx="14" ry="8" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <rect x="68" y="70" width="64" height="112" rx="32" fill="url(#melon)" stroke={INK} strokeWidth="2.6" />
      <path d="M84 86 V 166 M 100 78 V 172 M 116 86 V 166" stroke="#1f7a38" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <circle cx="52" cy="120" r="10" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <circle cx="148" cy="120" r="10" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="58" rx="16" ry="10" fill="#ffd86a" stroke={INK} strokeWidth="2" />
      <path d="M100 58 C 118 36 132 40 124 54 Z" fill="#43c56e" stroke={INK} strokeWidth="1.8" />
      {face(100, 118, 0.78, down)}
    </g>
  )
}

function Lion({ down }: { down: boolean }) {
  const curls = [
    [62, 78],
    [86, 58],
    [118, 54],
    [146, 74],
    [154, 104],
    [48, 108],
  ]
  return (
    <g>
      <Paints id="lion" light="#f4ead2" deep="#d9c8a4" skin="#f0d2b4" />
      <Ground rx={58} />
      <ellipse cx="78" cy="186" rx="26" ry="14" fill="#e7d8bc" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="128" cy="186" rx="26" ry="14" fill="#e7d8bc" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="104" cy="140" rx="48" ry="40" fill="url(#lion)" stroke={INK} strokeWidth="2.6" />
      {curls.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="16" fill="#efe2c4" stroke={INK} strokeWidth="2" />
      ))}
      <circle cx="104" cy="108" r="30" fill="url(#lion-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M88 78 Q 104 62 120 78" fill="none" stroke="#e23b4a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="156" cy="156" r="16" fill="#e23b4a" stroke={INK} strokeWidth="2.2" />
      <path d="M156 146 V 166 M 146 156 H 166" stroke="#ffd447" strokeWidth="3" strokeLinecap="round" />
      {face(104, 112, 0.72, down)}
    </g>
  )
}

function StrawBoat({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="boat" light="#f6e2bc" deep="#e0b15a" />
      <path d="M20 176 Q 100 206 180 176" fill="none" stroke="#7ec8f0" strokeWidth="10" strokeLinecap="round" />
      <path d="M36 150 Q 100 186 164 150 L 150 168 H 50 Z" fill="url(#boat)" stroke={INK} strokeWidth="2.6" />
      <path d="M48 150 H 152" stroke="#c9854a" strokeWidth="3" />
      <path d="M100 150 V 46" stroke="#8d5a32" strokeWidth="6" strokeLinecap="round" />
      <path d="M100 52 L 156 132 H 100 Z" fill="#fffdf8" stroke={INK} strokeWidth="2.4" />
      <path d="M108 78 H 140" stroke="#e25b55" strokeWidth="4" strokeLinecap="round" />
      {face(124, 108, 0.62, down)}
      <circle cx="70" cy="142" r="8" fill="#e2c36a" stroke={INK} strokeWidth="1.6" />
    </g>
  )
}

function Kite({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="kite" light="#ffd0dc" deep="#f26d86" />
      <path className="ribbon" d="M92 150 Q 70 176 48 196" fill="none" stroke="#ffd447" strokeWidth="6" strokeLinecap="round" />
      <path className="ribbon" d="M108 150 Q 132 178 156 198" fill="none" stroke="#8fd4ff" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="100" cy="118" rx="34" ry="30" fill="url(#kite)" stroke={INK} strokeWidth="2.5" />
      <path d="M100 78 L 168 118 L 100 132 L 32 118 Z" fill="#ffb7c8" stroke={INK} strokeWidth="2.4" />
      <path d="M100 86 L 150 118 L 100 126 L 50 118 Z" fill="#fff" opacity="0.35" />
      <circle cx="32" cy="118" r="8" fill="#ffd447" stroke={INK} strokeWidth="1.8" />
      <circle cx="168" cy="118" r="8" fill="#ffd447" stroke={INK} strokeWidth="1.8" />
      {face(100, 112, 0.7, down)}
    </g>
  )
}

function RiverWind({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="wind" light="#ffffff" deep="#b7e6fb" />
      <path d="M150 150 C 120 170 70 160 60 120 C 20 130 24 70 78 78 C 70 40 130 36 146 78 C 186 70 196 130 150 150 Z" fill="url(#wind)" stroke={INK} strokeWidth="2.6" />
      <path d="M70 110 Q 100 80 140 112" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <circle cx="48" cy="132" r="16" fill="#e7f7ff" stroke={INK} strokeWidth="2" />
      <circle cx="160" cy="88" r="14" fill="#e7f7ff" stroke={INK} strokeWidth="2" />
      {face(108, 112, 0.78, down)}
    </g>
  )
}

function Officer({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="guard" light="#d7fff4" deep="#2f9d86" />
      <Ground />
      <ellipse cx="74" cy="188" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="126" cy="188" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="142" rx="46" ry="40" fill="url(#guard)" stroke={INK} strokeWidth="2.6" />
      <circle cx="100" cy="150" r="22" fill="#fffdf8" stroke={INK} strokeWidth="2" />
      <path d="M100 136 l3 7 h7 l-6 4 2 7-6-4-6 4 2-7-6-4 h7 z" fill="#ffd447" stroke={INK} strokeWidth="1.2" />
      <circle cx="40" cy="132" r="22" fill="#f4efe4" stroke={INK} strokeWidth="2.3" />
      <circle cx="40" cy="132" r="10" fill="#ff8b6a" />
      <circle cx="100" cy="84" r="32" fill="url(#guard-skin)" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="100" cy="64" rx="28" ry="12" fill="#fffdf8" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="52" r="8" fill="#2f9d86" stroke={INK} strokeWidth="1.8" />
      {face(100, 90, 0.72, down)}
    </g>
  )
}

function RedLantern({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="lantern" light="#ff7a78" deep="#e23b4a" />
      <Ground y={200} rx={36} />
      <ellipse cx="78" cy="188" rx="14" ry="8" fill="#c9854a" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="188" rx="14" ry="8" fill="#c9854a" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="118" rx="52" ry="58" fill="url(#lantern)" stroke={INK} strokeWidth="2.6" />
      <rect x="70" y="58" width="60" height="14" rx="6" fill="#e2c36a" stroke={INK} strokeWidth="2.2" />
      <rect x="78" y="164" width="44" height="12" rx="5" fill="#e2c36a" stroke={INK} strokeWidth="2" />
      <path className="ribbon" d="M100 176 Q 92 194 104 206" fill="none" stroke="#e23b4a" strokeWidth="4" strokeLinecap="round" />
      <path d="M78 90 V 150 M 122 90 V 150" stroke="#ffd0c8" strokeWidth="3" opacity="0.8" />
      {face(100, 116, 0.8, down)}
    </g>
  )
}

function SilkDancer({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="silk" light="#ffd0e4" deep="#f08ab4" />
      <Ground />
      <path className="ribbon" d="M70 70 Q 24 40 36 16" fill="none" stroke="#ff5d8f" strokeWidth="8" strokeLinecap="round" />
      <path className="ribbon" d="M130 70 Q 176 36 164 12" fill="none" stroke="#8b78e8" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="78" cy="186" rx="14" ry="8" fill="#f4a3c2" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="186" rx="14" ry="8" fill="#f4a3c2" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="132" rx="40" ry="46" fill="url(#silk)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="150" rx="16" ry="20" fill="#fff5f8" />
      <circle cx="100" cy="78" r="28" fill="url(#silk-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M76 74 Q 100 48 124 74" fill="#3a2a24" />
      <circle cx="124" cy="58" r="8" fill="#ff8fab" stroke={INK} strokeWidth="1.6" />
      {face(100, 84, 0.7, down)}
    </g>
  )
}

function SkyLantern({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="sky" light="#ffe7a8" deep="#f0b84a" />
      <ellipse cx="100" cy="78" rx="58" ry="52" fill="url(#sky)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="82" cy="62" rx="16" ry="10" fill="#fff" opacity="0.45" />
      <path d="M78 126 H 122 L 114 148 H 86 Z" fill="#c9854a" stroke={INK} strokeWidth="2.2" />
      <rect x="82" y="148" width="36" height="28" rx="8" fill="#fff6e0" stroke={INK} strokeWidth="2.2" />
      <path d="M100 126 Q 108 112 100 100 Q 92 112 100 126 Z" fill="#ff8a3d" />
      {face(100, 160, 0.55, down)}
    </g>
  )
}

function LampOfficial({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="official" light="#ff8d86" deep="#d44545" />
      <Ground />
      <ellipse cx="78" cy="190" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="190" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="150" rx="48" ry="36" fill="url(#official)" stroke={INK} strokeWidth="2.6" />
      <path d="M88 138 H 112 L 106 168 H 94 Z" fill="#f0d48a" />
      <circle cx="100" cy="108" r="28" fill="url(#official-skin)" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="100" cy="78" rx="40" ry="28" fill="#e23b4a" stroke={INK} strokeWidth="2.4" />
      <rect x="78" y="58" width="44" height="12" rx="4" fill="#e2c36a" stroke={INK} strokeWidth="2" />
      <path d="M100 58 V 40" stroke="#c9854a" strokeWidth="3" />
      {face(100, 112, 0.66, down)}
    </g>
  )
}

function StarChild({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="star" light="#ffe9a0" deep="#f0c14a" />
      <Ground />
      <ellipse cx="78" cy="190" rx="14" ry="8" fill="#6a4bb8" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="190" rx="14" ry="8" fill="#6a4bb8" stroke={INK} strokeWidth="2" />
      <path d="M100 28 L 122 84 L 182 90 L 136 128 L 150 186 L 100 154 L 50 186 L 64 128 L 18 90 L 78 84 Z" fill="url(#star)" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="100" cy="112" r="28" fill="#fff8dc" stroke={INK} strokeWidth="2" />
      {face(100, 114, 0.7, down)}
    </g>
  )
}

function JadeRabbit({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="rabbit" light="#ffffff" deep="#f6eee6" />
      <Ground />
      <ellipse cx="70" cy="188" rx="22" ry="10" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="132" cy="188" rx="22" ry="10" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="136" rx="52" ry="46" fill="url(#rabbit)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="46" cy="118" rx="16" ry="28" fill="#fff" stroke={INK} strokeWidth="2.3" transform="rotate(-40 46 118)" />
      <ellipse cx="154" cy="118" rx="16" ry="28" fill="#fff" stroke={INK} strokeWidth="2.3" transform="rotate(40 154 118)" />
      <ellipse cx="44" cy="122" rx="7" ry="14" fill="#ffd0e0" transform="rotate(-40 44 122)" />
      <ellipse cx="156" cy="122" rx="7" ry="14" fill="#ffd0e0" transform="rotate(40 156 122)" />
      <circle cx="148" cy="156" r="14" fill="#ffe27a" stroke={INK} strokeWidth="2" />
      <path d="M148 148 V 164 M 140 156 H 156" stroke="#e2c36a" strokeWidth="2" />
      {face(100, 132, 0.86, down)}
    </g>
  )
}

function Comet({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="comet" light="#fff1b0" deep="#ffb703" />
      <ellipse cx="46" cy="132" rx="28" ry="14" fill="#ff8a3d" />
      <ellipse cx="70" cy="124" rx="22" ry="12" fill="#ffd447" />
      <ellipse cx="92" cy="118" rx="16" ry="10" fill="#fff6c8" />
      <path d="M124 40 L 146 96 L 206 104 L 156 132 L 168 186 L 124 150 L 80 186 L 92 132 L 42 104 L 102 96 Z" fill="url(#comet)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {face(124, 118, 0.72, down)}
    </g>
  )
}

function Dragon({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="dragon" light="#b6f3cf" deep="#2f9d56" />
      <Ground rx={40} />
      <path d="M40 150 C 30 80 90 40 140 70 C 180 96 170 150 130 160 C 100 168 70 150 78 124" fill="none" stroke="#7ee2a0" strokeWidth="28" strokeLinecap="round" />
      <path d="M40 150 C 30 80 90 40 140 70 C 180 96 170 150 130 160 C 100 168 70 150 78 124" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="132" cy="78" r="32" fill="#8ee7b0" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="150" cy="86" rx="14" ry="10" fill="#eaffd8" stroke={INK} strokeWidth="2" />
      <circle cx="156" cy="84" r="2" fill="#2f9d56" />
      <circle cx="148" cy="90" r="2" fill="#2f9d56" />
      <path d="M118 52 L 128 28 L 136 54 Z" fill="#ffd86a" stroke={INK} strokeWidth="2" />
      <path d="M140 50 L 156 24 L 158 54 Z" fill="#ffd86a" stroke={INK} strokeWidth="2" />
      <circle cx="78" cy="124" r="10" fill="#fff" stroke={INK} strokeWidth="2" />
      {face(128, 74, 0.62, down)}
    </g>
  )
}

function Reed({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="reed" light="#fff6e0" deep="#f0d48a" />
      <Ground rx={28} />
      <path d="M100 196 V 108" stroke="#3cbe6a" strokeWidth="12" strokeLinecap="round" />
      <path d="M100 150 C 64 140 52 168 78 176" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="78" r="40" fill="url(#reed)" stroke={INK} strokeWidth="2.5" />
      <circle cx="78" cy="66" r="14" fill="#fff" opacity="0.7" />
      <circle cx="124" cy="70" r="12" fill="#fff" opacity="0.65" />
      <circle cx="100" cy="52" r="10" fill="#fff" opacity="0.8" />
      {face(100, 82, 0.7, down)}
    </g>
  )
}

function Fishlet({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="fishlet" light="#c8ecff" deep="#2f8fd0" />
      <ellipse cx="100" cy="196" rx="40" ry="8" fill="#8fd4ff55" />
      <path d="M100 170 C 78 178 62 156 74 142 H 126 C 138 156 122 178 100 170 Z" fill="#7ec8f0" stroke={INK} strokeWidth="2.2" />
      <circle cx="100" cy="108" r="48" fill="url(#fishlet)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="124" rx="22" ry="14" fill="#fff" />
      <ellipse cx="58" cy="108" rx="16" ry="12" fill="#9fd4ee" stroke={INK} strokeWidth="2" />
      <ellipse cx="142" cy="108" rx="16" ry="12" fill="#9fd4ee" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="132" rx="10" ry="6" fill="#ff8fb3" />
      {face(100, 108, 0.72, down)}
    </g>
  )
}

function Drum({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="drum" light="#ff7a76" deep="#d23b42" />
      <Ground />
      <ellipse cx="72" cy="188" rx="16" ry="8" fill="#c9854a" stroke={INK} strokeWidth="2" />
      <ellipse cx="128" cy="188" rx="16" ry="8" fill="#c9854a" stroke={INK} strokeWidth="2" />
      <path d="M52 150 L 36 96" stroke="#c9854a" strokeWidth="6" strokeLinecap="round" />
      <path d="M148 150 L 164 96" stroke="#c9854a" strokeWidth="6" strokeLinecap="round" />
      <circle cx="32" cy="90" r="10" fill="#f4efe4" stroke={INK} strokeWidth="2" />
      <circle cx="168" cy="90" r="10" fill="#f4efe4" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="142" rx="52" ry="40" fill="url(#drum)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="108" rx="46" ry="16" fill="#f6e2b0" stroke={INK} strokeWidth="2.3" />
      {face(100, 112, 0.62, down)}
    </g>
  )
}

function WindEarl({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="earl" light="#ffffff" deep="#9fd4ee" />
      <Ground rx={50} />
      <path d="M28 150 Q 8 110 36 92" fill="none" stroke="#d4f1ff" strokeWidth="14" strokeLinecap="round" />
      <path d="M172 150 Q 194 108 164 90" fill="none" stroke="#d4f1ff" strokeWidth="14" strokeLinecap="round" />
      <ellipse cx="100" cy="150" rx="50" ry="36" fill="url(#earl)" stroke={INK} strokeWidth="2.6" />
      <path d="M62 156 Q 100 188 138 156" fill="#e7f7ff" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="96" r="36" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path d="M64 92 Q 78 70 96 88" fill="#e7f7ff" stroke={INK} strokeWidth="2" />
      <path d="M136 92 Q 122 70 104 88" fill="#e7f7ff" stroke={INK} strokeWidth="2" />
      <path d="M86 62 Q 100 46 114 62" fill="none" stroke="#ffd447" strokeWidth="4" strokeLinecap="round" />
      {face(100, 102, 0.74, down)}
    </g>
  )
}

function FlowerLamp({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="lotus" light="#ffd0e4" deep="#f070a0" />
      <Ground rx={30} />
      <path d="M100 196 V 150" stroke="#8d5a32" strokeWidth="6" />
      <path d="M100 150 L 48 118 L 70 86 Z" fill="#ffb7cf" stroke={INK} strokeWidth="2" />
      <path d="M100 150 L 152 118 L 130 86 Z" fill="#ff8eb8" stroke={INK} strokeWidth="2" />
      <path d="M100 150 L 78 70 L 122 70 Z" fill="url(#lotus)" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="78" rx="22" ry="28" fill="#fff6c8" stroke={INK} strokeWidth="2.2" />
      <path d="M100 50 Q 108 36 100 28 Q 92 36 100 50 Z" fill="#ff8a3d" />
      {face(100, 82, 0.55, down)}
    </g>
  )
}

function Sugar({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="sugar" light="#ffe7b8" deep="#f0a03a" />
      <Ground rx={18} />
      <path d="M100 198 V 168" stroke="#c9854a" strokeWidth="8" strokeLinecap="round" />
      <circle cx="100" cy="118" r="46" fill="url(#sugar)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="72" cy="78" rx="16" ry="22" fill="#ffd089" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="128" cy="78" rx="16" ry="22" fill="#ffd089" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="72" cy="82" rx="7" ry="12" fill="#fff" opacity="0.45" />
      <path d="M78 70 Q 100 56 122 70" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      <circle cx="58" cy="130" r="10" fill="#ffd089" stroke={INK} strokeWidth="2" />
      <circle cx="142" cy="130" r="10" fill="#ffd089" stroke={INK} strokeWidth="2" />
      {face(100, 118, 0.74, down)}
    </g>
  )
}

function Hydrangea({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="ball" light="#ff8fb3" deep="#e23b6a" />
      <Ground />
      <path className="ribbon" d="M70 120 V 190" stroke="#ffd447" strokeWidth="6" strokeLinecap="round" />
      <path className="ribbon" d="M130 120 V 190" stroke="#8fd4ff" strokeWidth="6" strokeLinecap="round" />
      <path className="ribbon" d="M100 132 V 198" stroke="#ff8fb3" strokeWidth="6" strokeLinecap="round" />
      <circle cx="70" cy="196" r="8" fill="#ffd447" stroke={INK} strokeWidth="1.8" />
      <circle cx="130" cy="196" r="8" fill="#8fd4ff" stroke={INK} strokeWidth="1.8" />
      <circle cx="100" cy="204" r="8" fill="#ff8fb3" stroke={INK} strokeWidth="1.8" />
      <circle cx="100" cy="96" r="52" fill="url(#ball)" stroke={INK} strokeWidth="2.6" />
      <circle cx="100" cy="96" r="34" fill="#fff0f4" stroke={INK} strokeWidth="2" />
      <path d="M78 78 H 92 M 108 78 H 122 M 100 70 V 84" stroke="#e2c36a" strokeWidth="3" strokeLinecap="round" />
      {face(100, 100, 0.72, down)}
    </g>
  )
}

function Gatekeeper({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="gate" light="#ffd0a8" deep="#e25b55" />
      <Ground />
      <ellipse cx="78" cy="190" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="190" rx="16" ry="8" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="96" cy="146" rx="42" ry="36" fill="url(#gate)" stroke={INK} strokeWidth="2.5" />
      <circle cx="148" cy="132" r="24" fill="#f4efe4" stroke={INK} strokeWidth="2.3" />
      <circle cx="148" cy="132" r="10" fill="#e23b4a" />
      <path d="M126 70 V 40 H 176 V 96 H 126 Z" fill="#e23b4a" stroke={INK} strokeWidth="2" />
      <circle cx="150" cy="68" r="10" fill="#ffd86a" stroke={INK} strokeWidth="1.6" />
      <circle cx="96" cy="92" r="30" fill="url(#gate-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M68 84 H 124 L 116 62 H 76 Z" fill="#c4473e" stroke={INK} strokeWidth="2.2" />
      <path d="M96 62 V 46" stroke="#e23b4a" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="96" cy="42" rx="10" ry="6" fill="#e23b4a" stroke={INK} strokeWidth="1.6" />
      {face(96, 98, 0.66, down)}
    </g>
  )
}

function Beidou({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="dipper" light="#fff6c8" deep="#e2c36a" />
      <ellipse cx="78" cy="118" rx="46" ry="40" fill="url(#dipper)" stroke={INK} strokeWidth="2.6" />
      <path d="M118 132 L 176 168" stroke="#ffd86a" strokeWidth="16" strokeLinecap="round" />
      <path d="M118 132 L 176 168" stroke={INK} strokeWidth="2.2" />
      <circle cx="132" cy="142" r="8" fill="#fff6c8" stroke={INK} strokeWidth="1.8" />
      <circle cx="154" cy="156" r="8" fill="#fff6c8" stroke={INK} strokeWidth="1.8" />
      <circle cx="176" cy="170" r="10" fill="#fff6c8" stroke={INK} strokeWidth="2" />
      {face(78, 114, 0.78, down)}
    </g>
  )
}

function MoonBoat({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="moonboat" light="#fff6c4" deep="#f0c14a" />
      <ellipse cx="100" cy="176" rx="70" ry="16" fill="#e7f4ff" stroke={INK} strokeWidth="2" />
      <path d="M48 150 Q 100 196 168 132 Q 120 160 48 150 Z" fill="url(#moonboat)" stroke={INK} strokeWidth="2.6" />
      <rect x="78" y="78" width="52" height="46" rx="16" fill="#fffdf8" stroke={INK} strokeWidth="2.3" />
      <path d="M88 78 Q 104 58 120 78" fill="#ffd447" stroke={INK} strokeWidth="2" />
      {face(104, 100, 0.55, down)}
    </g>
  )
}

function Cloudling({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="cloudling" light="#fffdf8" deep="#f6e2b0" />
      <Ground />
      <path d="M78 158 V 182" stroke="#e2c36a" strokeWidth="10" strokeLinecap="round" />
      <path d="M122 158 V 182" stroke="#e2c36a" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="78" cy="186" rx="14" ry="8" fill="#ffd447" stroke={INK} strokeWidth="2" />
      <ellipse cx="122" cy="186" rx="14" ry="8" fill="#ffd447" stroke={INK} strokeWidth="2" />
      <ellipse cx="62" cy="132" rx="36" ry="28" fill="#e2c36a" />
      <ellipse cx="138" cy="128" rx="36" ry="28" fill="#e2c36a" />
      <ellipse cx="100" cy="108" rx="42" ry="32" fill="#e2c36a" />
      <ellipse cx="62" cy="132" rx="30" ry="22" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="138" cy="128" rx="30" ry="22" fill="url(#cloudling)" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="104" rx="36" ry="28" fill="#fffdf8" stroke={INK} strokeWidth="2.4" />
      <path d="M78 118 H 122" stroke="#ff8fb3" strokeWidth="6" strokeLinecap="round" />
      <path d="M88 58 l3 7 h7 l-6 4 2 7-6-4-6 4 2-7-6-4 h7 z" fill="#ffd447" stroke={INK} strokeWidth="1.3" />
      {face(100, 104, 0.68, down)}
    </g>
  )
}

function StarOfficial({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="officer" light="#6a56c8" deep="#2a1860" />
      <Ground />
      <ellipse cx="76" cy="190" rx="16" ry="8" fill="#1a1038" stroke={INK} strokeWidth="2" />
      <ellipse cx="124" cy="190" rx="16" ry="8" fill="#1a1038" stroke={INK} strokeWidth="2" />
      <path d="M52 150 C 40 120 70 96 100 96 C 130 96 160 120 148 150 C 160 170 40 170 52 150 Z" fill="#241454" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="146" rx="46" ry="38" fill="url(#officer)" stroke={INK} strokeWidth="2.6" />
      <circle cx="100" cy="150" r="14" fill="#ffd86a" stroke={INK} strokeWidth="1.8" />
      <path d="M100 142 l2 5 h5 l-4 3 2 5-5-3-5 3 2-5-4-3 h5 z" fill="#fff6c8" />
      <circle cx="100" cy="92" r="30" fill="url(#officer-skin)" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="100" cy="70" rx="34" ry="16" fill="#1a1038" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="100" cy="62" rx="46" ry="8" fill="#6a56c8" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="52" r="8" fill="#ffd86a" stroke={INK} strokeWidth="1.6" />
      {face(100, 98, 0.66, down)}
    </g>
  )
}

export const MONSTER_ART: Record<MonsterKind, (down: boolean) => ReactNode> = {
  puff: (down) => <BookBoy down={down} />,
  cater: (down) => <Peach down={down} />,
  mudfrog: (down) => <Koi down={down} />,
  treant: (down) => <PineElder down={down} />,
  bamboo: (down) => <Bamboo down={down} />,
  goose: (down) => <Goose down={down} />,
  melon: (down) => <Melon down={down} />,
  lion: (down) => <Lion down={down} />,
  crab: (down) => <StrawBoat down={down} />,
  starfish: (down) => <Kite down={down} />,
  jelly: (down) => <RiverWind down={down} />,
  shellknight: (down) => <Officer down={down} />,
  reed: (down) => <Reed down={down} />,
  fishlet: (down) => <Fishlet down={down} />,
  drum: (down) => <Drum down={down} />,
  windearl: (down) => <WindEarl down={down} />,
  gumdrop: (down) => <RedLantern down={down} />,
  lolly: (down) => <SilkDancer down={down} />,
  cupcake: (down) => <SkyLantern down={down} />,
  cakeking: (down) => <LampOfficial down={down} />,
  flowerlamp: (down) => <FlowerLamp down={down} />,
  sugar: (down) => <Sugar down={down} />,
  hydrangea: (down) => <Hydrangea down={down} />,
  gatekeeper: (down) => <Gatekeeper down={down} />,
  starbit: (down) => <StarChild down={down} />,
  moonbun: (down) => <JadeRabbit down={down} />,
  comet: (down) => <Comet down={down} />,
  galadragon: (down) => <Dragon down={down} />,
  beidou: (down) => <Beidou down={down} />,
  moonboat: (down) => <MoonBoat down={down} />,
  cloudling: (down) => <Cloudling down={down} />,
  starofficial: (down) => <StarOfficial down={down} />,
}
