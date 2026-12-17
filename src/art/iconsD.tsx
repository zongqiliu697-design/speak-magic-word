import type { ComponentType } from 'react'
import { Creature, INK, Svg, ink } from './kit'

function Animal() {
  return (
    <Svg bg="#fff6e8">
      <circle cx="34" cy="70" r="16" fill="#f6a34a" {...ink} />
      <circle cx="64" cy="62" r="18" fill="#fff" {...ink} />
      <circle cx="92" cy="74" r="14" fill="#8d97a8" {...ink} />
      <path d="M24 58 L18 46 L30 56" fill="#f6a34a" />
      <ellipse cx="56" cy="46" rx="4" ry="10" fill="#ffd0c2" {...ink} />
      <ellipse cx="72" cy="46" rx="4" ry="10" fill="#ffd0c2" {...ink} />
      <circle cx="30" cy="68" r="1.6" fill="#2b211c" />
      <circle cx="60" cy="60" r="1.6" fill="#2b211c" />
      <circle cx="88" cy="72" r="1.6" fill="#2b211c" />
    </Svg>
  )
}

function Banana() {
  return (
    <Svg bg="#fffbe4">
      <path d="M36 40 C20 70 40 100 78 92 C70 70 78 48 64 30 Z" fill="#ffe14a" {...ink} />
      <path d="M40 46 C30 70 46 90 70 84" fill="none" stroke="#f0c42a" strokeWidth="3" />
      <path d="M58 30 q6-10 12-8" stroke="#6b3a22" strokeWidth="3" fill="none" strokeLinecap="round" />
    </Svg>
  )
}

function Basket() {
  return (
    <Svg bg="#fff6ea">
      <path d="M26 52 H94 L84 98 H36 Z" fill="#e0a15c" {...ink} />
      <path d="M34 66 H86 M32 78 H88 M38 52 V98 M60 50 V100 M80 52 V98" stroke="#c9854a" strokeWidth="2" />
      <path d="M40 52 Q60 30 80 52" fill="none" stroke={INK} strokeWidth="3" />
      <circle cx="48" cy="46" r="8" fill="#ff4d6d" {...ink} />
      <circle cx="66" cy="42" r="8" fill="#ffd447" {...ink} />
    </Svg>
  )
}

function Butter() {
  return (
    <Svg bg="#fffbe8">
      <rect x="28" y="58" width="64" height="28" rx="4" fill="#ffe14a" {...ink} />
      <path d="M28 68 H92" stroke="#f0c42a" strokeWidth="3" />
      <ellipse cx="60" cy="52" rx="22" ry="8" fill="#fff3a8" {...ink} />
    </Svg>
  )
}

function Carrot() {
  return (
    <Svg bg="#fff4ea">
      <path d="M60 40 L82 96 Q60 108 38 96 Z" fill="#ff8a3d" {...ink} />
      <path d="M52 58 H70 M48 72 H74 M52 86 H68" stroke="#f06a2a" strokeWidth="2" />
      <path d="M60 40 C48 28 40 30 36 22" fill="#3cbe6a" {...ink} />
      <path d="M60 40 C70 24 82 28 86 18" fill="#57c36b" {...ink} />
    </Svg>
  )
}

function Castle() {
  return (
    <Svg bg="#f4f0ff">
      <path d="M22 48 V100 H98 V48 L86 48 V32 H74 V48 L68 48 V28 H52 V48 L46 48 V32 H34 V48 Z" fill="#d9d4ff" {...ink} />
      <rect x="50" y="72" width="20" height="28" fill="#7c5cff" />
      <rect x="30" y="60" width="10" height="12" fill="#8fd4ff" />
      <rect x="80" y="60" width="10" height="12" fill="#8fd4ff" />
      <path d="M52 28 h16 M34 32 h12 M74 32 h12" stroke="#ffd447" strokeWidth="3" />
    </Svg>
  )
}

function Chicken() {
  return (
    <Svg bg="#fff8ee">
      <ellipse cx="62" cy="74" rx="28" ry="22" fill="#fff" {...ink} />
      <circle cx="38" cy="58" r="16" fill="#fffaf2" {...ink} />
      <path d="M30 44 L38 30 L46 46" fill="#ff4d6d" {...ink} />
      <path d="M24 60 L10 56 L24 72 Z" fill="#ffb703" {...ink} />
      <circle cx="34" cy="56" r="2.2" fill="#2b211c" />
      <path d="M78 66 q16 4 8 16" fill="#ffe27a" {...ink} />
      <path d="M50 100 L46 110 M72 102 L78 112" stroke="#f0a202" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Cookie() {
  return (
    <Svg bg="#fff6ea">
      <circle cx="60" cy="62" r="34" fill="#e0a15c" {...ink} />
      <circle cx="46" cy="52" r="5" fill="#6b3a22" />
      <circle cx="68" cy="48" r="4" fill="#6b3a22" />
      <circle cx="74" cy="68" r="5" fill="#6b3a22" />
      <circle cx="52" cy="74" r="4" fill="#6b3a22" />
      <circle cx="62" cy="60" r="3" fill="#6b3a22" />
    </Svg>
  )
}

function Doctor() {
  return (
    <Svg bg="#f3fbff">
      <circle cx="60" cy="40" r="16" fill="#ffd2b0" {...ink} />
      <path d="M48 34 Q60 24 74 36" fill="#6b3a22" />
      <path d="M36 64 H84 L78 104 H42 Z" fill="#fff" {...ink} />
      <circle cx="60" cy="78" r="8" fill="#e7f6ff" {...ink} />
      <path d="M60 72 V84 M54 78 H66" stroke="#3dbeff" strokeWidth="2.4" />
      <path d="M86 70 H100 V92 H90" fill="none" stroke={INK} strokeWidth="3" />
    </Svg>
  )
}

function Dragon() {
  return (
    <Svg bg="#f3eaff">
      <ellipse cx="70" cy="74" rx="30" ry="22" fill="#8b6cff" {...ink} />
      <circle cx="42" cy="58" r="18" fill="#a78bfa" {...ink} />
      <path d="M30 46 L24 30 L40 44" fill="#c9b6ff" {...ink} />
      <path d="M46 42 L52 26 L58 44" fill="#c9b6ff" {...ink} />
      <path d="M78 60 Q104 40 96 70 Q110 78 86 84" fill="#6d4aff" {...ink} />
      <circle cx="36" cy="56" r="2.4" fill="#2b211c" />
      <path d="M28 64 Q36 70 44 64" fill="none" stroke={INK} strokeWidth="2" />
      <ellipse cx="70" cy="80" rx="12" ry="10" fill="#e4d4ff" />
      <circle cx="64" cy="78" r="2" fill="#ffd447" />
      <circle cx="74" cy="84" r="2" fill="#ffd447" />
      <path d="M48 96 L40 110 M70 100 L74 112 M90 92 L100 106" stroke="#6d4aff" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Family() {
  return (
    <Svg bg="#fff0f6">
      <circle cx="30" cy="48" r="12" fill="#ffd2b0" {...ink} />
      <rect x="20" y="62" width="22" height="28" rx="8" fill="#4c7cff" {...ink} />
      <circle cx="60" cy="42" r="14" fill="#ffd2b0" {...ink} />
      <rect x="46" y="58" width="28" height="34" rx="10" fill="#ff7aa2" {...ink} />
      <circle cx="90" cy="54" r="10" fill="#ffd2b0" {...ink} />
      <rect x="80" y="66" width="20" height="24" rx="8" fill="#ffd447" {...ink} />
      <path d="M40 78 H48 M74 80 H82" stroke="#ffd2b0" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Forest() {
  return (
    <Svg bg="#e8fff1">
      <rect x="22" y="70" width="8" height="26" fill="#8d5a32" />
      <circle cx="26" cy="58" r="16" fill="#2ea85a" {...ink} />
      <rect x="54" y="64" width="10" height="32" fill="#8d5a32" />
      <circle cx="59" cy="48" r="22" fill="#3cbe6a" {...ink} />
      <rect x="86" y="74" width="8" height="22" fill="#8d5a32" />
      <circle cx="90" cy="64" r="14" fill="#57c36b" {...ink} />
    </Svg>
  )
}

function Friend() {
  return (
    <Svg bg="#fff6ea">
      <circle cx="42" cy="46" r="14" fill="#ffd2b0" {...ink} />
      <rect x="30" y="62" width="26" height="30" rx="10" fill="#57c36b" {...ink} />
      <circle cx="80" cy="48" r="14" fill="#ffd2b0" {...ink} />
      <rect x="66" y="64" width="26" height="30" rx="10" fill="#ff8a3d" {...ink} />
      <path d="M52 76 H68" stroke="#ffd2b0" strokeWidth="5" strokeLinecap="round" />
      <path d="M36 44 q6-4 10 0 M74 46 q6-4 10 0" fill="none" stroke={INK} strokeWidth="2" />
    </Svg>
  )
}

function Garden() {
  return (
    <Svg bg="#f3fff4">
      <rect x="18" y="70" width="84" height="26" rx="6" fill="#8d5a32" {...ink} />
      <rect x="24" y="78" width="72" height="8" fill="#6b3a22" />
      <circle cx="36" cy="58" r="10" fill="#ff5d73" {...ink} />
      <circle cx="60" cy="50" r="12" fill="#ffd447" {...ink} />
      <circle cx="84" cy="58" r="10" fill="#7c5cff" {...ink} />
      <path d="M36 68 V78 M60 62 V78 M84 68 V78" stroke="#3cbe6a" strokeWidth="3" />
    </Svg>
  )
}

function Giraffe() {
  return (
    <Svg bg="#fff8e4">
      <rect x="58" y="36" width="16" height="36" rx="8" fill="#f6c453" {...ink} />
      <circle cx="66" cy="30" r="14" fill="#ffd56a" {...ink} />
      <path d="M56 20 L58 10 M74 20 L78 10" stroke="#e0a15c" strokeWidth="3" strokeLinecap="round" />
      <circle cx="58" cy="10" r="3" fill="#c9854a" />
      <circle cx="78" cy="10" r="3" fill="#c9854a" />
      <ellipse cx="70" cy="84" rx="28" ry="16" fill="#f6c453" {...ink} />
      <circle cx="60" cy="28" r="2" fill="#2b211c" />
      <circle cx="48" cy="78" r="4" fill="#e39b2d" />
      <circle cx="64" cy="86" r="4" fill="#e39b2d" />
      <circle cx="82" cy="78" r="4" fill="#e39b2d" />
      <path d="M52 96 L46 110 M70 100 L74 112 M88 96 L96 110" stroke="#e0a15c" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Island() {
  return (
    <Svg bg="#e5f7ff">
      <path d="M8 78 Q30 70 60 78 T112 78 V120 H8 Z" fill="#67c7ff" />
      <ellipse cx="60" cy="80" rx="34" ry="14" fill="#ffd27a" {...ink} />
      <path d="M60 74 C70 50 78 48 74 36" stroke="#3cbe6a" strokeWidth="4" fill="none" />
      <ellipse cx="78" cy="40" rx="12" ry="6" fill="#57c36b" {...ink} />
      <rect x="57" y="50" width="6" height="26" fill="#c9854a" />
    </Svg>
  )
}

function Jungle() {
  return (
    <Svg bg="#e5ffe8">
      <path d="M10 100 C20 40 40 50 30 100" fill="#1f8a45" {...ink} />
      <path d="M30 100 C40 30 70 36 60 100" fill="#157a38" {...ink} />
      <path d="M60 100 C78 28 110 40 96 100" fill="#2ea85a" {...ink} />
      <circle cx="78" cy="48" r="8" fill="#ff5d73" />
      <circle cx="40" cy="60" r="6" fill="#ffd447" />
    </Svg>
  )
}

function Monkey() {
  return (
    <Creature
      bg="#fff3e4"
      fur="#c9854a"
      belly="#f6d7b0"
      inner="#e7b48a"
      ear="round"
      tail="curl"
      extra={<ellipse cx="60" cy="66" rx="12" ry="9" fill="#ffd2b0" {...ink} />}
    />
  )
}

function Orange() {
  return (
    <Svg bg="#fff6e4">
      <circle cx="60" cy="66" r="30" fill="#ff9f1c" {...ink} />
      <path d="M60 36 V56 M46 50 H74 M50 74 H70" stroke="#f08a12" strokeWidth="2" />
      <ellipse cx="70" cy="30" rx="8" ry="5" fill="#57c36b" {...ink} />
    </Svg>
  )
}

function Pencil() {
  return (
    <Svg bg="#fff8e8">
      <g transform="rotate(-38 60 60)">
        <rect x="48" y="22" width="16" height="58" fill="#ffd447" {...ink} />
        <rect x="48" y="22" width="16" height="12" fill="#ff8fb8" {...ink} />
        <path d="M48 80 L56 102 L64 80 Z" fill="#ffd2b0" {...ink} />
        <path d="M48 80 H64 L56 90 Z" fill="#4a3428" />
      </g>
    </Svg>
  )
}

function Planet() {
  return (
    <Svg bg="#efeaff">
      <ellipse cx="60" cy="62" rx="40" ry="12" fill="none" stroke="#c9b6ff" strokeWidth="6" transform="rotate(-18 60 62)" />
      <circle cx="60" cy="62" r="22" fill="#7c5cff" {...ink} />
      <ellipse cx="52" cy="54" rx="6" ry="8" fill="#fff" opacity="0.25" />
      <circle cx="70" cy="68" r="4" fill="#b9a6ff" />
    </Svg>
  )
}

function Purple() {
  return (
    <Svg bg="#f6f0ff">
      <path d="M30 76 C28 40 94 36 94 70 C78 102 34 102 30 76 Z" fill="#8b6cff" {...ink} />
      <ellipse cx="48" cy="58" rx="7" ry="10" fill="#fff" opacity="0.28" />
    </Svg>
  )
}

function Rocket() {
  return (
    <Svg bg="#eef4ff">
      <path d="M60 16 C80 36 84 70 84 78 H36 C36 70 40 36 60 16 Z" fill="#fff" {...ink} />
      <circle cx="60" cy="52" r="8" fill="#67c7ff" {...ink} />
      <path d="M36 70 L22 90 H40 Z" fill="#ff5d73" {...ink} />
      <path d="M84 70 L98 90 H80 Z" fill="#ff5d73" {...ink} />
      <path d="M52 86 L60 104 L68 86 Z" fill="#ff8a3d" {...ink} />
    </Svg>
  )
}

function School() {
  return (
    <Svg bg="#fff6ea">
      <path d="M16 56 L60 28 L104 56" fill="#e23d4a" {...ink} />
      <rect x="26" y="54" width="68" height="44" fill="#fff1d2" {...ink} />
      <rect x="50" y="70" width="20" height="28" fill="#4c7cff" {...ink} />
      <circle cx="60" cy="44" r="6" fill="#ffd447" {...ink} />
      <rect x="34" y="64" width="10" height="10" fill="#8fd4ff" />
      <rect x="76" y="64" width="10" height="10" fill="#8fd4ff" />
    </Svg>
  )
}

function Summer() {
  return (
    <Svg bg="#fff8dc">
      <circle cx="36" cy="40" r="14" fill="#ffd447" {...ink} />
      <path d="M70 70 C70 50 104 50 104 72 V96 H62 V78 C62 70 66 70 70 70 Z" fill="#ff7aa2" {...ink} />
      <ellipse cx="84" cy="78" rx="16" ry="8" fill="#fff" opacity="0.3" />
      <path d="M20 96 H110" stroke="#7dce4a" strokeWidth="6" strokeLinecap="round" />
    </Svg>
  )
}

function Turtle() {
  return (
    <Svg bg="#e9fff4">
      <ellipse cx="62" cy="68" rx="28" ry="20" fill="#57c36b" {...ink} />
      <path d="M48 58 H78 M46 68 H80 M50 78 H76" stroke="#2f8a45" strokeWidth="2" />
      <circle cx="30" cy="62" r="10" fill="#8ed85a" {...ink} />
      <circle cx="28" cy="60" r="1.6" fill="#2b211c" />
      <ellipse cx="46" cy="88" rx="7" ry="4" fill="#7dce4a" {...ink} />
      <ellipse cx="78" cy="88" rx="7" ry="4" fill="#7dce4a" {...ink} />
    </Svg>
  )
}

function Window() {
  return (
    <Svg bg="#eef6ff">
      <rect x="28" y="24" width="64" height="72" rx="6" fill="#c9854a" {...ink} />
      <rect x="36" y="32" width="22" height="24" fill="#b9ecff" {...ink} />
      <rect x="62" y="32" width="22" height="24" fill="#d9f4ff" {...ink} />
      <rect x="36" y="60" width="22" height="24" fill="#e7f7ff" {...ink} />
      <rect x="62" y="60" width="22" height="24" fill="#b9ecff" {...ink} />
      <path d="M78 40 q6 4 2 10" fill="none" stroke="#fff" strokeWidth="2" />
    </Svg>
  )
}

function Yellow() {
  return (
    <Svg bg="#fffbe4">
      <path d="M30 74 C28 40 96 34 94 70 C76 102 36 100 30 74 Z" fill="#ffd447" {...ink} />
      <ellipse cx="48" cy="58" rx="6" ry="10" fill="#fff" opacity="0.45" />
    </Svg>
  )
}

function Butterfly() {
  return (
    <Svg bg="#fff0f8">
      <ellipse cx="40" cy="52" rx="18" ry="14" fill="#ff7aa2" {...ink} />
      <ellipse cx="80" cy="52" rx="18" ry="14" fill="#8b6cff" {...ink} />
      <ellipse cx="38" cy="76" rx="14" ry="12" fill="#ffd447" {...ink} />
      <ellipse cx="82" cy="76" rx="14" ry="12" fill="#67c7ff" {...ink} />
      <rect x="56" y="40" width="8" height="40" rx="4" fill="#4a3428" />
      <path d="M58 42 q-8-12-2-16 M66 42 q8-12 2-16" fill="none" stroke="#4a3428" strokeWidth="2" />
      <circle cx="60" cy="46" r="2" fill="#fff" />
    </Svg>
  )
}

function Dinosaur() {
  return (
    <Svg bg="#e9fff1">
      <path d="M24 70 C30 40 70 36 78 58 C100 50 108 78 90 84 L96 100 H70 L74 86 H40 L34 102 H18 Z" fill="#7dce4a" {...ink} />
      <circle cx="40" cy="58" r="2.2" fill="#2b211c" />
      <path d="M30 66 q8 6 14 0" fill="none" stroke={INK} strokeWidth="2" />
      <circle cx="70" cy="48" r="5" fill="#57c36b" {...ink} />
      <circle cx="84" cy="44" r="4" fill="#57c36b" {...ink} />
    </Svg>
  )
}

function Elephant() {
  return (
    <Svg bg="#eef2ff">
      <ellipse cx="74" cy="72" rx="30" ry="22" fill="#b7c3e0" {...ink} />
      <circle cx="46" cy="60" r="18" fill="#c5d0ea" {...ink} />
      <circle cx="34" cy="48" r="10" fill="#b7c3e0" {...ink} />
      <path d="M36 68 C22 78 24 98 40 96" fill="none" stroke="#9aabc8" strokeWidth="8" strokeLinecap="round" />
      <path d="M36 68 C22 78 24 98 40 96" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="42" cy="56" r="2.2" fill="#2b211c" />
      <path d="M60 96 L54 110 M84 98 L90 112" stroke="#8d9bb8" strokeWidth="5" strokeLinecap="round" />
    </Svg>
  )
}

function Rainbow() {
  return (
    <Svg bg="#eef8ff">
      <path d="M16 88 A44 44 0 0 1 104 88" fill="none" stroke="#ff5d73" strokeWidth="8" />
      <path d="M24 88 A36 36 0 0 1 96 88" fill="none" stroke="#ffd447" strokeWidth="8" />
      <path d="M32 88 A28 28 0 0 1 88 88" fill="none" stroke="#57c36b" strokeWidth="8" />
      <path d="M40 88 A20 20 0 0 1 80 88" fill="none" stroke="#4aa3ff" strokeWidth="8" />
      <circle cx="26" cy="96" r="10" fill="#fff" {...ink} />
      <circle cx="94" cy="96" r="10" fill="#fff" {...ink} />
    </Svg>
  )
}

function Umbrella() {
  return (
    <Svg bg="#eef6ff">
      <path d="M16 62 Q60 18 104 62 Z" fill="#ff5d73" {...ink} />
      <path d="M36 62 Q46 48 60 62 Q74 48 88 62" fill="#ffd447" />
      <path d="M60 62 V96" stroke={INK} strokeWidth="3" />
      <path d="M60 96 q14 0 14-10" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Vegetable() {
  return (
    <Svg bg="#f3fff1">
      <path d="M34 70 L48 100 H28 Z" fill="#ff8a3d" {...ink} />
      <circle cx="70" cy="78" r="16" fill="#ff4d6d" {...ink} />
      <ellipse cx="92" cy="70" rx="10" ry="16" fill="#7dce4a" {...ink} />
      <path d="M64 62 q8-16 4-22 M78 64 q10-12 6-20" stroke="#3cbe6a" strokeWidth="3" fill="none" />
    </Svg>
  )
}

export const iconsD: Record<string, ComponentType> = {
  animal: Animal,
  banana: Banana,
  basket: Basket,
  butter: Butter,
  carrot: Carrot,
  castle: Castle,
  chicken: Chicken,
  cookie: Cookie,
  doctor: Doctor,
  dragon: Dragon,
  family: Family,
  forest: Forest,
  friend: Friend,
  garden: Garden,
  giraffe: Giraffe,
  island: Island,
  jungle: Jungle,
  monkey: Monkey,
  orange: Orange,
  pencil: Pencil,
  planet: Planet,
  purple: Purple,
  rocket: Rocket,
  school: School,
  summer: Summer,
  turtle: Turtle,
  window: Window,
  yellow: Yellow,
  butterfly: Butterfly,
  dinosaur: Dinosaur,
  elephant: Elephant,
  rainbow: Rainbow,
  umbrella: Umbrella,
  vegetable: Vegetable,
}
