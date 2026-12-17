import type { ComponentType } from 'react'
import { iconsA } from './iconsA'
import { iconsB } from './iconsB'
import { iconsC } from './iconsC'
import { iconsD } from './iconsD'
import { Svg, ink } from './kit'

function Fallback() {
  return (
    <Svg bg="#fff6e6">
      <circle cx="60" cy="62" r="24" fill="#ffd447" {...ink} />
      <path d="M60 40 V28 M48 46 L38 36 M72 46 L82 36" stroke="#f0a202" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

export const ICONS: Record<string, ComponentType> = {
  ...iconsA,
  ...iconsB,
  ...iconsC,
  ...iconsD,
}

export function WordArt({ word, className = '' }: { word: string; className?: string }) {
  const Icon = ICONS[word] ?? Fallback
  return (
    <div className={`word-art ${className}`}>
      <Icon />
    </div>
  )
}
