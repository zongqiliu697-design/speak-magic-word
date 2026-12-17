import type { Level } from '../data/words'

export function Scenery({ level }: { level: Level }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {level === 'A' ? <Forest /> : null}
      {level === 'B' ? <Beach /> : null}
      {level === 'C' ? <Candy /> : null}
      {level === 'D' ? <Sky /> : null}
    </div>
  )
}

function Forest() {
  return (
    <>
      <Cloud className="top-4 left-6" />
      <Cloud className="top-8 right-10 scale-75" />
      <Tree className="bottom-10 left-1 h-28 w-20" />
      <Tree className="bottom-12 right-2 h-36 w-24" />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-[#b6e38a]" />
    </>
  )
}

function Beach() {
  return (
    <>
      <svg viewBox="0 0 80 80" className="absolute top-3 right-6 h-14 w-14">
        <circle cx="40" cy="40" r="22" fill="#ffd447" stroke="#4a3428" strokeWidth="3" />
      </svg>
      <svg viewBox="0 0 800 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-10 h-24 w-full">
        <path d="M0 70 Q80 20 160 70 T320 70 T480 70 T640 70 T800 70 V160 H0 Z" fill="#7ecbff" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-14 bg-[#ffe3a3]" />
    </>
  )
}

function Candy() {
  return (
    <>
      <Lolly className="bottom-12 left-2 h-28 w-16" color="#ff8fb8" />
      <Lolly className="bottom-16 right-4 h-32 w-16" color="#c9b6ff" />
      <div className="absolute top-6 left-1/3 h-5 w-5 rounded-full bg-white" />
      <div className="absolute top-4 right-1/3 h-7 w-7 rounded-full bg-white" />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-[#ffd0ea]" />
    </>
  )
}

function Sky() {
  return (
    <>
      {Array.from({ length: 18 }, (_, index) => (
        <span
          key={index}
          className="absolute h-1.5 w-1.5 rounded-full bg-white"
          style={{ left: `${(index * 17) % 100}%`, top: `${(index * 29) % 70}%`, opacity: 0.85 }}
        />
      ))}
      <svg viewBox="0 0 80 80" className="absolute top-4 right-8 h-14 w-14">
        <circle cx="34" cy="40" r="22" fill="#ffe27a" />
        <circle cx="46" cy="36" r="18" fill="#241454" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-12 bg-[#3a2078]" />
    </>
  )
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 60" className={`absolute h-10 w-20 ${className}`}>
      <ellipse cx="42" cy="36" rx="24" ry="16" fill="#fff" opacity="0.9" />
      <ellipse cx="70" cy="34" rx="28" ry="18" fill="#fff" opacity="0.9" />
    </svg>
  )
}

function Tree({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 80 120" className={`absolute ${className}`}>
      <rect x="34" y="70" width="12" height="36" rx="4" fill="#8d5a32" />
      <ellipse cx="40" cy="48" rx="28" ry="34" fill="#3cbe6a" stroke="#2d8a4c" strokeWidth="3" />
    </svg>
  )
}

function Lolly({ className, color }: { className: string; color: string }) {
  return (
    <svg viewBox="0 0 70 140" className={`absolute ${className}`}>
      <rect x="31" y="48" width="8" height="80" rx="4" fill="#fff" stroke="#4a3428" strokeWidth="3" />
      <circle cx="35" cy="34" r="24" fill={color} stroke="#4a3428" strokeWidth="3" />
      <circle cx="28" cy="26" r="6" fill="#fff" opacity="0.7" />
    </svg>
  )
}
