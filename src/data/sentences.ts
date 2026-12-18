import type { LexLevel } from './lexicon'

export type Sentence = {
  level: LexLevel
  en: string
  zh: string
  chunks: string[]
}

/** Short RAZ-style lines built from the 1,000-word bank. */
export const EXTRA_SENTENCES: Sentence[] = [
  { level: 'A', en: 'big red apple', zh: '大红苹果', chunks: ['big', 'red', 'apple'] },
  { level: 'A', en: 'run to mom', zh: '跑向妈妈', chunks: ['run', 'to', 'mom'] },
  { level: 'A', en: 'we go', zh: '我们走', chunks: ['we', 'go'] },
  { level: 'A', en: 'the big tree', zh: '大树', chunks: ['the', 'big', 'tree'] },
  { level: 'A', en: 'red ball', zh: '红球', chunks: ['red', 'ball'] },
  { level: 'B', en: 'look at the sun', zh: '看看太阳', chunks: ['look', 'at', 'the', 'sun'] },
  { level: 'B', en: 'we go home', zh: '我们回家', chunks: ['we', 'go', 'home'] },
  { level: 'B', en: 'come and play', zh: '过来玩', chunks: ['come', 'and', 'play'] },
  { level: 'B', en: 'I like the dog', zh: '我喜欢狗', chunks: ['I', 'like', 'the', 'dog'] },
  { level: 'B', en: 'play ball', zh: '玩球', chunks: ['play', 'ball'] },
  { level: 'C', en: 'look at the tree', zh: '看看树', chunks: ['look', 'at', 'the', 'tree'] },
  { level: 'D', en: 'run to school', zh: '跑去学校', chunks: ['run', 'to', 'school'] },
]
