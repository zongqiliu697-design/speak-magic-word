import type { ComponentType } from 'react'
import { Bow, Creature, CuteFace, INK, Svg, ink } from './kit'

function Happy() {
  return (
    <Svg bg="#fff6df">
      <circle cx="60" cy="62" r="36" fill="#ffd447" {...ink} />
      <path d="M40 58 q8-12 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M64 58 q8-12 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M40 74 Q60 96 80 74" fill="#ff8b7b" {...ink} />
      <ellipse cx="34" cy="70" rx="6" ry="3" fill="#ff9eb5" />
      <ellipse cx="86" cy="70" rx="6" ry="3" fill="#ff9eb5" />
      <path d="M28 28 l8 6 M92 28 l-8 6" stroke="#ff8a3d" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Green() {
  return (
    <Svg bg="#f1fff3">
      <path d="M30 78 C28 42 92 36 94 70 C76 100 36 102 30 78 Z" fill="#3cbe6a" {...ink} />
      <ellipse cx="48" cy="60" rx="7" ry="11" fill="#fff" opacity="0.28" />
    </Svg>
  )
}

function Water() {
  return (
    <Svg bg="#e7f7ff">
      <path d="M60 18 C78 40 90 52 90 70 A30 30 0 0 1 30 70 C30 52 42 40 60 18 Z" fill="#3dbeff" {...ink} />
      <ellipse cx="48" cy="66" rx="6" ry="10" fill="#fff" opacity="0.45" />
    </Svg>
  )
}

function House() {
  return (
    <Svg bg="#fff6ea">
      <path d="M16 58 L60 24 L104 58" fill="#e23d4a" {...ink} />
      <rect x="28" y="56" width="64" height="42" fill="#fff1d2" {...ink} />
      <rect x="50" y="72" width="18" height="26" fill="#c9854a" {...ink} />
      <rect x="36" y="66" width="12" height="12" fill="#8fd4ff" {...ink} />
      <rect x="74" y="66" width="12" height="12" fill="#8fd4ff" {...ink} />
    </Svg>
  )
}

function Mouse() {
  return (
    <Creature
      bg="#f6f7fb"
      fur="#d7dbe6"
      belly="#fff"
      inner="#ffb7c8"
      ear="round"
      chibi
      extra={
        <>
          <path d="M88 90 C110 100 112 78 96 74" fill="none" stroke="#c5cad6" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="66" r="3" fill="#ff8fab" />
        </>
      }
    />
  )
}

function Train() {
  return (
    <Svg bg="#eef6ff">
      <rect x="22" y="40" width="58" height="40" rx="8" fill="#e23d4a" {...ink} />
      <rect x="30" y="48" width="22" height="16" rx="3" fill="#b9ecff" {...ink} />
      <rect x="78" y="52" width="22" height="28" rx="4" fill="#ffd447" {...ink} />
      <circle cx="36" cy="88" r="8" fill="#4a3428" />
      <circle cx="58" cy="88" r="8" fill="#4a3428" />
      <circle cx="86" cy="88" r="8" fill="#4a3428" />
      <rect x="18" y="92" width="88" height="4" rx="2" fill="#8d97a8" />
    </Svg>
  )
}

function Plane() {
  return (
    <Svg bg="#e7f6ff">
      <path d="M18 64 H70 L96 52 L104 60 L78 70 H18 Z" fill="#fff" {...ink} />
      <path d="M48 64 L30 40 H48 L70 64" fill="#8fd4ff" {...ink} />
      <path d="M48 70 L36 90 H52 L70 70" fill="#8fd4ff" {...ink} />
      <circle cx="30" cy="66" r="3" fill="#4aa3ff" />
    </Svg>
  )
}

function Bread() {
  return (
    <Svg bg="#fff6e4">
      <path d="M24 70 C24 42 96 42 96 70 V84 H24 Z" fill="#f0b15a" {...ink} />
      <path d="M24 70 H96" stroke="#e39a3c" strokeWidth="4" />
      <path d="M40 58 q6-8 12 0 M62 56 q6-8 12 0" fill="none" stroke="#c9854a" strokeWidth="2" />
    </Svg>
  )
}

function Chair() {
  return (
    <Svg bg="#f7f3ff">
      <rect x="34" y="28" width="52" height="36" rx="8" fill="#c9b6ff" {...ink} />
      <rect x="30" y="60" width="60" height="12" rx="4" fill="#a88cff" {...ink} />
      <rect x="36" y="72" width="8" height="24" rx="2" fill="#7c5cff" />
      <rect x="76" y="72" width="8" height="24" rx="2" fill="#7c5cff" />
    </Svg>
  )
}

function Table() {
  return (
    <Svg bg="#fff8ee">
      <rect x="16" y="48" width="88" height="14" rx="4" fill="#e0a15c" {...ink} />
      <rect x="28" y="62" width="8" height="32" fill="#c9854a" />
      <rect x="84" y="62" width="8" height="32" fill="#c9854a" />
      <rect x="46" y="34" width="16" height="10" rx="3" fill="#ff8fb8" />
    </Svg>
  )
}

function Clock() {
  return (
    <Svg bg="#f4f7ff">
      <circle cx="60" cy="62" r="34" fill="#fff" {...ink} />
      <circle cx="60" cy="62" r="4" fill="#ff5d73" />
      <path d="M60 62 V40" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M60 62 L76 70" stroke="#ff5d73" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 32 V36 M60 88 V92 M34 62 H38 M82 62 H86" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Cloud() {
  return (
    <Svg bg="#eef8ff">
      <ellipse cx="46" cy="70" rx="20" ry="16" fill="#fff" {...ink} />
      <ellipse cx="74" cy="68" rx="22" ry="18" fill="#fff" {...ink} />
      <ellipse cx="60" cy="56" rx="18" ry="16" fill="#f7fbff" {...ink} />
      <rect x="30" y="66" width="60" height="18" fill="#fff" />
      <CuteFace y={68} s={0.7} />
    </Svg>
  )
}

function Flower() {
  return (
    <Svg bg="#fff0f6">
      <circle cx="60" cy="40" r="12" fill="#ff8fb8" {...ink} />
      <circle cx="40" cy="54" r="12" fill="#ffb3d1" {...ink} />
      <circle cx="80" cy="54" r="12" fill="#ff7aa2" {...ink} />
      <circle cx="48" cy="74" r="12" fill="#ff9ec4" {...ink} />
      <circle cx="74" cy="74" r="12" fill="#ff8fb8" {...ink} />
      <circle cx="60" cy="58" r="10" fill="#ffd447" {...ink} />
      <rect x="56" y="84" width="8" height="20" rx="3" fill="#3cbe6a" />
    </Svg>
  )
}

function Grass() {
  return (
    <Svg bg="#f3fff1">
      <path d="M20 96 Q28 50 36 96" fill="#57c36b" {...ink} />
      <path d="M36 96 Q46 36 58 96" fill="#3cbe6a" {...ink} />
      <path d="M58 96 Q70 42 84 96" fill="#7dce4a" {...ink} />
      <path d="M78 96 Q90 56 104 96" fill="#2ea85a" {...ink} />
    </Svg>
  )
}

function Horse() {
  return (
    <Svg bg="#fff6ea">
      <ellipse cx="70" cy="78" rx="32" ry="20" fill="#c9854a" {...ink} />
      <path d="M46 70 C30 60 28 36 48 30 C58 18 78 28 74 46 C90 40 96 62 78 66 Z" fill="#e0a15c" {...ink} />
      <path d="M40 34 Q30 20 46 24" fill="#6b3a22" />
      <circle cx="58" cy="40" r="2.2" fill="#2b211c" />
      <path d="M48 78 L40 104 M62 86 L58 106 M84 86 L90 106 M98 78 L108 100" stroke="#a8743c" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Panda() {
  return (
    <Creature
      bg="#f4fff4"
      fur="#fff"
      belly="#fff"
      inner="#fff"
      ear="round"
      earColor="#2b211c"
      under={
        <>
          <ellipse cx="44" cy="54" rx="10" ry="8" fill="#2b211c" />
          <ellipse cx="76" cy="54" rx="10" ry="8" fill="#2b211c" />
        </>
      }
      extra={
        <>
          <ellipse cx="42" cy="86" rx="8" ry="10" fill="#2b211c" />
          <ellipse cx="78" cy="86" rx="8" ry="10" fill="#2b211c" />
        </>
      }
    />
  )
}

function Puppy() {
  return (
    <Creature
      bg="#fff8ee"
      fur="#f6d7a2"
      belly="#fff6e6"
      inner="#f3c99a"
      ear="floppy"
      chibi
      mouth="tongue"
      eye={9}
      extra={<Bow x={82} y={38} color="#ff7aa2" />}
    />
  )
}

function Rabbit() {
  return <Creature bg="#fff0f6" fur="#fff" belly="#fff5f8" inner="#ffb7c8" ear="bunny" mouth="none" extra={<path d="M54 68 h4 v6 h-4z M62 68 h4 v6 h-4z" fill="#fff" {...ink} />} />
}

function Sheep() {
  return (
    <Svg bg="#f7fff4">
      <circle cx="40" cy="70" r="14" fill="#fff" {...ink} />
      <circle cx="58" cy="60" r="16" fill="#fff" {...ink} />
      <circle cx="76" cy="70" r="14" fill="#fff" {...ink} />
      <circle cx="60" cy="78" r="16" fill="#f7fbff" {...ink} />
      <circle cx="86" cy="62" r="12" fill="#ffd2b0" {...ink} />
      <ellipse cx="80" cy="50" rx="4" ry="8" fill="#ffd2b0" {...ink} />
      <ellipse cx="94" cy="52" rx="4" ry="8" fill="#ffd2b0" {...ink} />
      <circle cx="84" cy="60" r="1.6" fill="#2b211c" />
      <circle cx="90" cy="60" r="1.6" fill="#2b211c" />
      <path d="M52 96 L48 108 M70 98 L74 110" stroke="#2b211c" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Smile() {
  return (
    <Svg bg="#fff8e8">
      <circle cx="60" cy="62" r="34" fill="#ffe08a" {...ink} />
      <circle cx="46" cy="56" r="4" fill="#2b211c" />
      <circle cx="74" cy="56" r="4" fill="#2b211c" />
      <path d="M38 70 Q60 96 82 70" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Sleep() {
  return (
    <Svg bg="#eef0ff">
      <ellipse cx="60" cy="78" rx="36" ry="16" fill="#d9d4ff" {...ink} />
      <circle cx="46" cy="62" r="16" fill="#ffd2b0" {...ink} />
      <CuteFace x={46} y={62} s={0.8} sleep />
      <path d="M78 36 h16 l-14 14 h16" fill="none" stroke="#7c5cff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M90 62 h10 l-8 8 h10" fill="none" stroke="#b9a6ff" strokeWidth="2.4" />
    </Svg>
  )
}

function Snake() {
  return (
    <Svg bg="#f3fff6">
      <path
        d="M24 80 C30 50 50 50 54 70 C58 90 40 96 46 78 C54 50 86 40 96 58"
        fill="none"
        stroke="#7dce4a"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M24 80 C30 50 50 50 54 70 C58 90 40 96 46 78 C54 50 86 40 96 58"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="98" cy="54" r="10" fill="#8ed85a" {...ink} />
      <circle cx="96" cy="52" r="1.8" fill="#2b211c" />
      <path d="M92 58 q6 4 10 0" fill="none" stroke="#e23d4a" strokeWidth="2" />
      <circle cx="108" cy="40" r="4" fill="#ff8fb8" />
    </Svg>
  )
}

function Tiger() {
  return (
    <Creature
      bg="#fff6e4"
      fur="#f6a34a"
      belly="#fff1d6"
      inner="#ffd0b0"
      ear="round"
      extra={
        <g fill="none" stroke="#4a3428" strokeWidth="2.2">
          <path d="M40 42 q6 6 0 12" />
          <path d="M80 42 q-6 6 0 12" />
          <path d="M48 86 q4 6 0 10" />
          <path d="M72 86 q-4 6 0 10" />
        </g>
      }
    />
  )
}

function Truck() {
  return (
    <Svg bg="#fff4ea">
      <rect x="14" y="48" width="58" height="32" rx="4" fill="#ff8a3d" {...ink} />
      <path d="M72 56 H96 L104 72 V80 H72 Z" fill="#ffd447" {...ink} />
      <rect x="78" y="60" width="12" height="10" fill="#b9ecff" {...ink} />
      <circle cx="34" cy="86" r="8" fill="#4a3428" />
      <circle cx="88" cy="86" r="8" fill="#4a3428" />
      <circle cx="34" cy="86" r="3" fill="#ddd" />
      <circle cx="88" cy="86" r="3" fill="#ddd" />
    </Svg>
  )
}

function Watch() {
  return (
    <Svg bg="#f4f7ff">
      <rect x="48" y="18" width="24" height="18" rx="4" fill="#8aa0b8" {...ink} />
      <rect x="48" y="84" width="24" height="18" rx="4" fill="#8aa0b8" {...ink} />
      <circle cx="60" cy="60" r="24" fill="#fff" {...ink} />
      <circle cx="60" cy="60" r="18" fill="#e7f3ff" />
      <path d="M60 60 V48" stroke={INK} strokeWidth="2.4" />
      <path d="M60 60 L70 66" stroke="#ff5d73" strokeWidth="2.4" />
    </Svg>
  )
}

function Zebra() {
  return (
    <Svg bg="#f7f7fb">
      <ellipse cx="70" cy="76" rx="30" ry="18" fill="#fff" {...ink} />
      <path d="M48 70 C34 60 36 40 52 36 C66 24 80 40 74 52 C88 46 92 66 76 68 Z" fill="#fff" {...ink} />
      <path d="M40 34 Q34 22 46 26" fill="#2b211c" />
      <path d="M58 70 v16 M68 64 v22 M80 70 v16 M52 40 h10 M64 48 h8" stroke="#2b211c" strokeWidth="3" />
      <circle cx="60" cy="42" r="2" fill="#2b211c" />
      <path d="M50 84 L44 104 M66 90 L62 108 M86 88 L92 106" stroke="#2b211c" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Dress() {
  return (
    <Svg bg="#fff0f8">
      <path d="M46 36 L60 48 L74 36 L88 56 L78 64 L74 100 H46 L42 64 L32 56 Z" fill="#ff7aa2" {...ink} />
      <circle cx="60" cy="30" r="10" fill="#ffd2b0" {...ink} />
      <path d="M52 26 Q60 18 68 26" fill="#6b3a22" />
    </Svg>
  )
}

function Fruit() {
  return (
    <Svg bg="#fff6ea">
      <path d="M28 58 H92 L84 96 H36 Z" fill="#c9854a" {...ink} />
      <circle cx="48" cy="50" r="12" fill="#ff4d6d" {...ink} />
      <circle cx="70" cy="46" r="11" fill="#ffd447" {...ink} />
      <circle cx="84" cy="60" r="10" fill="#7dce4a" {...ink} />
    </Svg>
  )
}

function Grape() {
  return (
    <Svg bg="#f6f0ff">
      <circle cx="52" cy="58" r="10" fill="#8b6cff" {...ink} />
      <circle cx="70" cy="58" r="10" fill="#a78bfa" {...ink} />
      <circle cx="44" cy="74" r="10" fill="#7c5cff" {...ink} />
      <circle cx="62" cy="74" r="10" fill="#8b6cff" {...ink} />
      <circle cx="78" cy="74" r="10" fill="#6d4aff" {...ink} />
      <circle cx="62" cy="90" r="10" fill="#7c5cff" {...ink} />
      <path d="M62 46 V28" stroke="#3cbe6a" strokeWidth="3" />
      <ellipse cx="74" cy="32" rx="8" ry="5" fill="#57c36b" {...ink} />
    </Svg>
  )
}

function Lemon() {
  return (
    <Svg bg="#fffbe4">
      <ellipse cx="60" cy="64" rx="28" ry="22" fill="#ffe14a" {...ink} transform="rotate(-18 60 64)" />
      <ellipse cx="48" cy="56" rx="6" ry="8" fill="#fff" opacity="0.4" />
      <path d="M78 40 q8-10 6-16" stroke="#7dce4a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </Svg>
  )
}

function Plant() {
  return (
    <Svg bg="#f3fff6">
      <path d="M40 96 H80 L74 70 H46 Z" fill="#e07a4c" {...ink} />
      <path d="M60 70 V40" stroke="#3cbe6a" strokeWidth="4" />
      <ellipse cx="48" cy="48" rx="14" ry="8" fill="#57c36b" {...ink} />
      <ellipse cx="74" cy="46" rx="14" ry="8" fill="#3cbe6a" {...ink} />
      <ellipse cx="60" cy="34" rx="10" ry="8" fill="#7dce4a" {...ink} />
    </Svg>
  )
}

function River() {
  return (
    <Svg bg="#e8fff4">
      <path d="M20 20 C40 40 30 60 48 78 C66 96 50 110 70 120 L100 120 C70 90 90 70 70 48 C54 30 70 20 90 8 L70 8 C50 8 30 8 20 20 Z" fill="#3dbeff" {...ink} />
      <path d="M10 100 H40" stroke="#7dce4a" strokeWidth="6" strokeLinecap="round" />
      <path d="M78 28 H110" stroke="#7dce4a" strokeWidth="6" strokeLinecap="round" />
    </Svg>
  )
}

function Brush() {
  return (
    <Svg bg="#fff4f8">
      <g transform="rotate(-30 60 60)">
        <rect x="52" y="18" width="14" height="48" rx="4" fill="#c9854a" {...ink} />
        <rect x="48" y="62" width="22" height="16" rx="3" fill="#d9dde6" {...ink} />
        <path d="M48 76 H70 L66 98 H52 Z" fill="#ff7aa2" {...ink} />
      </g>
    </Svg>
  )
}

function Candy() {
  return (
    <Svg bg="#fff0f8">
      <ellipse cx="60" cy="62" rx="22" ry="16" fill="#ff7aa2" {...ink} />
      <path d="M40 56 L22 44 L28 66 Z" fill="#fff" {...ink} />
      <path d="M80 56 L100 44 L94 68 Z" fill="#fff" {...ink} />
      <path d="M52 56 Q60 68 68 56" fill="none" stroke="#fff" strokeWidth="3" />
    </Svg>
  )
}

export const iconsC: Record<string, ComponentType> = {
  happy: Happy,
  green: Green,
  water: Water,
  house: House,
  mouse: Mouse,
  train: Train,
  plane: Plane,
  bread: Bread,
  chair: Chair,
  table: Table,
  clock: Clock,
  cloud: Cloud,
  flower: Flower,
  grass: Grass,
  horse: Horse,
  panda: Panda,
  puppy: Puppy,
  rabbit: Rabbit,
  sheep: Sheep,
  smile: Smile,
  sleep: Sleep,
  snake: Snake,
  tiger: Tiger,
  truck: Truck,
  watch: Watch,
  zebra: Zebra,
  dress: Dress,
  fruit: Fruit,
  grape: Grape,
  lemon: Lemon,
  plant: Plant,
  river: River,
  brush: Brush,
  candy: Candy,
}
