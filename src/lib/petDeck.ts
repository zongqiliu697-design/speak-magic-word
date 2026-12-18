import { SENTENCES, WORDS, type Level, type Word } from '../data/words'

export type BubbleFilter = 'all' | 'word' | 'sentence'

const LEVELS: Level[] = ['A', 'B', 'C', 'D']

function shuffle(list: string[]): string[] {
  const source = [...list]
  for (let i = source.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = source[i]
    source[i] = source[j]
    source[j] = swap
  }
  return source
}

function byLevel(items: readonly Word[], level: Level): string[] {
  return shuffle(items.filter((item) => item.level === level).map((item) => item.en))
}

/** Every word and sentence once, easier levels first, words and sentences mixed. */
export function buildDeck(filter: BubbleFilter): string[] {
  const out: string[] = []
  for (const level of LEVELS) {
    const words = byLevel(WORDS, level)
    const sentences = byLevel(SENTENCES, level)
    if (filter === 'word') {
      out.push(...words)
      continue
    }
    if (filter === 'sentence') {
      out.push(...sentences)
      continue
    }
    let sentenceIndex = 0
    words.forEach((word, index) => {
      out.push(word)
      if (index % 2 === 1 && sentenceIndex < sentences.length) out.push(sentences[sentenceIndex])
      if (index % 2 === 1) sentenceIndex += 1
    })
    while (sentenceIndex < sentences.length) {
      out.push(sentences[sentenceIndex])
      sentenceIndex += 1
    }
  }
  return out
}

export function drawNext(queue: string[], showing: readonly string[], filter: BubbleFilter): { queue: string[]; next: string } {
  const avoid = new Set(showing)
  let rest = queue.filter((item) => !avoid.has(item))
  if (!rest.length) rest = buildDeck(filter).filter((item) => !avoid.has(item))
  const next = rest[0] ?? showing[0] ?? ''
  return { queue: rest.slice(1), next }
}

export function drawMany(filter: BubbleFilter, count: number): { queue: string[]; picked: string[] } {
  let queue = buildDeck(filter)
  const picked: string[] = []
  for (let i = 0; i < count; i += 1) {
    const drawn = drawNext(queue, picked, filter)
    queue = drawn.queue
    if (drawn.next) picked.push(drawn.next)
  }
  return { queue, picked }
}
