import type { ComponentType } from 'react'
import { Bow, Creature, CuteFace, INK, Svg, ink } from './kit'

function Bear() {
  return (
    <Creature
      bg="#fff1e0"
      fur="#b8743a"
      belly="#f6d7b0"
      inner="#e7b48a"
      ear="round"
      mouth="none"
      extra={
        <g>
          <ellipse cx="60" cy="70" rx="14" ry="10" fill="#f3d2b0" {...ink} />
          <ellipse cx="60" cy="68" rx="4" ry="3" fill="#6b3a22" />
        </g>
      }
    />
  )
}

function Rain() {
  return (
    <Svg bg="#e7f4ff">
      <ellipse cx="60" cy="48" rx="32" ry="20" fill="#fff" {...ink} />
      <ellipse cx="40" cy="52" rx="18" ry="14" fill="#f4fbff" {...ink} />
      <ellipse cx="78" cy="54" rx="18" ry="14" fill="#e7f3ff" {...ink} />
      <CuteFace x={58} y={50} s={0.7} />
      <path d="M36 80 l-6 16 M54 82 l-6 16 M74 80 l-6 16 M90 84 l-4 12" stroke="#4aa3ff" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Star() {
  return (
    <Svg bg="#fff8dc">
      <path d="M60 18 L72 46 H102 L78 64 L88 94 L60 76 L32 94 L42 64 L18 46 H48 Z" fill="#ffd447" {...ink} />
      <CuteFace y={58} s={0.85} />
    </Svg>
  )
}

function Boat() {
  return (
    <Svg bg="#e5f6ff">
      <path d="M20 78 L34 98 H90 L104 78 Z" fill="#ff8a3d" {...ink} />
      <path d="M60 78 V36" stroke="#c9854a" strokeWidth="4" />
      <path d="M60 40 L92 70 H60 Z" fill="#fff" {...ink} />
      <circle cx="48" cy="88" r="3" fill="#fff" />
    </Svg>
  )
}

function Moon() {
  return (
    <Svg bg="#e9e4ff">
      <path d="M70 22 A32 32 0 1 0 70 98 A24 24 0 1 1 70 22 Z" fill="#ffe27a" {...ink} />
      <CuteFace x={58} y={58} s={0.8} />
    </Svg>
  )
}

function Jump() {
  return (
    <Svg bg="#fff0f8">
      <circle cx="62" cy="34" r="13" fill="#ffd2b0" {...ink} />
      <path d="M54 28 Q62 18 72 28" fill="#6b3a22" />
      <rect x="52" y="48" width="20" height="16" rx="7" fill="#7c5cff" {...ink} />
      <path d="M54 62 Q44 70 40 60" stroke="#4c7cff" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M70 62 Q82 72 88 60" stroke="#4c7cff" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M52 52 L38 36" stroke="#ffd2b0" strokeWidth="6" strokeLinecap="round" />
      <path d="M72 52 L90 34" stroke="#ffd2b0" strokeWidth="6" strokeLinecap="round" />
      <circle cx="58" cy="34" r="1.5" fill="#2b211c" />
      <circle cx="67" cy="34" r="1.5" fill="#2b211c" />
    </Svg>
  )
}

function Swim() {
  return (
    <Svg bg="#e5f7ff">
      <path d="M8 78 Q24 70 40 78 T72 78 T104 78 T120 74 V120 H0 Z" fill="#7ecbff" />
      <circle cx="48" cy="48" r="13" fill="#ffd2b0" {...ink} />
      <path d="M38 44 Q48 34 58 44" fill="#6b3a22" />
      <path d="M36 58 Q52 50 70 62" stroke="#ff7aa2" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M70 62 L92 50" stroke="#ffd2b0" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 66 L24 78" stroke="#4c7cff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="44" cy="48" r="1.5" fill="#2b211c" />
      <circle cx="52" cy="48" r="1.5" fill="#2b211c" />
    </Svg>
  )
}

function Play() {
  return (
    <Svg bg="#fff6ea">
      <rect x="22" y="70" width="22" height="18" rx="3" fill="#ff5d73" {...ink} />
      <rect x="46" y="62" width="18" height="26" rx="3" fill="#ffd447" {...ink} />
      <rect x="66" y="74" width="20" height="14" rx="3" fill="#57c36b" {...ink} />
      <circle cx="36" cy="40" r="12" fill="#ff8a3d" {...ink} />
      <path d="M28 40 H44 M36 32 V48" stroke="#fff" strokeWidth="3" />
    </Svg>
  )
}

function Blue() {
  return (
    <Svg bg="#e7f3ff">
      <path d="M28 70 C30 40 90 36 96 66 C78 96 36 98 28 70 Z" fill="#3d8dff" {...ink} />
      <ellipse cx="46" cy="58" rx="7" ry="10" fill="#fff" opacity="0.35" />
    </Svg>
  )
}

function Pink() {
  return (
    <Svg bg="#fff0f6">
      <circle cx="60" cy="64" r="28" fill="#ff8fb8" {...ink} />
      <circle cx="60" cy="64" r="16" fill="#ffd0e4" {...ink} />
      <circle cx="60" cy="64" r="7" fill="#ff5d8f" />
      <rect x="54" y="90" width="12" height="14" rx="3" fill="#7dce4a" />
    </Svg>
  )
}

function Hand() {
  return (
    <Svg bg="#fff4ea">
      <path
        d="M46 70 V40 a8 8 0 0 1 16 0 V62 M62 58 V34 a8 8 0 0 1 16 0 V64 M46 62 V78 c0 16 36 16 36 0 V58"
        fill="#ffd2b0"
        {...ink}
      />
      <path d="M40 78 v8 a10 10 0 0 0 10 8" fill="#ffd2b0" {...ink} />
    </Svg>
  )
}

function Foot() {
  return (
    <Svg bg="#fff6ee">
      <path d="M34 70 C34 46 70 40 78 62 C96 62 104 78 96 90 H30 C22 90 24 78 34 70 Z" fill="#ffd2b0" {...ink} />
      <ellipse cx="46" cy="48" rx="6" ry="8" fill="#ffd2b0" {...ink} />
      <ellipse cx="58" cy="42" rx="5" ry="7" fill="#ffd2b0" {...ink} />
      <ellipse cx="70" cy="46" rx="5" ry="7" fill="#ffd2b0" {...ink} />
      <ellipse cx="78" cy="56" rx="5" ry="6" fill="#ffd2b0" {...ink} />
    </Svg>
  )
}

function Nose() {
  return (
    <Svg bg="#fff0f4">
      <path d="M60 28 C78 50 84 70 60 96 C36 70 42 50 60 28 Z" fill="#ffc2b3" {...ink} />
      <ellipse cx="50" cy="78" rx="7" ry="5" fill="#e9897c" />
      <ellipse cx="70" cy="78" rx="7" ry="5" fill="#e9897c" />
    </Svg>
  )
}

function Eyes() {
  return (
    <Svg bg="#f3f7ff">
      <ellipse cx="38" cy="62" rx="20" ry="16" fill="#fff" {...ink} />
      <ellipse cx="82" cy="62" rx="20" ry="16" fill="#fff" {...ink} />
      <circle cx="42" cy="64" r="7" fill="#3d8dff" />
      <circle cx="86" cy="64" r="7" fill="#3d8dff" />
      <circle cx="42" cy="64" r="3.4" fill="#2b211c" />
      <circle cx="86" cy="64" r="3.4" fill="#2b211c" />
      <circle cx="38" cy="60" r="2" fill="#fff" />
      <circle cx="82" cy="60" r="2" fill="#fff" />
    </Svg>
  )
}

function Coat() {
  return (
    <Svg bg="#eef6ff">
      <path d="M40 36 L28 100 H92 L80 36 L68 48 L60 36 L52 48 Z" fill="#4c7cff" {...ink} />
      <path d="M52 48 L60 64 L68 48" fill="#ffd447" />
      <circle cx="60" cy="70" r="3" fill="#ffd447" />
      <circle cx="60" cy="82" r="3" fill="#ffd447" />
    </Svg>
  )
}

function Shoe() {
  return (
    <Svg bg="#fff4ea">
      <path d="M22 70 C30 48 58 46 70 58 L104 64 C110 78 100 90 78 90 H30 C18 90 16 80 22 70 Z" fill="#ff5d73" {...ink} />
      <path d="M28 66 H62" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 58 l6-14" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Kite() {
  return (
    <Svg bg="#e9fbff">
      <path d="M60 18 L92 58 L60 98 L28 58 Z" fill="#ff7aa2" {...ink} />
      <path d="M60 18 V98 M28 58 H92" stroke="#fff" strokeWidth="3" />
      <path d="M60 98 q8 10 4 16 q6-2 10 6" fill="none" stroke="#ffd447" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Leaf() {
  return (
    <Svg bg="#f2fff2">
      <path d="M60 100 C20 70 24 24 70 20 C104 48 96 96 60 100 Z" fill="#3cbe6a" {...ink} />
      <path d="M60 96 C58 60 70 36 86 28" fill="none" stroke="#1f7a3a" strokeWidth="3" />
    </Svg>
  )
}

function Lion() {
  return (
    <Creature
      bg="#fff6df"
      fur="#f6c453"
      belly="#fff1c9"
      inner="#e7b15a"
      ear="round"
      earColor="#e7a23a"
      behind={<circle cx="60" cy="52" r="40" fill="#e39b2d" {...ink} />}
      extra={<ellipse cx="60" cy="70" rx="10" ry="7" fill="#fff1d2" {...ink} />}
    />
  )
}

function Pear() {
  return (
    <Svg bg="#f4ffe8">
      <path d="M60 30 C78 30 86 46 80 58 C100 70 96 104 60 104 C24 104 22 70 42 58 C36 46 44 30 60 30 Z" fill="#b6e35a" {...ink} />
      <path d="M60 30 C62 18 74 16 78 22" fill="none" stroke="#3e9a4a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="48" cy="48" rx="5" ry="8" fill="#fff" opacity="0.4" />
    </Svg>
  )
}

function Ship() {
  return (
    <Svg bg="#e7f6ff">
      <path d="M16 78 L30 100 H96 L108 78 Z" fill="#4c7cff" {...ink} />
      <rect x="36" y="40" width="50" height="38" rx="4" fill="#fff" {...ink} />
      <rect x="44" y="48" width="10" height="8" fill="#8fd4ff" />
      <rect x="60" y="48" width="10" height="8" fill="#8fd4ff" />
      <rect x="44" y="60" width="10" height="8" fill="#8fd4ff" />
      <rect x="78" y="28" width="8" height="50" fill="#c9854a" />
      <path d="M86 30 H104 V42 H86 Z" fill="#ff5d73" {...ink} />
    </Svg>
  )
}

function Snow() {
  return (
    <Svg bg="#eef8ff">
      <circle cx="60" cy="78" r="24" fill="#fff" {...ink} />
      <circle cx="60" cy="48" r="16" fill="#fff" {...ink} />
      <circle cx="54" cy="46" r="2" fill="#2b211c" />
      <circle cx="66" cy="46" r="2" fill="#2b211c" />
      <path d="M54 54 Q60 58 66 54" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="34" y="36" width="52" height="8" rx="3" fill="#4c7cff" {...ink} />
      <circle cx="28" cy="30" r="3" fill="#fff" {...ink} />
      <circle cx="92" cy="28" r="3" fill="#fff" {...ink} />
      <circle cx="24" cy="70" r="2.5" fill="#d7eaff" {...ink} />
    </Svg>
  )
}

function Wind() {
  return (
    <Svg bg="#eefaff">
      <path d="M16 46 H78 a10 10 0 1 0-6-16" fill="none" stroke="#67c7ff" strokeWidth="6" strokeLinecap="round" />
      <path d="M18 66 H90 a8 8 0 1 1-6 12" fill="none" stroke="#8fd4ff" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 86 H70" stroke="#b9e6ff" strokeWidth="6" strokeLinecap="round" />
      <path d="M86 30 l10 6-8 2 6 8-8-4-2 8-4-10-10 2 8-6z" fill="#ffd447" {...ink} />
    </Svg>
  )
}

function Wolf() {
  return (
    <Creature
      bg="#eef2f8"
      fur="#8d97a8"
      belly="#e6ebf2"
      inner="#d5dbe6"
      ear="point"
      tail="fluff"
      mouth="none"
      extra={
        <>
          <path d="M46 66 L60 78 L74 66 Q60 74 46 66" fill="#fff" {...ink} />
          <circle cx="60" cy="70" r="2.2" fill="#2b211c" />
        </>
      }
    />
  )
}

function Zoo() {
  return (
    <Svg bg="#f2fff0">
      <rect x="18" y="40" width="84" height="58" rx="6" fill="#c9854a" {...ink} />
      <path d="M18 40 H102 L90 24 H30 Z" fill="#8d5a32" {...ink} />
      <rect x="30" y="58" width="18" height="22" rx="4" fill="#b9ecff" {...ink} />
      <rect x="72" y="58" width="18" height="22" rx="4" fill="#b9ecff" {...ink} />
      <path d="M48 98 V70 H72 V98" fill="#7dce4a" {...ink} />
      <circle cx="40" cy="34" r="6" fill="#f6a34a" />
    </Svg>
  )
}

function King() {
  return (
    <Svg bg="#fff8e4">
      <path d="M24 48 L36 36 L48 50 L60 28 L72 50 L84 36 L96 48 V64 H24 Z" fill="#ffd447" {...ink} />
      <circle cx="36" cy="34" r="4" fill="#ff5d73" />
      <circle cx="60" cy="26" r="4" fill="#4c7cff" />
      <circle cx="84" cy="34" r="4" fill="#57c36b" />
      <rect x="28" y="64" width="64" height="28" rx="8" fill="#7c5cff" {...ink} />
      <circle cx="60" cy="78" r="6" fill="#ffd447" {...ink} />
    </Svg>
  )
}

function Farm() {
  return (
    <Svg bg="#f3ffe8">
      <path d="M18 58 L60 30 L102 58 V98 H18 Z" fill="#e23d4a" {...ink} />
      <rect x="48" y="70" width="24" height="28" fill="#fff6d4" {...ink} />
      <rect x="70" y="46" width="8" height="20" fill="#c9854a" />
      <circle cx="30" cy="86" r="8" fill="#fff" {...ink} />
    </Svg>
  )
}

function Goat() {
  return (
    <Creature
      bg="#f7f7f2"
      fur="#f4f1ea"
      belly="#fff"
      inner="#ffd0c2"
      ear="floppy"
      extra={
        <>
          <path d="M40 30 L30 12" stroke="#c9854a" strokeWidth="4" strokeLinecap="round" />
          <path d="M80 30 L90 12" stroke="#c9854a" strokeWidth="4" strokeLinecap="round" />
          <path d="M52 86 Q60 98 68 86 Q60 92 52 86" fill="#efe8df" {...ink} />
        </>
      }
    />
  )
}

function Nest() {
  return (
    <Svg bg="#f6f3ea">
      <path d="M22 70 Q30 98 60 98 Q90 98 98 70 Q80 84 60 84 Q40 84 22 70 Z" fill="#c9854a" {...ink} />
      <ellipse cx="46" cy="68" rx="10" ry="12" fill="#fffaf2" {...ink} />
      <ellipse cx="68" cy="70" rx="10" ry="12" fill="#fff6e4" {...ink} />
      <path d="M28 74 q8 4 10-2 M80 76 q-6 6-12 0" stroke="#8d5a32" strokeWidth="2" fill="none" />
    </Svg>
  )
}

function Pond() {
  return (
    <Svg bg="#e7fff6">
      <ellipse cx="60" cy="72" rx="42" ry="22" fill="#67c7ff" {...ink} />
      <ellipse cx="48" cy="68" rx="10" ry="5" fill="#fff" opacity="0.45" />
      <ellipse cx="78" cy="58" rx="10" ry="6" fill="#3cbe6a" {...ink} />
      <circle cx="86" cy="54" r="4" fill="#ff8fb8" />
      <ellipse cx="40" cy="80" rx="8" ry="4" fill="#ff8a3d" />
    </Svg>
  )
}

function Sand() {
  return (
    <Svg bg="#fff6df">
      <path d="M30 90 L60 42 L90 90 Z" fill="#ffd27a" {...ink} />
      <rect x="52" y="58" width="16" height="10" fill="#ff8a3d" />
      <circle cx="46" cy="78" r="3" fill="#c9854a" />
      <path d="M18 96 H102" stroke="#f0c36a" strokeWidth="6" strokeLinecap="round" />
      <path d="M78 36 l4 8 h8 l-6 5 2 8-8-5-8 5 2-8-6-5 h8 z" fill="#ff5d73" />
    </Svg>
  )
}

function Wave() {
  return (
    <Svg bg="#e5f7ff">
      <path d="M8 70 Q28 40 48 70 T88 70 T128 70 V110 H8 Z" fill="#3dbeff" {...ink} />
      <path d="M8 82 Q28 60 48 82 T88 82" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M20 48 q6-10 0-16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Baby() {
  return (
    <Creature bg="#fff0f6" fur="#ffd2b0" belly="#ffe8d8" inner="#ffd0c2" ear="tiny" chibi mouth="o" eye={9} extra={<Bow x={78} y={36} />} />
  )
}

function Drum() {
  return (
    <Svg bg="#fff4ea">
      <ellipse cx="60" cy="46" rx="30" ry="12" fill="#ffd447" {...ink} />
      <path d="M30 46 V80 C30 92 90 92 90 80 V46" fill="#e23d4a" {...ink} />
      <path d="M30 62 H90 M30 74 H90" stroke="#ffd447" strokeWidth="4" />
      <path d="M24 36 L40 18 M96 36 L80 18" stroke="#c9854a" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Sea() {
  return (
    <Svg bg="#e5f7ff">
      <circle cx="86" cy="36" r="12" fill="#ffd447" {...ink} />
      <path d="M6 72 Q26 56 46 72 T86 72 T126 72 V120 H0 Z" fill="#2f9ed8" />
      <path d="M6 86 Q26 74 46 86 T86 86 T126 86 V120 H0 Z" fill="#3dbeff" />
      <path d="M20 96 q10 8 20 0" fill="none" stroke="#fff" strokeWidth="3" />
    </Svg>
  )
}

export const iconsB: Record<string, ComponentType> = {
  bear: Bear,
  rain: Rain,
  star: Star,
  boat: Boat,
  moon: Moon,
  jump: Jump,
  swim: Swim,
  play: Play,
  blue: Blue,
  pink: Pink,
  hand: Hand,
  foot: Foot,
  nose: Nose,
  eyes: Eyes,
  coat: Coat,
  shoe: Shoe,
  kite: Kite,
  leaf: Leaf,
  lion: Lion,
  pear: Pear,
  ship: Ship,
  snow: Snow,
  wind: Wind,
  wolf: Wolf,
  zoo: Zoo,
  king: King,
  farm: Farm,
  goat: Goat,
  nest: Nest,
  pond: Pond,
  sand: Sand,
  wave: Wave,
  baby: Baby,
  drum: Drum,
  sea: Sea,
}
