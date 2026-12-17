import type { ComponentType } from 'react'
import { Creature, CuteFace, INK, Svg, Whiskers, ink } from './kit'

function Cat() {
  return (
    <Creature bg="#fff3d6" fur="#f6a34a" belly="#ffe0bf" inner="#ffc9aa" ear="cat" tail="curl" extra={<Whiskers y={58} />} />
  )
}

function Dog() {
  return (
    <Creature
      bg="#fff6e4"
      fur="#e7b15a"
      belly="#fff1d2"
      inner="#f3c99a"
      ear="floppy"
      tail="fluff"
      mouth="tongue"
      extra={
        <g>
          <rect x="46" y="78" width="28" height="8" rx="4" fill="#e23d4a" {...ink} />
          <circle cx="60" cy="82" r="3" fill="#ffd447" />
        </g>
      }
    />
  )
}

function Sun() {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    return (
      <line
        key={i}
        x1={60 + Math.cos(a) * 32}
        y1={62 + Math.sin(a) * 32}
        x2={60 + Math.cos(a) * 50}
        y2={62 + Math.sin(a) * 50}
        stroke="#f0a202"
        strokeWidth="5"
        strokeLinecap="round"
      />
    )
  })
  return (
    <Svg bg="#fff8d2">
      {rays}
      <circle cx="60" cy="62" r="26" fill="#ffd447" {...ink} />
      <CuteFace y={60} s={1.05} />
    </Svg>
  )
}

function Hat() {
  return (
    <Svg bg="#fff0f6">
      <ellipse cx="60" cy="86" rx="40" ry="12" fill="#ff5d8f" {...ink} />
      <path d="M34 78 Q60 28 86 78 Z" fill="#ff7aa2" {...ink} />
      <rect x="40" y="70" width="40" height="10" rx="4" fill="#ffe27a" {...ink} />
      <circle cx="78" cy="48" r="5" fill="#fff" />
    </Svg>
  )
}

function Pig() {
  return (
    <Creature
      bg="#ffe8f1"
      fur="#ffb3c7"
      belly="#ffd6e4"
      inner="#ff8fab"
      ear="tiny"
      tail="curl"
      mouth="none"
      extra={
        <g>
          <ellipse cx="60" cy="68" rx="16" ry="12" fill="#ff9bb5" {...ink} />
          <ellipse cx="54" cy="68" rx="3" ry="4" fill="#e56b8a" />
          <ellipse cx="66" cy="68" rx="3" ry="4" fill="#e56b8a" />
        </g>
      }
    />
  )
}

function Bus() {
  return (
    <Svg bg="#e7f6ff">
      <rect x="16" y="34" width="88" height="46" rx="12" fill="#ffd447" {...ink} />
      <rect x="24" y="42" width="18" height="16" rx="3" fill="#b9ecff" {...ink} />
      <rect x="48" y="42" width="18" height="16" rx="3" fill="#b9ecff" {...ink} />
      <rect x="72" y="42" width="22" height="16" rx="3" fill="#b9ecff" {...ink} />
      <rect x="16" y="64" width="88" height="8" fill="#4a3428" />
      <circle cx="34" cy="86" r="9" fill="#4a3428" />
      <circle cx="86" cy="86" r="9" fill="#4a3428" />
      <circle cx="34" cy="86" r="3.5" fill="#fff" />
      <circle cx="86" cy="86" r="3.5" fill="#fff" />
    </Svg>
  )
}

function Cup() {
  return (
    <Svg bg="#f3f7ff">
      <path d="M30 38 h48 l-6 48 h-36 z" fill="#fff" {...ink} />
      <path d="M78 48 h12 a12 12 0 0 1 0 24 H76" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M34 50 h40" stroke="#e7d3b0" strokeWidth="6" />
      <ellipse cx="54" cy="42" rx="8" ry="4" fill="#fff" opacity="0.8" />
      <path d="M48 28 q6-10 4-16" fill="none" stroke="#d7d7d7" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 30 q4-8 2-14" fill="none" stroke="#d7d7d7" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Bed() {
  return (
    <Svg bg="#eef6ff">
      <rect x="18" y="58" width="84" height="28" rx="8" fill="#8ecbff" {...ink} />
      <rect x="18" y="46" width="22" height="28" rx="8" fill="#fff" {...ink} />
      <rect x="46" y="66" width="50" height="14" rx="6" fill="#ff8fb8" />
      <rect x="14" y="84" width="8" height="16" rx="2" fill="#c9854a" />
      <rect x="98" y="84" width="8" height="16" rx="2" fill="#c9854a" />
    </Svg>
  )
}

function Red() {
  return (
    <Svg bg="#fff0f2">
      <path d="M30 78 C30 48 78 40 90 62 C78 90 40 98 30 78 Z" fill="#ff4d6d" {...ink} />
      <circle cx="48" cy="66" r="4" fill="#fff" opacity="0.7" />
      <path d="M70 48 q10-16 6-24" fill="none" stroke="#3e9a4a" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

function Big() {
  return (
    <Svg bg="#fff6df">
      <circle cx="26" cy="84" r="10" fill="#8fd4ff" {...ink} />
      <circle cx="74" cy="60" r="34" fill="#ff8a5b" {...ink} />
      <CuteFace x={74} y={58} s={1.15} />
    </Svg>
  )
}

function Run() {
  return (
    <Svg bg="#e9fff4">
      <path d="M18 40 H34 M16 52 H30" stroke="#9ad7ff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="72" cy="36" r="14" fill="#ffd2b0" {...ink} />
      <path d="M62 30 Q72 18 84 30 Q78 24 72 28 Q66 22 62 30" fill="#6b3a22" />
      <rect x="62" y="50" width="22" height="20" rx="8" fill="#ff7aa2" {...ink} />
      <path d="M66 70 L54 92" stroke="#4c7cff" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 70 L96 86" stroke="#4c7cff" strokeWidth="6" strokeLinecap="round" />
      <path d="M64 56 L46 48" stroke="#ffd2b0" strokeWidth="6" strokeLinecap="round" />
      <path d="M82 56 L98 66" stroke="#ffd2b0" strokeWidth="6" strokeLinecap="round" />
      <circle cx="66" cy="36" r="1.6" fill="#2b211c" />
      <circle cx="76" cy="36" r="1.6" fill="#2b211c" />
      <path d="M66 42 Q72 46 78 42" fill="none" stroke={INK} strokeWidth="1.6" />
    </Svg>
  )
}

function Car() {
  return (
    <Svg bg="#fff0f4">
      <path d="M22 70 L34 50 H78 L92 70 Z" fill="#ff5d73" {...ink} />
      <rect x="16" y="68" width="88" height="20" rx="8" fill="#ff5d73" {...ink} />
      <rect x="40" y="54" width="16" height="14" rx="2" fill="#c9f1ff" {...ink} />
      <rect x="60" y="54" width="16" height="14" rx="2" fill="#c9f1ff" {...ink} />
      <circle cx="36" cy="92" r="10" fill="#4a3428" />
      <circle cx="84" cy="92" r="10" fill="#4a3428" />
      <circle cx="36" cy="92" r="4" fill="#d9dde6" />
      <circle cx="84" cy="92" r="4" fill="#d9dde6" />
    </Svg>
  )
}

function Bee() {
  return (
    <Svg bg="#fff8dc">
      <ellipse cx="46" cy="64" rx="16" ry="10" fill="#fff" opacity="0.9" transform="rotate(-20 46 64)" {...ink} />
      <ellipse cx="78" cy="58" rx="16" ry="10" fill="#fff" opacity="0.9" transform="rotate(18 78 58)" {...ink} />
      <ellipse cx="62" cy="70" rx="24" ry="18" fill="#ffd447" {...ink} />
      <path d="M48 62 H76 M46 70 H78 M50 78 H74" stroke="#4a3428" strokeWidth="3" />
      <circle cx="62" cy="48" r="12" fill="#ffd447" {...ink} />
      <circle cx="57" cy="47" r="2" fill="#2b211c" />
      <circle cx="67" cy="47" r="2" fill="#2b211c" />
      <path d="M56 40 q-8-14-2-18" fill="none" stroke="#4a3428" strokeWidth="2" />
      <path d="M68 40 q8-14 2-18" fill="none" stroke="#4a3428" strokeWidth="2" />
      <circle cx="54" cy="20" r="2.4" fill="#4a3428" />
      <circle cx="70" cy="20" r="2.4" fill="#4a3428" />
    </Svg>
  )
}

function Box() {
  return (
    <Svg bg="#f7f1e6">
      <path d="M22 48 L60 30 L98 48 L60 66 Z" fill="#e7b15a" {...ink} />
      <path d="M22 48 L22 86 L60 104 L60 66 Z" fill="#d39a45" {...ink} />
      <path d="M98 48 L98 86 L60 104 L60 66 Z" fill="#f0c27a" {...ink} />
      <path d="M60 30 V66" stroke={INK} strokeWidth="2" />
    </Svg>
  )
}

function Egg() {
  return (
    <Svg bg="#f4fbff">
      <path d="M60 22 C86 22 96 52 96 72 C96 96 78 106 60 106 C42 106 24 96 24 72 C24 52 34 22 60 22 Z" fill="#fffaf2" {...ink} />
      <ellipse cx="46" cy="48" rx="8" ry="12" fill="#fff" opacity="0.8" />
      <path d="M48 70 q12 10 24-2" fill="none" stroke="#f2c1a0" strokeWidth="3" />
    </Svg>
  )
}

function Fox() {
  return (
    <Creature
      bg="#fff1e4"
      fur="#f28a3a"
      belly="#fff"
      inner="#ffd0b0"
      ear="point"
      tail="fluff"
      extra={
        <>
          <path d="M48 66 L60 78 L72 66 Q60 74 48 66 Z" fill="#fff" {...ink} />
          <circle cx="60" cy="70" r="2.4" fill="#2b211c" />
        </>
      }
    />
  )
}

function Map() {
  return (
    <Svg bg="#f3ffe8">
      <path d="M18 30 L42 24 L78 36 L102 26 V92 L78 100 L42 88 L18 96 Z" fill="#fff6d4" {...ink} />
      <path d="M42 24 V88 M78 36 V100" stroke={INK} strokeWidth="2" />
      <path d="M30 58 C48 40 70 70 90 48" fill="none" stroke="#e23d4a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="86" cy="50" r="4" fill="#e23d4a" />
    </Svg>
  )
}

function Pen() {
  return (
    <Svg bg="#eef4ff">
      <g transform="rotate(-35 60 60)">
        <rect x="46" y="22" width="18" height="62" rx="4" fill="#4c7cff" {...ink} />
        <path d="M46 78 L55 100 L64 78 Z" fill="#ffd2b0" {...ink} />
        <rect x="46" y="22" width="18" height="12" fill="#ff5d8f" {...ink} />
      </g>
    </Svg>
  )
}

function Apple() {
  return (
    <Svg bg="#fff0f3">
      <path d="M60 34 C88 30 100 58 92 82 C84 104 40 104 30 80 C22 58 34 32 60 34 Z" fill="#ff4b5c" {...ink} />
      <path d="M60 36 C58 22 70 16 78 20" fill="none" stroke="#3e9a4a" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="72" cy="30" rx="8" ry="5" fill="#57c36b" {...ink} />
      <ellipse cx="46" cy="58" rx="6" ry="10" fill="#fff" opacity="0.35" />
    </Svg>
  )
}

function Ball() {
  return (
    <Svg bg="#e7f7ff">
      <circle cx="60" cy="62" r="34" fill="#fff" {...ink} />
      <path d="M60 28 C48 46 48 78 60 96 C72 78 72 46 60 28 Z" fill="#ff5d73" />
      <path d="M28 70 C46 60 74 78 94 62" fill="none" stroke={INK} strokeWidth="2.2" />
      <path d="M30 50 C50 58 78 40 92 52" fill="none" stroke={INK} strokeWidth="2.2" />
    </Svg>
  )
}

function Bird() {
  return (
    <Svg bg="#e7fbff">
      <ellipse cx="70" cy="70" rx="28" ry="20" fill="#57b7ff" {...ink} />
      <circle cx="46" cy="58" r="16" fill="#57b7ff" {...ink} />
      <path d="M30 58 L16 52 L30 66 Z" fill="#ffb703" {...ink} />
      <path d="M78 66 Q98 60 90 82 Q74 78 78 66 Z" fill="#2f8ed6" {...ink} />
      <circle cx="42" cy="56" r="2.4" fill="#2b211c" />
      <path d="M58 96 L52 108 M74 98 L78 110" stroke="#f0a202" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Book() {
  return (
    <Svg bg="#f4f0ff">
      <path d="M18 32 H60 V98 H22 Q18 98 18 92 Z" fill="#ff8fb8" {...ink} />
      <path d="M102 32 H60 V98 H98 Q102 98 102 92 Z" fill="#8eb6ff" {...ink} />
      <path d="M60 32 V98" stroke={INK} strokeWidth="3" />
      <path d="M28 46 H50 M28 56 H48 M70 46 H92 M72 56 H92" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Fish() {
  return (
    <Svg bg="#e5f8ff">
      <ellipse cx="58" cy="64" rx="30" ry="20" fill="#ff8a3d" {...ink} />
      <path d="M86 64 L108 46 L104 64 L108 82 Z" fill="#ffb15a" {...ink} />
      <circle cx="40" cy="60" r="3" fill="#2b211c" />
      <path d="M34 70 Q42 76 50 70" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M48 48 Q58 40 66 50" fill="#ffd27a" />
    </Svg>
  )
}

function Frog() {
  return (
    <Svg bg="#e9ffe8">
      <ellipse cx="40" cy="46" rx="14" ry="12" fill="#7dce4a" {...ink} />
      <ellipse cx="80" cy="46" rx="14" ry="12" fill="#7dce4a" {...ink} />
      <circle cx="40" cy="46" r="5" fill="#fff" {...ink} />
      <circle cx="80" cy="46" r="5" fill="#fff" {...ink} />
      <circle cx="41" cy="47" r="2.2" fill="#2b211c" />
      <circle cx="81" cy="47" r="2.2" fill="#2b211c" />
      <ellipse cx="60" cy="74" rx="30" ry="22" fill="#8ed85a" {...ink} />
      <ellipse cx="60" cy="80" rx="16" ry="12" fill="#d9ffb0" />
      <path d="M50 78 Q60 86 70 78" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </Svg>
  )
}

function Milk() {
  return (
    <Svg bg="#f5fbff">
      <path d="M40 28 H80 L86 46 V96 H34 V46 Z" fill="#fff" {...ink} />
      <path d="M34 58 H86 V96 H34 Z" fill="#e9f6ff" />
      <rect x="46" y="18" width="28" height="12" rx="3" fill="#8ecbff" {...ink} />
      <text x="60" y="82" textAnchor="middle" fontSize="16" fontWeight="700" fill="#4a3428" stroke="none">
        M
      </text>
    </Svg>
  )
}

function Tree() {
  return (
    <Svg bg="#e8fff0">
      <rect x="52" y="70" width="16" height="30" rx="4" fill="#c9854a" {...ink} />
      <circle cx="60" cy="52" r="28" fill="#3cbe6a" {...ink} />
      <circle cx="42" cy="62" r="16" fill="#57d07e" {...ink} />
      <circle cx="78" cy="60" r="16" fill="#2ea85a" {...ink} />
      <circle cx="48" cy="46" r="5" fill="#ff5d73" />
      <circle cx="70" cy="40" r="4" fill="#ffd447" />
    </Svg>
  )
}

function Duck() {
  return (
    <Svg bg="#fffbe8">
      <ellipse cx="64" cy="74" rx="28" ry="20" fill="#ffd447" {...ink} />
      <circle cx="40" cy="58" r="16" fill="#ffe27a" {...ink} />
      <path d="M26 60 L10 56 L26 70 Z" fill="#ff8a3d" {...ink} />
      <circle cx="36" cy="54" r="2.4" fill="#2b211c" />
      <ellipse cx="78" cy="70" rx="10" ry="7" fill="#fff6c8" />
    </Svg>
  )
}

function Cake() {
  return (
    <Svg bg="#fff0f6">
      <path d="M24 58 H96 L88 96 H32 Z" fill="#ffd0e6" {...ink} />
      <path d="M24 58 Q32 48 40 58 Q48 48 56 58 Q64 48 72 58 Q80 48 88 58 Q94 48 96 58" fill="#fff" {...ink} />
      <circle cx="60" cy="46" r="8" fill="#ff4d6d" {...ink} />
      <rect x="57" y="34" width="6" height="10" rx="2" fill="#fff" />
      <path d="M40 74 H80" stroke="#ff8fb8" strokeWidth="4" />
    </Svg>
  )
}

function Bag() {
  return (
    <Svg bg="#fff6ea">
      <path d="M30 48 H90 L84 100 H36 Z" fill="#f0a35a" {...ink} />
      <path d="M44 48 V36 Q60 22 76 36 V48" fill="none" stroke={INK} strokeWidth="3" />
      <rect x="42" y="62" width="36" height="16" rx="4" fill="#fff6d4" {...ink} />
    </Svg>
  )
}

function Can() {
  return (
    <Svg bg="#f3f7ff">
      <ellipse cx="60" cy="36" rx="22" ry="10" fill="#d5dbea" {...ink} />
      <path d="M38 36 V86 C38 94 82 94 82 86 V36" fill="#bfc8dc" {...ink} />
      <ellipse cx="60" cy="36" rx="22" ry="10" fill="#eef2f8" {...ink} />
      <rect x="46" y="54" width="28" height="18" rx="4" fill="#ff7aa2" />
    </Svg>
  )
}

function Fan() {
  return (
    <Svg bg="#eefaff">
      <circle cx="60" cy="58" r="8" fill="#8aa0b8" {...ink} />
      <ellipse cx="60" cy="34" rx="12" ry="18" fill="#9ad7ff" {...ink} />
      <ellipse cx="84" cy="66" rx="12" ry="18" fill="#b8e6ff" {...ink} transform="rotate(60 84 66)" />
      <ellipse cx="36" cy="66" rx="12" ry="18" fill="#7ec8f0" {...ink} transform="rotate(-60 36 66)" />
      <rect x="54" y="78" width="12" height="22" rx="4" fill="#c9d4e4" {...ink} />
    </Svg>
  )
}

function Hen() {
  return (
    <Svg bg="#fff6e8">
      <ellipse cx="64" cy="74" rx="30" ry="22" fill="#f2efe6" {...ink} />
      <circle cx="38" cy="60" r="16" fill="#fff" {...ink} />
      <path d="M30 46 L36 32 L44 46 L38 40 L34 48" fill="#ff4d6d" {...ink} />
      <path d="M24 62 L12 58 L24 72 Z" fill="#ffb703" {...ink} />
      <circle cx="34" cy="58" r="2.3" fill="#2b211c" />
      <path d="M52 98 L46 110 M72 100 L76 112" stroke="#f0a202" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Ant() {
  return (
    <Svg bg="#f4fff0">
      <circle cx="36" cy="64" r="12" fill="#5c4636" {...ink} />
      <circle cx="60" cy="66" r="14" fill="#6d5340" {...ink} />
      <circle cx="86" cy="66" r="16" fill="#5c4636" {...ink} />
      <circle cx="32" cy="60" r="2" fill="#fff" />
      <circle cx="40" cy="60" r="2" fill="#fff" />
      <path d="M36 50 L24 36 M40 50 L50 34" stroke="#4a3428" strokeWidth="2" />
      <path d="M54 58 L46 46 M66 58 L74 46 M80 58 L72 48 M92 60 L104 48" stroke="#4a3428" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

function Mud() {
  return (
    <Svg bg="#f6f1e6">
      <ellipse cx="60" cy="78" rx="40" ry="16" fill="#8a6244" {...ink} />
      <ellipse cx="48" cy="74" rx="10" ry="5" fill="#a67c52" />
      <circle cx="34" cy="58" r="6" fill="#8a6244" />
      <circle cx="86" cy="54" r="4" fill="#8a6244" />
      <path d="M70 70 L78 40 L90 72 Z" fill="#6d4c32" {...ink} />
    </Svg>
  )
}

function Pot() {
  return (
    <Svg bg="#fff4ea">
      <path d="M28 48 H92 L84 96 H36 Z" fill="#d0d6e2" {...ink} />
      <rect x="24" y="40" width="72" height="12" rx="4" fill="#b7c0d4" {...ink} />
      <path d="M30 58 H22 a14 16 0 0 0 0 24 H36" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M90 58 H98 a14 16 0 0 1 0 24 H84" fill="none" stroke={INK} strokeWidth="3" />
      <ellipse cx="60" cy="70" rx="16" ry="8" fill="#eef2f8" />
    </Svg>
  )
}

function Web() {
  return (
    <Svg bg="#f4f7ff">
      <path d="M60 16 L60 104 M16 60 H104 M28 28 L92 92 M92 28 L28 92" stroke="#6d7ca8" strokeWidth="3" />
      <circle cx="60" cy="60" r="12" fill="none" stroke="#6d7ca8" strokeWidth="3" />
      <circle cx="60" cy="60" r="24" fill="none" stroke="#6d7ca8" strokeWidth="3" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="#6d7ca8" strokeWidth="3" />
      <circle cx="84" cy="40" r="10" fill="#5c4636" {...ink} />
      <circle cx="80" cy="37" r="2" fill="#fff" />
      <circle cx="88" cy="37" r="2" fill="#fff" />
      <path d="M84 48 L78 62 M84 48 L90 62 M84 46 L84 64" stroke="#5c4636" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

export const iconsA: Record<string, ComponentType> = {
  cat: Cat,
  dog: Dog,
  sun: Sun,
  hat: Hat,
  pig: Pig,
  bus: Bus,
  cup: Cup,
  bed: Bed,
  red: Red,
  big: Big,
  run: Run,
  car: Car,
  bee: Bee,
  box: Box,
  egg: Egg,
  fox: Fox,
  map: Map,
  pen: Pen,
  apple: Apple,
  ball: Ball,
  bird: Bird,
  book: Book,
  fish: Fish,
  frog: Frog,
  milk: Milk,
  tree: Tree,
  duck: Duck,
  cake: Cake,
  bag: Bag,
  can: Can,
  fan: Fan,
  hen: Hen,
  ant: Ant,
  mud: Mud,
  pot: Pot,
  web: Web,
}
