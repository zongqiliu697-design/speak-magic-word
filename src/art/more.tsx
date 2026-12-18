import type { ReactNode } from 'react'
import type { MonsterKind } from '../data/stages'

const INK = '#5c4638'

function Paints({ id, light, deep }: { id: string; light: string; deep: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fff" />
        <stop offset="22%" stopColor={light} />
        <stop offset="100%" stopColor={deep} />
      </linearGradient>
      <radialGradient id={`${id}-skin`} cx="32%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#fff8f2" />
        <stop offset="46%" stopColor="#ffd4b8" />
        <stop offset="100%" stopColor="#efaa86" />
      </radialGradient>
    </defs>
  )
}

function Face({ x, y, down = false, s = 1 }: { x: number; y: number; down?: boolean; s?: number }) {
  const g = 16 * s
  if (down) {
    return (
      <g>
        <path d={`M${x - g - 2 * s} ${y} q ${9 * s} ${10 * s} ${18 * s} 0`} fill="none" stroke={INK} strokeWidth={3 * s} strokeLinecap="round" />
        <path d={`M${x + g - 16 * s} ${y} q ${9 * s} ${10 * s} ${18 * s} 0`} fill="none" stroke={INK} strokeWidth={3 * s} strokeLinecap="round" />
        <path d={`M${x - 8 * s} ${y + 18 * s} q ${8 * s} ${6 * s} ${16 * s} 0`} fill="none" stroke={INK} strokeWidth={2.4 * s} strokeLinecap="round" />
        <ellipse cx={x - g - 6 * s} cy={y + 10 * s} rx={6 * s} ry={3 * s} fill="#ff9eb5" opacity="0.85" />
        <ellipse cx={x + g + 6 * s} cy={y + 10 * s} rx={6 * s} ry={3 * s} fill="#ff9eb5" opacity="0.85" />
      </g>
    )
  }
  return (
    <g>
      <path d={`M${x - g - 6 * s} ${y - 16 * s} q ${8 * s} -8 ${16 * s} 1`} fill="none" stroke={INK} strokeWidth={2.6 * s} strokeLinecap="round" />
      <path d={`M${x + g + 6 * s} ${y - 16 * s} q ${-8 * s} -8 ${-16 * s} 1`} fill="none" stroke={INK} strokeWidth={2.6 * s} strokeLinecap="round" />
      <ellipse cx={x - g} cy={y} rx={11.5 * s} ry={14 * s} fill="#fff" stroke={INK} strokeWidth={2.6 * s} />
      <ellipse cx={x + g} cy={y} rx={11.5 * s} ry={14 * s} fill="#fff" stroke={INK} strokeWidth={2.6 * s} />
      <ellipse cx={x - g + 0.4 * s} cy={y + 0.6 * s} rx={6.6 * s} ry={8 * s} fill="#e8a15a" />
      <ellipse cx={x + g + 0.4 * s} cy={y + 0.6 * s} rx={6.6 * s} ry={8 * s} fill="#e8a15a" />
      <ellipse cx={x - g + 1.1 * s} cy={y + 1.6 * s} rx={3.6 * s} ry={4.5 * s} fill="#241810" />
      <ellipse cx={x + g + 1.1 * s} cy={y + 1.6 * s} rx={3.6 * s} ry={4.5 * s} fill="#241810" />
      <circle cx={x - g - 2.8 * s} cy={y - 4.4 * s} r={3.5 * s} fill="#fff" />
      <circle cx={x + g - 2.8 * s} cy={y - 4.4 * s} r={3.5 * s} fill="#fff" />
      <circle cx={x - g + 2.4 * s} cy={y + 3.6 * s} r={1.6 * s} fill="#fff" />
      <circle cx={x + g + 2.4 * s} cy={y + 3.6 * s} r={1.6 * s} fill="#fff" />
      <ellipse cx={x - g - 12 * s} cy={y + 12 * s} rx={7 * s} ry={3.6 * s} fill="#ff8fab" opacity="0.82" />
      <ellipse cx={x + g + 12 * s} cy={y + 12 * s} rx={7 * s} ry={3.6 * s} fill="#ff8fab" opacity="0.82" />
      <path d={`M${x - 8 * s} ${y + 16 * s} Q ${x} ${y + 26 * s} ${x + 9 * s} ${y + 16 * s}`} fill="#ff7d86" stroke={INK} strokeWidth={2 * s} strokeLinejoin="round" />
      <path d={`M${x - 3 * s} ${y + 18.5 * s} Q ${x} ${y + 22 * s} ${x + 3.5 * s} ${y + 18.5 * s}`} fill="#fff" opacity="0.55" />
    </g>
  )
}

function Bamboo({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="bamboo" light="#b6f08a" deep="#2f9d4a" />
      <ellipse cx="100" cy="198" rx="52" ry="8" fill="#5c463826" />
      <path d="M46 168 Q 24 146 34 124 Q 50 140 56 166 Z" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <path d="M154 164 Q 178 140 166 118 Q 150 138 146 166 Z" fill="#43c56e" stroke={INK} strokeWidth="2" />
      <rect x="46" y="108" width="16" height="84" rx="8" fill="#3cbe55" stroke={INK} strokeWidth="2" />
      <path d="M48 132 H 60 M 48 156 H 60" stroke="#1f7a38" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="138" y="96" width="16" height="96" rx="8" fill="#2f9d4a" stroke={INK} strokeWidth="2" />
      <path d="M140 122 H 152 M 140 148 H 152" stroke="#1f7a38" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="84" y="62" width="32" height="130" rx="16" fill="url(#bamboo)" stroke={INK} strokeWidth="2.5" />
      <path d="M88 96 H 112 M 88 126 H 112 M 88 156 H 112" stroke="#1f7a38" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="100" cy="84" rx="8" ry="16" fill="#fff" opacity="0.35" />
      <path d="M100 62 C 82 34 58 22 48 16 C 74 30 88 46 100 60 Z" fill="#8ee07a" stroke={INK} strokeWidth="2" />
      <path d="M100 60 C 124 30 156 18 168 10 C 140 28 120 46 104 58 Z" fill="#2f9d4a" stroke={INK} strokeWidth="2" />
      <Face x={100} y={118} down={down} s={0.78} />
    </g>
  )
}

function Goose({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="goose" light="#ffffff" deep="#efeae0" />
      <ellipse cx="96" cy="188" rx="54" ry="8" fill="#5c463826" />
      <path d="M34 128 C 14 108 18 82 46 88 C 26 104 30 126 48 134 Z" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <path d="M28 116 C 22 132 30 146 48 140 Z" fill="#2c2420" />
      <ellipse cx="92" cy="136" rx="48" ry="34" fill="url(#goose)" stroke={INK} strokeWidth="2.5" />
      <path d="M64 122 C 86 102 112 112 106 134 C 92 120 76 122 64 122 Z" fill="#f7f4ee" stroke={INK} strokeWidth="2" />
      <path d="M122 124 C 138 96 154 72 166 52 C 150 64 140 92 132 124 Z" fill="#fffdf8" stroke={INK} strokeWidth="2.4" />
      <circle cx="166" cy="46" r="18" fill="#fff" stroke={INK} strokeWidth="2.4" />
      {down ? (
        <path d="M156 44 q 7 6 14 0" fill="none" stroke={INK} strokeWidth="2.2" />
      ) : (
        <>
          <circle cx="172" cy="46" r="8" fill="#e8a15a" />
          <circle cx="173" cy="47" r="4.2" fill="#241810" />
          <circle cx="169" cy="43" r="2.6" fill="#fff" />
          <circle cx="174" cy="48" r="1.2" fill="#fff" />
        </>
      )}
      <path d="M180 48 L 200 40 L 182 62 Z" fill="#f08a24" stroke={INK} strokeWidth="2" />
      <ellipse cx="64" cy="170" rx="16" ry="7" fill="#f08a24" stroke={INK} strokeWidth="2" />
      <ellipse cx="114" cy="174" rx="16" ry="7" fill="#f08a24" stroke={INK} strokeWidth="2" />
    </g>
  )
}

function Melon({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="melon" light="#b6e98a" deep="#3cbe55" />
      <ellipse cx="100" cy="190" rx="40" ry="7" fill="#5c463826" />
      <path d="M58 140 Q 34 150 40 128" fill="none" stroke="#7dce6a" strokeWidth="10" strokeLinecap="round" />
      <path d="M142 140 Q 166 150 160 128" fill="none" stroke="#7dce6a" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="100" cy="124" rx="52" ry="62" fill="url(#melon)" stroke={INK} strokeWidth="2.6" />
      <path d="M70 96 Q 82 88 88 100 M 112 100 Q 118 88 130 96" fill="none" stroke="#fff" strokeWidth="3" opacity="0.55" strokeLinecap="round" />
      <path d="M100 62 C 112 36 132 30 128 48 C 118 44 108 52 100 64 Z" fill="#ffd86a" stroke={INK} strokeWidth="2" />
      <path d="M100 64 C 84 40 78 28 92 24 C 96 40 100 52 100 64 Z" fill="#43c56e" stroke={INK} strokeWidth="1.8" />
      <Face x={100} y={124} down={down} s={0.9} />
    </g>
  )
}

function Lion({ down }: { down: boolean }) {
  const curls = [
    [64, 58],
    [92, 40],
    [124, 44],
    [148, 66],
    [52, 86],
    [156, 96],
  ]
  return (
    <g>
      <Paints id="lion" light="#f7f1e4" deep="#d9c8a4" />
      <ellipse cx="100" cy="198" rx="56" ry="8" fill="#5c463826" />
      <ellipse cx="68" cy="186" rx="22" ry="12" fill="#e7dcc4" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="124" cy="188" rx="20" ry="11" fill="#e7dcc4" stroke={INK} strokeWidth="2.2" />
      <path d="M58 170 C 44 132 60 108 84 104 H 126 C 150 110 162 140 144 176 Z" fill="url(#lion)" stroke={INK} strokeWidth="2.5" />
      {curls.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="16" fill="#ead7ae" stroke={INK} strokeWidth="2" />
      ))}
      <circle cx="104" cy="82" r="28" fill="url(#lion-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M86 48 Q 104 28 122 48" fill="none" stroke="#e23b4a" strokeWidth="5" strokeLinecap="round" />
      <path d="M126 158 C 148 150 158 166 146 174" fill="#e7dcc4" stroke={INK} strokeWidth="2.2" />
      <circle cx="164" cy="170" r="18" fill="#e23b4a" stroke={INK} strokeWidth="2.3" />
      <path d="M164 158 V 182 M 152 170 H 176" stroke="#e2c36a" strokeWidth="3" strokeLinecap="round" />
      <Face x={104} y={84} down={down} s={0.78} />
    </g>
  )
}

function Reed({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="reed" light="#fff6e0" deep="#e2c98a" />
      <ellipse cx="100" cy="198" rx="34" ry="7" fill="#5c463826" />
      <path d="M98 196 V 108" stroke="#3cbe6a" strokeWidth="12" strokeLinecap="round" />
      <path d="M98 196 V 108" stroke="#1f7a38" strokeWidth="2" />
      <path d="M98 148 C 62 136 48 168 80 176" fill="#7dce6a" stroke={INK} strokeWidth="2" />
      <path d="M106 162 C 146 148 160 180 124 188" fill="#43c56e" stroke={INK} strokeWidth="2" />
      <ellipse cx="70" cy="86" rx="28" ry="24" fill="#fff3d2" stroke={INK} strokeWidth="2" />
      <ellipse cx="130" cy="82" rx="28" ry="24" fill="#ffe7b0" stroke={INK} strokeWidth="2" />
      <ellipse cx="100" cy="68" rx="34" ry="30" fill="url(#reed)" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="86" cy="54" rx="12" ry="7" fill="#fff" opacity="0.6" />
      <Face x={100} y={70} down={down} s={0.74} />
    </g>
  )
}

function Fishlet({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="fishlet" light="#b9e4ff" deep="#2f8fd0" />
      <ellipse cx="108" cy="188" rx="48" ry="8" fill="#8fd4ff55" />
      <path d="M48 118 C 12 90 12 156 52 146 C 30 136 32 108 48 118 Z" fill="#7ec8f0" stroke={INK} strokeWidth="2.3" />
      <path d="M54 142 C 22 164 26 188 62 168 Z" fill="#d4f1ff" stroke={INK} strokeWidth="2" />
      <ellipse cx="112" cy="118" rx="56" ry="40" fill="url(#fishlet)" stroke={INK} strokeWidth="2.6" />
      <path d="M90 90 C 120 68 150 84 148 106" fill="none" stroke="#fff" strokeWidth="5" opacity="0.65" strokeLinecap="round" />
      <path d="M78 108 Q 104 98 126 112" fill="none" stroke="#1d6ea8" strokeWidth="2.2" opacity="0.4" />
      <path d="M76 132 Q 106 120 130 134" fill="none" stroke="#1d6ea8" strokeWidth="2.2" opacity="0.4" />
      <path d="M112 82 C 136 58 158 84 136 100 Z" fill="#8fd4ff" stroke={INK} strokeWidth="2" />
      <path d="M100 150 C 124 170 152 156 138 140 Z" fill="#9fd4ee" stroke={INK} strokeWidth="2" />
      <circle cx="148" cy="110" r="15" fill="#fff" stroke={INK} strokeWidth="2.3" />
      {down ? (
        <path d="M138 110 q 8 7 16 0" fill="none" stroke={INK} strokeWidth="2.4" />
      ) : (
        <>
          <circle cx="152" cy="112" r="8" fill="#e8a15a" />
          <circle cx="153" cy="113" r="4.2" fill="#241810" />
          <circle cx="149" cy="109" r="2.6" fill="#fff" />
          <circle cx="154" cy="114" r="1.2" fill="#fff" />
        </>
      )}
      <path d="M164 122 Q 186 132 172 146" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}

function Drum({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="drum" light="#ff6d6a" deep="#d23b42" />
      <ellipse cx="100" cy="188" rx="46" ry="8" fill="#5c463826" />
      <path d="M48 150 L 40 118" stroke="#c9854a" strokeWidth="5" strokeLinecap="round" />
      <path d="M152 150 L 164 116" stroke="#c9854a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="38" cy="114" r="7" fill="#f4efe4" stroke={INK} strokeWidth="2" />
      <circle cx="166" cy="112" r="7" fill="#f4efe4" stroke={INK} strokeWidth="2" />
      <path d="M58 96 H 142 C 156 120 156 156 142 176 H 58 C 44 156 44 120 58 96 Z" fill="url(#drum)" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="100" cy="96" rx="42" ry="14" fill="#f6e2b0" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="100" cy="176" rx="42" ry="12" fill="#e2c36a" stroke={INK} strokeWidth="2.2" />
      <path d="M78 120 V 160 M 122 120 V 160" stroke="#ffd0c8" strokeWidth="2" opacity="0.7" />
      <Face x={100} y={136} down={down} s={0.85} />
    </g>
  )
}

function WindEarl({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="earl" light="#ffffff" deep="#b7e4f6" />
      <ellipse cx="100" cy="198" rx="52" ry="8" fill="#5c463826" />
      <path d="M36 124 Q 8 96 30 74" fill="none" stroke="#d4f1ff" strokeWidth="16" strokeLinecap="round" />
      <path d="M36 124 Q 8 96 30 74" fill="none" stroke={INK} strokeWidth="2.2" />
      <path d="M164 122 Q 194 92 172 70" fill="none" stroke="#d4f1ff" strokeWidth="16" strokeLinecap="round" />
      <path d="M164 122 Q 194 92 172 70" fill="none" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="64" cy="156" rx="38" ry="28" fill="#e7f7ff" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="138" cy="158" rx="40" ry="30" fill="url(#earl)" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="100" cy="118" rx="46" ry="36" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path d="M74 150 Q 100 178 128 150" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="86" cy="104" rx="12" ry="7" fill="#fff" opacity="0.8" />
      <Face x={100} y={116} down={down} s={0.88} />
    </g>
  )
}

function FlowerLamp({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="lotus" light="#ffd6e6" deep="#f070a0" />
      <ellipse cx="100" cy="198" rx="26" ry="6" fill="#5c463826" />
      <path d="M100 6 V 26" stroke="#8d5a32" strokeWidth="3" />
      <rect x="76" y="22" width="48" height="12" rx="4" fill="#e2c36a" stroke={INK} strokeWidth="2" />
      <path d="M100 36 L 46 92 L 70 146 L 100 162 Z" fill="#ffb7cf" stroke={INK} strokeWidth="2.2" />
      <path d="M100 36 L 154 92 L 130 146 L 100 162 Z" fill="#ff8eb8" stroke={INK} strokeWidth="2.2" />
      <path d="M100 40 L 72 78 L 84 140 L 100 156 L 116 140 L 128 78 Z" fill="url(#lotus)" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="100" cy="104" rx="26" ry="32" fill="#fff6c8" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="90" cy="88" rx="8" ry="5" fill="#fff" opacity="0.75" />
      <Face x={100} y={106} down={down} s={0.7} />
      <path d="M90 158 H 110 L 100 184 Z" fill="#ffd447" stroke={INK} strokeWidth="2" />
    </g>
  )
}

function Sugar({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="sugar" light="#ffe7b8" deep="#f0a03a" />
      <ellipse cx="100" cy="198" rx="22" ry="6" fill="#5c463826" />
      <path d="M100 196 V 170" stroke="#c9854a" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M100 34 C 76 34 62 54 62 74 C 62 88 74 98 74 98 C 48 112 42 138 56 154 C 66 142 80 136 90 140 L 80 170 H 94 L 100 146 L 106 170 H 120 L 110 140 C 120 136 134 142 144 154 C 158 138 152 112 126 98 C 126 98 138 88 138 74 C 138 54 124 34 100 34 Z"
        fill="url(#sugar)"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M76 56 Q 96 44 112 60" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
      <Face x={100} y={74} down={down} s={0.72} />
    </g>
  )
}

function Hydrangea({ down }: { down: boolean }) {
  const petals = [
    [100, 70],
    [136, 92],
    [136, 132],
    [100, 152],
    [64, 132],
    [64, 92],
  ]
  return (
    <g>
      <Paints id="ball" light="#d7c6ff" deep="#f7a8c8" />
      <ellipse cx="100" cy="190" rx="34" ry="6" fill="#5c463826" />
      {petals.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="26" fill="url(#ball)" stroke={INK} strokeWidth="1.8" />
      ))}
      <circle cx="100" cy="112" r="28" fill="#fff6fb" stroke={INK} strokeWidth="2.2" />
      <Face x={100} y={112} down={down} s={0.75} />
    </g>
  )
}

function Gatekeeper({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="gate" light="#ffd0a8" deep="#e25b55" />
      <ellipse cx="86" cy="198" rx="40" ry="7" fill="#5c463826" />
      <ellipse cx="66" cy="190" rx="14" ry="6" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <ellipse cx="108" cy="190" rx="14" ry="6" fill="#2c2420" stroke={INK} strokeWidth="2" />
      <path d="M52 166 C 38 128 54 104 72 98 H 108 C 124 104 136 130 122 166 Z" fill="url(#gate)" stroke={INK} strokeWidth="2.4" />
      <path d="M116 46 V 138" stroke="#8d5a32" strokeWidth="5" strokeLinecap="round" />
      <path d="M118 50 H 188 V 112 H 118 Z" fill="#e23b4a" stroke={INK} strokeWidth="2.3" />
      <circle cx="152" cy="80" r="14" fill="#ffd86a" stroke={INK} strokeWidth="1.8" />
      <circle cx="152" cy="80" r="5" fill="#fff6c8" />
      <circle cx="90" cy="72" r="26" fill="url(#gate-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M64 66 Q 90 40 116 66 Q 104 54 90 50 Q 76 54 64 66 Z" fill="#c4473e" stroke={INK} strokeWidth="2.2" />
      <path d="M90 40 V 24" stroke="#e23b4a" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="90" cy="22" rx="8" ry="5" fill="#e23b4a" stroke={INK} strokeWidth="1.6" />
      <Face x={90} y={76} down={down} s={0.74} />
    </g>
  )
}

function Beidou({ down }: { down: boolean }) {
  const stars = [
    [34, 78],
    [88, 34],
    [150, 72],
    [96, 122],
    [168, 146],
    [176, 176],
    [148, 202],
  ]
  const line = stars.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`).join(' ')
  return (
    <g>
      <Paints id="dipper" light="#fff6c8" deep="#e2c36a" />
      <path d={line} fill="none" stroke="#ffd86a" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M34 78 L 88 34 L 150 72 L 96 122 Z" fill="#6a56c8" opacity="0.22" />
      {stars.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="10" fill="#fff6c8" stroke={INK} strokeWidth="2" />
          <circle cx={x - 2} cy={y - 2} r="2.4" fill="#fff" />
        </g>
      ))}
      <ellipse cx="92" cy="78" rx="26" ry="22" fill="url(#dipper-skin)" stroke={INK} strokeWidth="2.2" />
      <Face x={92} y={76} down={down} s={0.52} />
    </g>
  )
}

function MoonBoat({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="moonboat" light="#fff6c4" deep="#f0c14a" />
      <path d="M24 196 Q 100 214 176 196" fill="none" stroke="#9fd4ee" strokeWidth="10" strokeLinecap="round" />
      <path d="M161 49 A 70 70 0 1 0 161 161 A 58 58 0 0 1 161 49 Z" fill="url(#moonboat)" stroke={INK} strokeWidth="2.6" />
      <path d="M78 78 A 28 40 0 0 0 74 132" fill="none" stroke="#fff" strokeWidth="5" opacity="0.45" strokeLinecap="round" />
      <circle cx="98" cy="104" r="20" fill="url(#moonboat-skin)" stroke={INK} strokeWidth="2.2" />
      <Face x={98} y={104} down={down} s={0.55} />
    </g>
  )
}

function Cloudling({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="cloudling" light="#fffdf8" deep="#f6e2b0" />
      <ellipse cx="100" cy="196" rx="44" ry="7" fill="#5c463826" />
      <ellipse cx="68" cy="142" rx="44" ry="34" fill="#e2c36a" />
      <ellipse cx="132" cy="138" rx="48" ry="36" fill="#e2c36a" />
      <ellipse cx="100" cy="108" rx="46" ry="36" fill="#e2c36a" />
      <ellipse cx="68" cy="142" rx="38" ry="28" fill="#fff" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="132" cy="138" rx="42" ry="30" fill="url(#cloudling)" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="100" cy="108" rx="40" ry="30" fill="#fffdf8" stroke={INK} strokeWidth="2.4" />
      <path d="M64 160 Q 100 196 138 156" fill="#f6e7c0" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="86" cy="96" rx="12" ry="7" fill="#fff" opacity="0.8" />
      <Face x={100} y={110} down={down} s={0.82} />
    </g>
  )
}

function StarOfficial({ down }: { down: boolean }) {
  return (
    <g>
      <Paints id="officer" light="#4a3a96" deep="#241454" />
      <ellipse cx="100" cy="198" rx="46" ry="7" fill="#5c463826" />
      <ellipse cx="76" cy="190" rx="14" ry="6" fill="#1a1038" stroke={INK} strokeWidth="2" />
      <ellipse cx="124" cy="190" rx="14" ry="6" fill="#1a1038" stroke={INK} strokeWidth="2" />
      <path d="M64 168 C 50 128 66 104 84 98 H 120 C 140 104 154 132 138 168 Z" fill="url(#officer)" stroke={INK} strokeWidth="2.5" />
      <path d="M92 112 H 112 L 106 156 H 98 Z" fill="#e2c36a" />
      <path d="M86 132 l2 5 h5 l-4 3 2 5-5-3-5 3 2-5-4-3 h5 z" fill="#fff6c8" />
      <circle cx="100" cy="74" r="28" fill="url(#officer-skin)" stroke={INK} strokeWidth="2.4" />
      <path d="M66 58 H 134 L 124 28 H 76 Z" fill="#1a1038" stroke={INK} strokeWidth="2.4" />
      <rect x="86" y="12" width="28" height="18" rx="3" fill="#1a1038" stroke={INK} strokeWidth="2" />
      <path d="M100 8 l4 8 h8 l-6 5 2 8-8-5-8 5 2-8-6-5 h8 z" fill="#ffd86a" stroke={INK} strokeWidth="1.3" />
      <path d="M88 104 Q 100 116 112 104" fill="#fff" stroke={INK} strokeWidth="1.7" />
      <Face x={100} y={78} down={down} s={0.78} />
    </g>
  )
}

export const MORE_ART: Partial<Record<MonsterKind, (down: boolean) => ReactNode>> = {
  bamboo: (down) => <Bamboo down={down} />,
  goose: (down) => <Goose down={down} />,
  melon: (down) => <Melon down={down} />,
  lion: (down) => <Lion down={down} />,
  reed: (down) => <Reed down={down} />,
  fishlet: (down) => <Fishlet down={down} />,
  drum: (down) => <Drum down={down} />,
  windearl: (down) => <WindEarl down={down} />,
  flowerlamp: (down) => <FlowerLamp down={down} />,
  sugar: (down) => <Sugar down={down} />,
  hydrangea: (down) => <Hydrangea down={down} />,
  gatekeeper: (down) => <Gatekeeper down={down} />,
  beidou: (down) => <Beidou down={down} />,
  moonboat: (down) => <MoonBoat down={down} />,
  cloudling: (down) => <Cloudling down={down} />,
  starofficial: (down) => <StarOfficial down={down} />,
}
