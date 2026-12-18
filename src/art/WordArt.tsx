import type { ComponentType } from 'react'
import { LEXICON, PHRASE_LEX } from '../data/lexicon'
import { EXTRA_SENTENCES } from '../data/sentences'
import { iconsA } from './iconsA'
import { iconsB } from './iconsB'
import { iconsC } from './iconsC'
import { iconsD } from './iconsD'
import { Svg, ink } from './kit'
import { stickerIcon } from './sticker'

function Fallback() {
  return (
    <Svg bg="#fff6e6">
      <circle cx="60" cy="62" r="24" fill="#ffd447" {...ink} />
      <path d="M60 40 V28 M48 46 L38 36 M72 46 L82 36" stroke="#f0a202" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  )
}

const generated: Record<string, ComponentType> = {}
for (const row of LEXICON) generated[row.en] = stickerIcon(row.pic)

const base: Record<string, ComponentType> = {
  ...generated,
  ...iconsA,
  ...iconsB,
  ...iconsC,
  ...iconsD,
}

const PHRASE_SKIP = new Set(['a', 'an', 'the', 'i', 'my'])

function phraseIcon(en: string): ComponentType {
  const parts = en.split(/\s+/).filter((part) => !PHRASE_SKIP.has(part.toLowerCase()))
  const picks = (parts.length ? parts : en.split(/\s+/)).slice(0, 3)
  return function PhrasePic() {
    return (
      <div className="flex h-full w-full items-center justify-center">
        {picks.map((part) => {
          const Icon = base[part.toLowerCase()]
          return (
            <div key={part} className="h-full min-w-0 flex-1">
              {Icon ? <Icon /> : null}
            </div>
          )
        })}
      </div>
    )
  }
}

export const ICONS: Record<string, ComponentType> = { ...base }
for (const row of [...PHRASE_LEX, ...EXTRA_SENTENCES]) ICONS[row.en] = phraseIcon(row.en)

export function WordArt({ word, className = '' }: { word: string; className?: string }) {
  const Icon = ICONS[word] ?? Fallback
  return (
    <div className={`word-art ${className}`}>
      <Icon />
    </div>
  )
}
