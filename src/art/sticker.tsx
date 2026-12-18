import type { ComponentType } from 'react'
import { Creature, CuteFace, Svg, ink } from './kit'

function Pet({ fur, ear, tail }: { fur: string; ear: 'cat' | 'floppy' | 'point' | 'bunny' | 'round' | 'tiny'; tail: 'curl' | 'fluff' | 'short' | 'none' }) {
  return <Creature bg="#fff8ee" fur={fur} ear={ear} tail={tail} eye={9} chibi cheek="#ffb3c7" />
}

function Bird({ color }: { color: string }) {
  return (
    <Svg bg="#e7f6ff">
      <ellipse cx="78" cy="78" rx="16" ry="10" fill={color} {...ink} />
      <ellipse cx="58" cy="70" rx="24" ry="20" fill={color} {...ink} />
      <circle cx="48" cy="62" r="16" fill="#fffdf8" {...ink} />
      <circle cx="46" cy="62" r="5" fill="#f3b56a" />
      <circle cx="47" cy="63" r="2.4" fill="#3a2a24" />
      <circle cx="44" cy="60" r="1.6" fill="#fff" />
      <path d="M32 66 L16 62 L32 74 Z" fill="#ffb703" {...ink} />
      <path d="M52 88 L46 104 M64 90 L70 106" stroke="#f08a24" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Fish({ color }: { color: string }) {
  return (
    <Svg bg="#e5f6ff">
      <path d="M28 64 C18 50 18 82 32 78 Z" fill={color} {...ink} />
      <ellipse cx="66" cy="64" rx="28" ry="20" fill={color} {...ink} />
      <circle cx="78" cy="60" r="7" fill="#fff" {...ink} />
      <circle cx="80" cy="61" r="3.2" fill="#3a2a24" />
      <circle cx="78" cy="59" r="1.4" fill="#fff" />
      <path d="M58 52 Q70 46 82 54" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

function Bug({ color, wing }: { color: string; wing: boolean }) {
  return (
    <Svg bg="#f4ffe8">
      {wing ? (
        <g>
          <ellipse cx="46" cy="48" rx="16" ry="12" fill="#fff" opacity="0.9" {...ink} />
          <ellipse cx="74" cy="48" rx="16" ry="12" fill="#fff" opacity="0.9" {...ink} />
        </g>
      ) : null}
      <ellipse cx="60" cy="72" rx="22" ry="18" fill={color} {...ink} />
      <circle cx="60" cy="52" r="14" fill={color} {...ink} />
      <circle cx="54" cy="50" r="3.2" fill="#3a2a24" />
      <circle cx="66" cy="50" r="3.2" fill="#3a2a24" />
      <circle cx="53" cy="49" r="1.2" fill="#fff" />
      <circle cx="65" cy="49" r="1.2" fill="#fff" />
      <path d="M50 40 Q44 28 40 24 M70 40 Q76 28 80 24" fill="none" stroke="#4a3428" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

function Fruit({ color }: { color: string }) {
  return (
    <Svg bg="#fff6ea">
      <path d="M60 34 C72 18 86 28 78 42" fill="none" stroke="#2f9d56" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="74" cy="36" rx="10" ry="6" fill="#43c56e" {...ink} />
      <circle cx="60" cy="68" r="28" fill={color} {...ink} />
      <ellipse cx="48" cy="56" rx="8" ry="5" fill="#fff" opacity="0.45" />
      <CuteFace y={70} s={0.9} />
    </Svg>
  )
}

function Veg({ color, long }: { color: string; long: boolean }) {
  return (
    <Svg bg="#f3ffe8">
      {long ? (
        <ellipse cx="60" cy="68" rx="16" ry="32" fill={color} {...ink} />
      ) : (
        <circle cx="60" cy="68" r="28" fill={color} {...ink} />
      )}
      <path d="M60 36 C70 22 84 30 74 42" fill="#43c56e" {...ink} />
      <CuteFace y={long ? 74 : 70} s={0.72} />
    </Svg>
  )
}

function Meal({ kind }: { kind: string }) {
  const cup = kind === 'milk' || kind === 'juice' || kind === 'tea'
  return (
    <Svg bg="#fff8ee">
      {cup ? (
        <g>
          <path d="M34 46 H78 L72 96 H40 Z" fill={kind === 'milk' ? '#fff' : kind === 'tea' ? '#d7a15a' : '#ffb703'} {...ink} />
          <path d="M78 54 H90 Q98 70 78 78" fill="none" stroke="#4a3428" strokeWidth="3" />
        </g>
      ) : kind === 'cake' || kind === 'pie' ? (
        <g>
          <path d="M28 70 H92 L84 96 H36 Z" fill="#ffd7e4" {...ink} />
          <rect x="28" y="58" width="64" height="16" rx="6" fill="#fff" {...ink} />
          <circle cx="44" cy="54" r="6" fill="#ff5d73" />
          <circle cx="60" cy="50" r="6" fill="#7ad07a" />
          <circle cx="76" cy="54" r="6" fill="#6bb6ff" />
        </g>
      ) : kind === 'egg' ? (
        <ellipse cx="60" cy="66" rx="24" ry="30" fill="#fffdf8" {...ink} />
      ) : kind === 'candy' ? (
        <g>
          <path d="M24 66 L40 52 V80 Z" fill="#ff8fbf" {...ink} />
          <path d="M96 66 L80 52 V80 Z" fill="#ff8fbf" {...ink} />
          <rect x="36" y="50" width="48" height="32" rx="12" fill="#ff5d8f" {...ink} />
        </g>
      ) : kind === 'ice' ? (
        <g>
          <path d="M48 28 H72 L66 96 H54 Z" fill="#bfe9ff" {...ink} />
          <circle cx="60" cy="42" r="16" fill="#fff" {...ink} />
          <circle cx="48" cy="70" r="8" fill="#ff8fbf" />
          <circle cx="70" cy="78" r="8" fill="#7ad07a" />
        </g>
      ) : (
        <g>
          <ellipse cx="60" cy="78" rx="34" ry="16" fill="#f0c48a" {...ink} />
          <path d="M30 74 Q60 40 90 74" fill="#e7b15a" {...ink} />
        </g>
      )}
    </Svg>
  )
}

function Ride({ kind }: { kind: string }) {
  const color = kind === 'bus' ? '#ffd447' : kind === 'boat' || kind === 'ship' ? '#8fd4ff' : kind === 'plane' ? '#d7e4ff' : kind === 'train' ? '#ff7a7a' : kind === 'bike' ? '#7ad07a' : '#6bb6ff'
  return (
    <Svg bg="#eef6ff">
      {kind === 'plane' ? (
        <g>
          <ellipse cx="60" cy="64" rx="36" ry="12" fill={color} {...ink} />
          <path d="M30 64 L16 48 L34 60 Z M30 64 L16 80 L34 68 Z" fill="#bcd4f5" {...ink} />
          <path d="M78 58 L96 40 L84 62 Z" fill="#bcd4f5" {...ink} />
        </g>
      ) : kind === 'boat' || kind === 'ship' ? (
        <g>
          <path d="M24 72 L40 96 H84 L96 72 Z" fill={color} {...ink} />
          <path d="M58 72 V40" stroke="#4a3428" strokeWidth="3" />
          <path d="M58 42 L80 58 H58 Z" fill="#fff" {...ink} />
        </g>
      ) : kind === 'bike' ? (
        <g fill="none" stroke="#4a3428" strokeWidth="3">
          <circle cx="40" cy="78" r="16" />
          <circle cx="84" cy="78" r="16" />
          <path d="M40 78 L60 50 L84 78 L60 78 Z" />
        </g>
      ) : (
        <g>
          <rect x="26" y="58" width="68" height="28" rx="8" fill={color} {...ink} />
          <rect x="36" y="44" width="36" height="18" rx="6" fill="#fff" {...ink} />
          <circle cx="40" cy="90" r="8" fill="#4a3428" />
          <circle cx="82" cy="90" r="8" fill="#4a3428" />
        </g>
      )}
    </Svg>
  )
}

function Sky({ kind }: { kind: string }) {
  return (
    <Svg bg={kind === 'night' ? '#d9d4ff' : '#fff8d8'}>
      {kind === 'moon' ? (
        <path d="M78 36 A28 28 0 1 0 78 92 A20 20 0 1 1 78 36 Z" fill="#ffe27a" {...ink} />
      ) : kind === 'star' ? (
        <path d="M60 28 L68 52 H94 L73 66 L80 90 L60 76 L40 90 L47 66 L26 52 H52 Z" fill="#ffd447" {...ink} />
      ) : kind === 'cloud' ? (
        <g>
          <ellipse cx="46" cy="70" rx="18" ry="14" fill="#fff" {...ink} />
          <ellipse cx="70" cy="64" rx="22" ry="18" fill="#fff" {...ink} />
          <ellipse cx="86" cy="74" rx="16" ry="12" fill="#fff" {...ink} />
        </g>
      ) : kind === 'rain' ? (
        <g>
          <ellipse cx="60" cy="48" rx="28" ry="16" fill="#d7e4ff" {...ink} />
          <path d="M40 74 L34 92 M60 74 L54 92 M80 74 L74 92" stroke="#6bb6ff" strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : kind === 'snow' ? (
        <g>
          <ellipse cx="60" cy="48" rx="28" ry="16" fill="#eef6ff" {...ink} />
          <circle cx="42" cy="80" r="5" fill="#fff" {...ink} />
          <circle cx="60" cy="90" r="5" fill="#fff" {...ink} />
          <circle cx="78" cy="78" r="5" fill="#fff" {...ink} />
        </g>
      ) : kind === 'rainbow' ? (
        <g fill="none" strokeWidth="6" strokeLinecap="round">
          <path d="M24 78 A36 36 0 0 1 96 78" stroke="#ff5d73" />
          <path d="M32 78 A28 28 0 0 1 88 78" stroke="#ffd447" />
          <path d="M40 78 A20 20 0 0 1 80 78" stroke="#7ad07a" />
        </g>
      ) : kind === 'wind' ? (
        <path d="M24 50 H78 Q96 50 90 64 M24 70 H86 Q104 70 96 86" fill="none" stroke="#8fd4ff" strokeWidth="6" strokeLinecap="round" />
      ) : (
        <g>
          <circle cx="60" cy="64" r="22" fill="#ffd447" {...ink} />
          <CuteFace y={64} s={0.8} />
        </g>
      )}
    </Svg>
  )
}

function Wear({ kind }: { kind: string }) {
  return (
    <Svg bg="#fff0f6">
      {kind === 'shoe' ? (
        <path d="M24 70 H70 Q96 70 96 84 V92 H24 Z" fill="#ff7aa2" {...ink} />
      ) : kind === 'coat' || kind === 'dress' ? (
        <path d="M40 40 L28 96 H92 L80 40 Q60 56 40 40 Z" fill={kind === 'dress' ? '#ff8fbf' : '#7ec8f0'} {...ink} />
      ) : kind === 'bow' ? (
        <g>
          <ellipse cx="42" cy="64" rx="18" ry="12" fill="#ff5d8f" {...ink} />
          <ellipse cx="78" cy="64" rx="18" ry="12" fill="#ff5d8f" {...ink} />
          <circle cx="60" cy="64" r="8" fill="#ffe0ec" {...ink} />
        </g>
      ) : (
        <g>
          <ellipse cx="60" cy="78" rx="36" ry="12" fill="#ff5d8f" {...ink} />
          <path d="M36 72 Q60 28 84 72 Z" fill="#ff7aa2" {...ink} />
        </g>
      )}
    </Svg>
  )
}

function Home({ kind }: { kind: string }) {
  return (
    <Svg bg="#fff6e8">
      {kind === 'house' ? (
        <g>
          <path d="M20 62 L60 30 L100 62 V98 H20 Z" fill="#ffd7a8" {...ink} />
          <rect x="48" y="70" width="24" height="28" fill="#c9843a" {...ink} />
        </g>
      ) : kind === 'bed' ? (
        <g>
          <rect x="24" y="60" width="72" height="28" rx="8" fill="#8fd4ff" {...ink} />
          <rect x="28" y="48" width="22" height="16" rx="6" fill="#fff" {...ink} />
        </g>
      ) : kind === 'clock' ? (
        <g>
          <circle cx="60" cy="64" r="28" fill="#fff" {...ink} />
          <path d="M60 64 V46 M60 64 L74 72" stroke="#4a3428" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : kind === 'bath' ? (
        <path d="M24 60 H96 V84 Q96 100 60 100 Q24 100 24 84 Z" fill="#bfe9ff" {...ink} />
      ) : kind === 'cup' || kind === 'pot' ? (
        <path d="M36 44 H84 L76 96 H44 Z" fill={kind === 'pot' ? '#d7d2cc' : '#fff'} {...ink} />
      ) : (
        <rect x="30" y="48" width="60" height="44" rx="8" fill="#f0c48a" {...ink} />
      )}
    </Svg>
  )
}

function Tool({ kind }: { kind: string }) {
  return (
    <Svg bg="#f7f3ff">
      {kind === 'book' ? (
        <g>
          <path d="M28 36 H60 V96 H28 Z" fill="#ff7a7a" {...ink} />
          <path d="M60 36 H92 V96 H60 Z" fill="#fff" {...ink} />
        </g>
      ) : kind === 'ball' ? (
        <circle cx="60" cy="64" r="28" fill="#ffd447" {...ink} />
      ) : kind === 'drum' ? (
        <g>
          <ellipse cx="60" cy="50" rx="28" ry="10" fill="#ffd7a8" {...ink} />
          <path d="M32 50 V82 Q60 98 88 82 V50" fill="#e23b4a" {...ink} />
        </g>
      ) : kind === 'kite' ? (
        <path d="M60 24 L92 64 L60 104 L28 64 Z" fill="#ff8fbf" {...ink} />
      ) : kind === 'key' ? (
        <g>
          <circle cx="46" cy="48" r="14" fill="#ffd447" {...ink} />
          <path d="M58 56 L90 88 H78 M84 80 H74" stroke="#e2c36a" strokeWidth="6" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <rect x="54" y="28" width="12" height="64" rx="4" fill="#7ec8f0" {...ink} />
          <path d="M40 28 H80" stroke="#ff7aa2" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </Svg>
  )
}

function Plant({ kind }: { kind: string }) {
  return (
    <Svg bg="#f3ffe8">
      {kind === 'flower' ? (
        <g>
          <path d="M60 70 V104" stroke="#2f9d56" strokeWidth="4" />
          <circle cx="60" cy="52" r="10" fill="#ffd447" />
          <circle cx="44" cy="58" r="10" fill="#ff8fbf" {...ink} />
          <circle cx="76" cy="58" r="10" fill="#ff8fbf" {...ink} />
          <circle cx="50" cy="42" r="10" fill="#ff8fbf" {...ink} />
          <circle cx="70" cy="42" r="10" fill="#ff8fbf" {...ink} />
        </g>
      ) : kind === 'leaf' ? (
        <ellipse cx="60" cy="64" rx="22" ry="32" fill="#43c56e" {...ink} transform="rotate(-20 60 64)" />
      ) : kind === 'grass' ? (
        <path d="M30 96 Q36 50 44 96 M46 96 Q54 40 64 96 M66 96 Q76 48 88 96" fill="none" stroke="#43c56e" strokeWidth="6" strokeLinecap="round" />
      ) : (
        <g>
          <rect x="54" y="62" width="12" height="40" rx="4" fill="#c9843a" />
          <circle cx="46" cy="58" r="16" fill="#43c56e" {...ink} />
          <circle cx="70" cy="50" r="18" fill="#2f9d56" {...ink} />
          <circle cx="58" cy="40" r="12" fill="#7ad07a" {...ink} />
        </g>
      )}
    </Svg>
  )
}

function Kid({ kind }: { kind: string }) {
  const sleep = kind === 'sleep'
  return (
    <Svg bg="#fff4ea">
      <ellipse cx="60" cy="96" rx="22" ry="14" fill="#7ec8f0" {...ink} />
      <circle cx="60" cy="58" r="22" fill="#ffd8bf" {...ink} />
      <CuteFace y={58} s={0.95} sleep={sleep} />
      {kind === 'run' || kind === 'jump' ? <path d="M40 96 L28 112 M80 96 L92 78" stroke="#4a3428" strokeWidth="4" strokeLinecap="round" /> : null}
      {kind === 'wave' ? <path d="M82 70 Q98 50 90 40" fill="none" stroke="#ffd8bf" strokeWidth="8" strokeLinecap="round" /> : null}
      {kind === 'hug' ? <circle cx="92" cy="78" r="12" fill="#ffd8bf" {...ink} /> : null}
    </Svg>
  )
}

function Face({ kind }: { kind: string }) {
  return (
    <Svg bg="#fff6ea">
      <circle cx="60" cy="62" r="32" fill="#ffd8bf" {...ink} />
      {kind === 'sad' ? (
        <g>
          <path d="M42 54 q8 8 14 0 M64 54 q8 8 14 0" fill="none" stroke="#4a3428" strokeWidth="3" strokeLinecap="round" />
          <path d="M46 78 Q60 68 74 78" fill="none" stroke="#4a3428" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : (
        <CuteFace y={60} s={1.15} />
      )}
    </Svg>
  )
}

function Body({ kind }: { kind: string }) {
  return (
    <Svg bg="#fff4ea">
      {kind === 'hand' ? (
        <path d="M40 96 V58 Q40 40 52 48 V36 Q52 26 62 34 V32 Q62 22 72 32 V40 Q82 28 84 46 V96 Z" fill="#ffd8bf" {...ink} />
      ) : kind === 'foot' ? (
        <ellipse cx="60" cy="72" rx="28" ry="18" fill="#ffd8bf" {...ink} />
      ) : kind === 'eyes' ? (
        <CuteFace y={62} s={1.4} />
      ) : kind === 'ear' ? (
        <g>
          <ellipse cx="60" cy="64" rx="22" ry="32" fill="#ffd8bf" {...ink} />
          <ellipse cx="60" cy="64" rx="12" ry="20" fill="#ffb3a0" />
        </g>
      ) : (
        <g>
          <circle cx="60" cy="62" r="30" fill="#ffd8bf" {...ink} />
          <ellipse cx="60" cy="70" rx="8" ry="6" fill="#f0a98a" />
        </g>
      )}
    </Svg>
  )
}

function Scene({ kind }: { kind: string }) {
  return (
    <Svg bg="#e9f8e4">
      <path d="M16 80 Q40 60 64 80 T112 80 V104 H16 Z" fill="#b7e39a" />
      {kind === 'sea' ? <path d="M16 78 Q36 68 56 78 T96 78" fill="none" stroke="#6bb6ff" strokeWidth="6" /> : null}
      {kind === 'school' ? <rect x="40" y="48" width="40" height="36" fill="#ffd7a8" {...ink} /> : null}
      {kind === 'zoo' || kind === 'farm' ? <circle cx="70" cy="62" r="14" fill="#f6a34a" {...ink} /> : null}
      <circle cx="86" cy="36" r="10" fill="#ffd447" />
    </Svg>
  )
}

function Shape({ kind }: { kind: string }) {
  return (
    <Svg bg="#fff8ee">
      {kind === 'heart' ? (
        <path d="M60 88 C20 62 28 32 60 48 C92 32 100 62 60 88 Z" fill="#ff5d8f" {...ink} />
      ) : (
        <circle cx="60" cy="64" r="28" fill="#7ad0ff" {...ink} />
      )}
    </Svg>
  )
}

function Spot({ color }: { color: string }) {
  return (
    <Svg bg="#fffaf3">
      <circle cx="60" cy="64" r="30" fill={color} {...ink} />
      <CuteFace y={64} s={1} />
    </Svg>
  )
}

export function Sticker({ code }: { code: string }) {
  const [family, a = '', b = '', c = ''] = code.split(':')
  if (family === 'pet') {
    const ear = (['cat', 'floppy', 'point', 'bunny', 'round', 'tiny'].includes(b) ? b : 'round') as 'cat' | 'floppy' | 'point' | 'bunny' | 'round' | 'tiny'
    const tail = (['curl', 'fluff', 'short', 'none'].includes(c) ? c : 'short') as 'curl' | 'fluff' | 'short' | 'none'
    return <Pet fur={`#${a}`} ear={ear} tail={tail} />
  }
  if (family === 'bird') return <Bird color={`#${a}`} />
  if (family === 'fish') return <Fish color={`#${a}`} />
  if (family === 'bug') return <Bug color={`#${a}`} wing={b !== '0'} />
  if (family === 'fruit') return <Fruit color={`#${a}`} />
  if (family === 'veg') return <Veg color={`#${a}`} long={b === 'long'} />
  if (family === 'meal') return <Meal kind={a} />
  if (family === 'ride') return <Ride kind={a} />
  if (family === 'sky') return <Sky kind={a} />
  if (family === 'wear') return <Wear kind={a} />
  if (family === 'home') return <Home kind={a} />
  if (family === 'tool') return <Tool kind={a} />
  if (family === 'plant') return <Plant kind={a} />
  if (family === 'kid') return <Kid kind={a} />
  if (family === 'face') return <Face kind={a} />
  if (family === 'body') return <Body kind={a} />
  if (family === 'scene') return <Scene kind={a} />
  if (family === 'shape') return <Shape kind={a} />
  if (family === 'spot') return <Spot color={`#${a}`} />
  return <Spot color="ffd447" />
}

export function stickerIcon(code: string): ComponentType {
  return function Icon() {
    return <Sticker code={code} />
  }
}
