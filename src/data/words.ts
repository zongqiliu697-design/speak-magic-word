import { LEXICON, PHRASE_LEX, type LexLevel } from './lexicon'
import { EXTRA_SENTENCES } from './sentences'

export type Level = LexLevel

export type Word = {
  en: string
  zh: string
  level: Level
  chunks: string[]
}

function rowToWord(row: { level: Level; en: string; zh: string; chunks: string[] }): Word {
  return { level: row.level, en: row.en, zh: row.zh, chunks: row.chunks }
}

export const WORDS: Word[] = LEXICON.map(rowToWord)
export const PHRASES: Word[] = PHRASE_LEX.map(rowToWord)
export const SENTENCES: Word[] = [...PHRASES, ...EXTRA_SENTENCES.map(rowToWord)]

export const WORD_MAP: ReadonlyMap<string, Word> = new Map([...WORDS, ...SENTENCES].map((word) => [word.en, word]))

export const VOCAB: ReadonlySet<string> = new Set(WORDS.map((word) => word.en))

export function wordsFor(level: Level): Word[] {
  return WORDS.filter((word) => word.level === level)
}

export function phrasesFor(level: Level): Word[] {
  return PHRASES.filter((word) => word.level === level)
}

export function wordStars(count: number): 0 | 1 | 2 | 3 {
  if (count <= 0) return 0
  if (count === 1) return 1
  if (count === 2) return 2
  return 3
}
