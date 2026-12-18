import { VOCAB } from '../data/words'

const FILLERS = new Set([
  'a',
  'an',
  'the',
  'um',
  'uh',
  'hmm',
  'please',
  'say',
  'its',
  'it',
  'is',
  'this',
  'to',
  'and',
  'my',
  'oh',
  'okay',
  'ok',
])

/** Homophones and common recognizer misses. Values must not be other vocabulary words. */
export const ALIASES: Record<string, readonly string[]> = {
  sun: ['son'],
  bee: ['be'],
  red: ['read'],
  blue: ['blew'],
  pear: ['pair', 'pare'],
  bear: ['bare'],
  sea: ['see'],
  flower: ['flour'],
  ant: ['aunt'],
  plane: ['plain'],
  rain: ['reign', 'rein'],
  nose: ['knows'],
  shoe: ['shoo'],
  eyes: ['ayes'],
  school: ['skool'],
  elephant: ['elefant'],
  banana: ['bannana', 'bananna'],
  vegetable: ['vegtable'],
  umbrella: ['umbrela'],
  dinosaur: ['dinosar'],
  orange: ['orenge'],
  castle: ['casle'],
  friend: ['frend'],
  doctor: ['docter'],
  pencil: ['pensil'],
  purple: ['purpel'],
  yellow: ['yello'],
  chicken: ['chiken'],
  giraffe: ['girafe'],
  cookie: ['cooky'],
  turtle: ['tertle'],
  monkey: ['monky'],
  rocket: ['roket'],
  family: ['famly'],
  animal: ['animul'],
  island: ['iland'],
  butterfly: ['butterfli'],
  water: ['wadder'],
  rabbit: ['rabit'],
  clock: ['clok'],
  apple: ['appel'],
  house: ['hows'],
  bread: ['bred'],
  happy: ['hapy'],
  lemon: ['lemmon'],
  tiger: ['tyger'],
  zebra: ['zeebra'],
  puppy: ['puppi'],
  snake: ['snaik'],
  truck: ['truk'],
  watch: ['wach'],
  green: ['gren'],
  fruit: ['froot'],
  candy: ['candee'],
  sleep: ['slep'],
  smile: ['smyle'],
  horse: ['hors'],
  mouse: ['mous'],
  train: ['trane'],
  table: ['tabel'],
  cloud: ['clowd'],
  dress: ['dres'],
  grape: ['grap'],
  plant: ['plante'],
  river: ['rivr'],
  brush: ['brsh'],
  chair: ['chare'],
  frog: ['frawg'],
  bird: ['burd'],
  tree: ['tre'],
  book: ['buk'],
  milk: ['milc'],
  duck: ['duk'],
  cake: ['cak'],
  fish: ['fich'],
  ball: ['bal'],
  fox: ['foks'],
  moon: ['mune'],
  boat: ['bote'],
  star: ['starr'],
  snow: ['sno'],
  kite: ['kyte'],
  leaf: ['leef'],
  lion: ['lyon'],
  wolf: ['wulf'],
  king: ['keeng'],
  goat: ['gote'],
  baby: ['baybee'],
  drum: ['druhm'],
  jump: ['jomp'],
  swim: ['swem'],
  play: ['pley'],
  pink: ['pinc'],
  coat: ['cote'],
  foot: ['fut'],
  farm: ['fahm'],
  wind: ['wynd'],
}

const OWNER = new Map<string, string>()
for (const [word, aliases] of Object.entries(ALIASES)) {
  for (const alias of aliases) OWNER.set(alias, word)
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (!a.length) return b.length
  if (!b.length) return a.length
  const prev = new Array<number>(b.length + 1)
  const curr = new Array<number>(b.length + 1)
  for (let j = 0; j <= b.length; j += 1) prev[j] = j
  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost)
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j]
  }
  return prev[b.length]
}

export function alternatives(word: string): string[] {
  return [word, ...(ALIASES[word] ?? [])]
}

function ownedByOther(heard: string, target: string): boolean {
  const owner = OWNER.get(heard)
  return !!owner && owner !== target
}

function fuzzyOk(heard: string, alt: string, target: string, vocab: ReadonlySet<string>): boolean {
  if (heard.length < 3 || alt.length < 3) return false
  if (heard[0] !== alt[0]) return false
  if (vocab.has(heard) && heard !== alt) return false
  if (ownedByOther(heard, target)) return false
  const max = alt.length >= 8 ? 2 : 1
  if (Math.abs(heard.length - alt.length) > max) return false
  const distance = levenshtein(heard, alt)
  return distance > 0 && distance <= max
}

function stems(token: string): string[] {
  const out = [token]
  if (token.endsWith('es') && token.length > 4) out.push(token.slice(0, -2))
  if (token.endsWith('s') && !token.endsWith('ss') && token.length > 3) out.push(token.slice(0, -1))
  return out
}

export function tokensOf(transcript: string): string[] {
  return transcript
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 0 && !FILLERS.has(token))
}

const PHRASE_SKIP = new Set(['a', 'an', 'the', 'i', 'my', 'to', 'at', 'and'])

function tokenHits(token: string, want: string, vocab: ReadonlySet<string>): boolean {
  const alts = alternatives(want)
  if (alts.includes(token)) return true
  return alts.some((alt) => fuzzyOk(token, alt, want, vocab))
}

export function matchesPhrase(
  target: string,
  transcript: string,
  mode: 'interim' | 'final',
  vocab: ReadonlySet<string> = VOCAB,
): boolean {
  const wanted = target
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0 && !PHRASE_SKIP.has(word))
  const heard = transcript
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 0)
  if (!wanted.length || !heard.length) return false
  const used = new Set<number>()
  for (const want of wanted) {
    const index = heard.findIndex((token, heardIndex) => !used.has(heardIndex) && tokenHits(token, want, vocab))
    if (index < 0) return false
    used.add(index)
  }
  void mode
  return true
}

export function matchAny(targets: readonly string[], transcript: string, mode: 'interim' | 'final'): string | null {
  let best: string | null = null
  for (const target of targets) {
    if (!target || !matchesWord(target, transcript, mode)) continue
    if (!best || target.length > best.length) best = target
  }
  return best
}

export function matchesWord(
  target: string,
  transcript: string,
  mode: 'interim' | 'final',
  vocab: ReadonlySet<string> = VOCAB,
): boolean {
  if (target.includes(' ')) return matchesPhrase(target, transcript, mode, vocab)
  const tokens = tokensOf(transcript)
  if (!tokens.length) return false
  const alts = alternatives(target)
  const altSet = new Set(alts)
  const joined = tokens.join('')

  const accept = (token: string) => {
    for (const stem of stems(token)) {
      if (altSet.has(stem)) return true
      if (mode === 'final' && alts.some((alt) => fuzzyOk(stem, alt, target, vocab))) return true
    }
    return false
  }

  if (tokens.some(accept)) return true
  if (altSet.has(joined)) return true
  if (mode === 'final' && alts.some((alt) => fuzzyOk(joined, alt, target, vocab))) return true
  return false
}

function shuffle<T>(list: readonly T[]): T[] {
  const source = [...list]
  for (let i = source.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = source[i]
    source[i] = source[j]
    source[j] = swap
  }
  return source
}

export function pickCombo(words: readonly string[], avoid: readonly string[] = [], phrases: readonly string[] = []): string[] {
  if (phrases.length === 0) {
    const pool = words.filter((word) => !avoid.includes(word))
    const source = shuffle(pool.length >= 3 ? pool : words)
    const chosen = source.slice(0, 3)
    let guard = 0
    while (chosen.length < 3 && words.length > 0 && guard < 6) {
      chosen.push(words[guard % words.length])
      guard += 1
    }
    return chosen
  }
  const wordPool = words.filter((word) => !avoid.includes(word))
  const wordSource = shuffle(wordPool.length >= 2 ? wordPool : words)
  const phrasePool = phrases.filter((phrase) => !avoid.includes(phrase))
  const phraseSource = shuffle(phrasePool.length > 0 ? phrasePool : phrases)
  const first = wordSource[0] ?? words[0] ?? ''
  const second = wordSource.find((word) => word !== first) ?? words.find((word) => word !== first) ?? first
  return [first, second, phraseSource[0] ?? first]
}
