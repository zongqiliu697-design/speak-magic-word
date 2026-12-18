import type { Level } from '../data/words'

export function Scenery({ level }: { level: Level }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {level === 'A' ? <Longzhong /> : null}
      {level === 'B' ? <River /> : null}
      {level === 'C' ? <Lanterns /> : null}
      {level === 'D' ? <Terrace /> : null}
    </div>
  )
}

function Longzhong() {
  return (
    <>
      <svg viewBox="0 0 800 420" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 250 C 120 210 180 230 280 200 C 380 170 460 190 560 160 C 660 130 740 150 800 120 V 420 H 0 Z" fill="#cfe8b0" />
        <path d="M0 300 C 140 270 220 290 340 250 C 460 210 560 240 680 200 C 740 184 780 190 800 176 V 420 H 0 Z" fill="#b7d98e" />
        <path d="M0 360 C 160 340 280 350 420 330 C 560 310 680 330 800 300 V 420 H 0 Z" fill="#d8efb4" />
      </svg>
      <Cottage className="bottom-10 left-[8%] h-36 w-40" />
      <Tree className="bottom-8 left-[28%] h-44 w-32" flower />
      <Tree className="bottom-6 right-[6%] h-52 w-36" flower />
      <Blossom className="top-8 left-10" />
      <Blossom className="top-16 right-20 scale-75" />
      <Blossom className="top-24 left-1/3 scale-90" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-[#9ec86a]" />
    </>
  )
}

function River() {
  return (
    <>
      <svg viewBox="0 0 800 420" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 180 C 160 140 240 160 400 120 C 560 80 680 110 800 70 V 420 H 0 Z" fill="#c9ecff" />
        <path d="M0 250 C 120 220 240 240 400 200 C 560 160 680 190 800 150 V 420 H 0 Z" fill="#9fd8f4" />
      </svg>
      <svg viewBox="0 0 80 80" className="absolute top-4 right-10 h-16 w-16">
        <circle cx="40" cy="40" r="16" fill="#fff6c4" />
        <circle cx="40" cy="40" r="22" fill="#ffd447" stroke="#4a3428" strokeWidth="3" />
        <circle cx="32" cy="32" r="6" fill="#fff" opacity="0.7" />
      </svg>
      <svg viewBox="0 0 140 70" className="absolute bottom-20 left-8 h-16 w-36">
        <path d="M10 46 Q 70 8 130 46 L 116 56 H 24 Z" fill="#d7a36a" stroke="#4a3428" strokeWidth="3" />
        <path d="M18 50 Q 70 22 122 50" fill="none" stroke="#f3d7a2" strokeWidth="3" />
        <path d="M68 46 V 14" stroke="#4a3428" strokeWidth="3" />
        <path d="M68 16 L 104 34 H 68 Z" fill="#fffdf8" stroke="#4a3428" strokeWidth="2" />
        <path d="M78 22 H 96" stroke="#e23b4a" strokeWidth="2" />
      </svg>
      <svg viewBox="0 0 800 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-8 h-28 w-full">
        <path d="M0 70 Q 80 20 160 70 T 320 70 T 480 70 T 640 70 T 800 70 V 160 H 0 Z" fill="#7ecbff" />
        <path d="M0 96 Q 90 70 180 96 T 360 96 T 540 96 T 720 96 T 900 96" fill="none" stroke="#fff" strokeWidth="6" opacity="0.55" />
        <path d="M40 118 Q 120 98 200 118 T 360 118" fill="none" stroke="#fff" strokeWidth="4" opacity="0.4" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-10 bg-[#f3d7a2]" />
    </>
  )
}

function Lanterns() {
  return (
    <>
      <svg viewBox="0 0 800 80" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-16 w-full">
        <path d="M0 18 Q 200 40 400 16 T 800 22" fill="none" stroke="#8d5a32" strokeWidth="4" />
        <path d="M0 36 Q 200 58 400 34 T 800 40" fill="none" stroke="#c9854a" strokeWidth="3" />
      </svg>
      <Lantern className="top-6 left-[8%] h-20 w-12" />
      <Lantern className="top-10 left-[28%] h-16 w-10" />
      <Lantern className="top-5 right-[22%] h-24 w-14" />
      <Lantern className="top-12 right-[8%] h-16 w-10" />
      <Lantern className="bottom-20 left-[18%] h-14 w-9" />
      <div className="absolute inset-x-0 bottom-0 h-12 bg-[#f3c9a0]" />
    </>
  )
}

function Terrace() {
  return (
    <>
      <svg viewBox="0 0 800 420" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 210 C 140 170 240 190 380 150 C 520 110 640 150 800 100 V 280 C 640 250 500 270 360 240 C 220 210 120 230 0 260 Z" fill="#6a4bb8" opacity="0.55" />
        <path d="M80 160 C 160 130 220 150 280 130 C 340 110 380 130 430 120 C 380 150 300 150 240 170 C 170 190 120 180 80 160 Z" fill="#c9b6ff" opacity="0.35" />
      </svg>
      {Array.from({ length: 18 }, (_, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-white"
          style={{
            left: `${(index * 17) % 96}%`,
            top: `${8 + ((index * 23) % 48)}%`,
            width: 3 + (index % 3),
            height: 3 + (index % 3),
            opacity: 0.85,
            boxShadow: '0 0 8px #fff',
          }}
        />
      ))}
      <svg viewBox="0 0 80 80" className="absolute top-4 right-8 h-20 w-20">
        <path d="M50 12 A 28 28 0 1 0 50 68 A 18 18 0 1 1 50 12 Z" fill="#ffe27a" />
        <path d="M46 20 A 16 16 0 1 0 46 56 A 10 10 0 1 1 46 20 Z" fill="#fff6c8" opacity="0.45" />
      </svg>
      <svg viewBox="0 0 800 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-8 h-16 w-full">
        <path d="M0 40 H 800" stroke="#e2c36a" strokeWidth="6" />
        <path d="M40 40 V 70 M 120 40 V 78 M 200 40 V 66 M 280 40 V 78 M 360 40 V 64 M 440 40 V 78 M 520 40 V 66 M 600 40 V 78 M 680 40 V 64 M 760 40 V 76" stroke="#d7b45a" strokeWidth="4" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-10 bg-[#2a1468]" />
    </>
  )
}

function Tree({ className, flower }: { className: string; flower?: boolean }) {
  return (
    <svg viewBox="0 0 90 140" className={`absolute ${className}`}>
      <rect x="40" y="78" width="12" height="48" rx="5" fill="#8d5a32" stroke="#4a3428" strokeWidth="2" />
      <ellipse cx="46" cy="58" rx="32" ry="38" fill={flower ? '#ffb7c8' : '#3cbe6a'} stroke="#4a3428" strokeWidth="3" />
      <ellipse cx="34" cy="46" rx="14" ry="16" fill={flower ? '#ffd0dc' : '#7dce6a'} opacity="0.85" />
      {flower ? <circle cx="30" cy="50" r="4" fill="#fff" /> : null}
      {flower ? <circle cx="52" cy="40" r="4.5" fill="#fff" /> : null}
      {flower ? <circle cx="58" cy="62" r="3.5" fill="#fff6ea" /> : null}
      {flower ? <circle cx="38" cy="70" r="3" fill="#ffe0ea" /> : null}
    </svg>
  )
}

function Blossom({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`absolute h-10 w-10 ${className}`}>
      <circle cx="24" cy="24" r="7" fill="#ff8fab" />
      <circle cx="14" cy="18" r="6" fill="#ffd0dc" />
      <circle cx="34" cy="18" r="6" fill="#ffd0dc" />
      <circle cx="18" cy="34" r="6" fill="#fff" />
      <circle cx="32" cy="32" r="5" fill="#ffe0ea" />
      <circle cx="24" cy="24" r="2.4" fill="#ffd447" />
    </svg>
  )
}

function Cottage({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 160 140" className={`absolute ${className}`}>
      <path d="M18 78 L 80 28 L 142 78" fill="#c9854a" stroke="#4a3428" strokeWidth="3" />
      <path d="M36 70 L 80 38 L 124 70" fill="#e2a15a" />
      <rect x="40" y="74" width="80" height="48" fill="#f6e7c8" stroke="#4a3428" strokeWidth="3" />
      <rect x="70" y="90" width="20" height="32" rx="2" fill="#8d5a32" stroke="#4a3428" strokeWidth="2" />
      <rect x="50" y="86" width="14" height="14" fill="#9fd4ee" stroke="#4a3428" strokeWidth="2" />
      <rect x="96" y="86" width="14" height="14" fill="#9fd4ee" stroke="#4a3428" strokeWidth="2" />
      <path d="M48 78 Q 80 66 112 78" fill="none" stroke="#8d5a32" strokeWidth="3" />
    </svg>
  )
}

function Lantern({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 80" className={`absolute ${className}`}>
      <path d="M24 2 V 14" stroke="#4a3428" strokeWidth="2" />
      <rect x="16" y="10" width="16" height="6" rx="2" fill="#e2c36a" stroke="#4a3428" strokeWidth="1.6" />
      <path d="M8 22 H 40 L 34 58 H 14 Z" fill="#e23b4a" stroke="#4a3428" strokeWidth="2.2" />
      <path d="M14 28 H 34 M 16 40 H 32" stroke="#ffd0c8" strokeWidth="2" opacity="0.8" />
      <rect x="18" y="30" width="12" height="16" rx="3" fill="#ffe7a3" />
      <path d="M18 58 H 30 L 24 72 Z" fill="#ffd447" stroke="#4a3428" strokeWidth="2" />
    </svg>
  )
}
