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
      <Blossom className="top-6 left-8" />
      <Blossom className="top-10 right-16 scale-75" />
      <Tree className="bottom-12 left-1 h-32 w-24" flower />
      <Tree className="bottom-14 right-2 h-40 w-28" flower />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-[#c6e7a4]" />
    </>
  )
}

function River() {
  return (
    <>
      <svg viewBox="0 0 80 80" className="absolute top-3 right-8 h-14 w-14">
        <circle cx="40" cy="40" r="18" fill="#ffd447" stroke="#4a3428" strokeWidth="3" />
      </svg>
      <svg viewBox="0 0 120 50" className="absolute bottom-16 left-6 h-12 w-28">
        <path d="M8 34 Q60 8 112 34 L100 42 H20 Z" fill="#c9864a" stroke="#4a3428" strokeWidth="3" />
        <path d="M58 34 V12" stroke="#4a3428" strokeWidth="3" />
        <path d="M58 14 L86 28 H58 Z" fill="#fff" stroke="#4a3428" strokeWidth="2" />
      </svg>
      <svg viewBox="0 0 800 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-10 h-24 w-full">
        <path d="M0 70 Q80 20 160 70 T320 70 T480 70 T640 70 T800 70 V160 H0 Z" fill="#7ecbff" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-12 bg-[#f3d7a2]" />
    </>
  )
}

function Lanterns() {
  return (
    <>
      <Lantern className="top-4 left-6 h-16 w-10" />
      <Lantern className="top-8 right-8 h-20 w-12" />
      <Lantern className="bottom-16 left-1/3 h-14 w-9" />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-[#f3c9a0]" />
    </>
  )
}

function Terrace() {
  return (
    <>
      {Array.from({ length: 16 }, (_, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-white"
          style={{ left: `${(index * 19) % 100}%`, top: `${(index * 23) % 62}%`, width: 3 + (index % 3), height: 3 + (index % 3), opacity: 0.9 }}
        />
      ))}
      <svg viewBox="0 0 80 80" className="absolute top-4 right-8 h-16 w-16">
        <path d="M48 14 A24 24 0 1 0 48 66 A16 16 0 1 1 48 14 Z" fill="#ffe27a" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-12 bg-[#3a2078]" />
    </>
  )
}

function Tree({ className, flower }: { className: string; flower?: boolean }) {
  return (
    <svg viewBox="0 0 80 120" className={`absolute ${className}`}>
      <rect x="34" y="70" width="12" height="36" rx="4" fill="#8d5a32" />
      <ellipse cx="40" cy="48" rx="28" ry="34" fill={flower ? '#ffd0dc' : '#3cbe6a'} stroke="#4a3428" strokeWidth="3" />
      {flower ? <circle cx="28" cy="40" r="4" fill="#fff" /> : null}
      {flower ? <circle cx="48" cy="34" r="4" fill="#fff" /> : null}
    </svg>
  )
}

function Blossom({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`absolute h-8 w-8 ${className}`}>
      <circle cx="20" cy="20" r="6" fill="#ff8fab" />
      <circle cx="12" cy="16" r="5" fill="#ffd0dc" />
      <circle cx="28" cy="16" r="5" fill="#ffd0dc" />
      <circle cx="20" cy="28" r="5" fill="#fff" />
    </svg>
  )
}

function Lantern({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 70" className={`absolute ${className}`}>
      <path d="M20 4 V14" stroke="#4a3428" strokeWidth="2" />
      <rect x="8" y="14" width="24" height="36" rx="10" fill="#e23b4a" stroke="#4a3428" strokeWidth="2" />
      <rect x="14" y="22" width="12" height="16" rx="4" fill="#ffe7a3" />
      <path d="M16 50 H24 L20 62 Z" fill="#ffd447" stroke="#4a3428" strokeWidth="2" />
    </svg>
  )
}
