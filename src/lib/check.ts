import { ICONS } from '../art/WordArt'
import { PHRASES, WORDS, VOCAB } from '../data/words'
import { STAGES, isStageUnlocked } from '../data/stages'
import { HERO_MAX, initialBattle, reduceBattle, starsForHearts } from './battle'
import { ALIASES, matchesWord } from './match'
import { rankVoice } from './speech'

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message)
}

function checkWords() {
  const seen = new Set<string>()
  for (const word of WORDS) {
    assert(!seen.has(word.en), `duplicate ${word.en}`)
    seen.add(word.en)
    assert(word.chunks.join('') === word.en, `${word.en} chunks join to ${word.chunks.join('')}`)
    assert(ICONS[word.en] !== undefined, `missing art for ${word.en}`)
    assert(word.zh.length > 0, `missing zh ${word.en}`)
  }
  for (const level of ['A', 'B', 'C', 'D'] as const) {
    const count = WORDS.filter((word) => word.level === level).length
    assert(count === 250, `${level} has ${count} words`)
    const phrases = PHRASES.filter((word) => word.level === level).length
    assert(phrases >= 8, `${level} has ${phrases} phrases`)
  }
  assert(WORDS.length === 1000, `only ${WORDS.length} words`)
  const skip = new Set(['a', 'an', 'the', 'I', 'my'])
  for (const phrase of PHRASES) {
    assert(phrase.chunks.length >= 2 && phrase.chunks.length <= 3, `${phrase.en} should be 2 or 3 words`)
    assert(phrase.chunks.join(' ') === phrase.en, `${phrase.en} chunks`)
    assert(ICONS[phrase.en] !== undefined, `missing art for ${phrase.en}`)
    for (const part of phrase.chunks) {
      if (skip.has(part)) continue
      assert(VOCAB.has(part), `${phrase.en} uses unknown word ${part}`)
    }
  }
}

function checkAliases() {
  const owners = new Map<string, string>()
  for (const [word, aliases] of Object.entries(ALIASES)) {
    assert(VOCAB.has(word), `${word} is not in the vocabulary`)
    for (const alias of aliases) {
      assert(!VOCAB.has(alias), `${alias} is both a word and an alias of ${word}`)
      const prev = owners.get(alias)
      assert(!prev, `${alias} belongs to ${prev} and ${word}`)
      owners.set(alias, word)
    }
  }
}

function checkMatch() {
  const yes: Array<[string, string, 'interim' | 'final']> = [
    ['sun', 'son', 'final'],
    ['sun', 'Son!', 'interim'],
    ['bee', 'be', 'final'],
    ['red', 'read', 'final'],
    ['blue', 'blew', 'final'],
    ['pear', 'pair', 'final'],
    ['bear', 'bare', 'final'],
    ['sea', 'see', 'final'],
    ['flower', 'flour', 'final'],
    ['plane', 'plain', 'final'],
    ['rain', 'reign', 'final'],
    ['shoe', 'shoo', 'final'],
    ['ant', 'aunt', 'final'],
    ['nose', 'knows', 'final'],
    ['cat', 'The cat!', 'interim'],
    ['apple', 'ap ple', 'final'],
    ['red cat', 'a red cat', 'final'],
    ['I like milk', 'i like milk', 'final'],
    ['a big pig', 'big pig', 'final'],
    ['banana', 'bannana', 'final'],
    ['school', 'skool', 'final'],
    ['elephant', 'elefant', 'final'],
  ]
  for (const [target, heard, mode] of yes) {
    assert(matchesWord(target, heard, mode), `expected ${heard} to match ${target} (${mode})`)
  }
  const no: Array<[string, string]> = [
    ['cat', 'dog'],
    ['cat', 'cap'],
    ['cat', 'ca'],
    ['red cat', 'red dog'],
    ['I like milk', 'milk'],
    ['sheep', 'ship'],
    ['rain', 'train'],
    ['car', 'carrot'],
    ['plant', 'plain'],
    ['bed', 'be'],
    ['sand', 'son'],
    ['bed', 'read'],
    ['bus', 'buk'],
    ['bed', 'bred'],
    ['bag', 'bal'],
  ]
  for (const [target, heard] of no) {
    assert(!matchesWord(target, heard, 'final'), `did not expect ${heard} to match ${target}`)
    assert(!matchesWord(target, heard, 'interim'), `interim ${heard} should not match ${target}`)
  }
}

function advance(state: ReturnType<typeof initialBattle>, times: number, next: () => string[]) {
  let current = state
  for (let i = 0; i < times; i += 1) current = reduceBattle(current, { type: 'advance' }, next)
  return current
}

function checkBattle() {
  const next = () => ['bear', 'rain', 'star']
  let state = initialBattle(1, ['cat', 'dog', 'sun'])
  state = advance(state, 1, next)
  assert(state.phase === 'speak', 'intro should reach speak')
  state = reduceBattle(state, { type: 'correct' }, next)
  state = advance(state, 1, next)
  state = reduceBattle(state, { type: 'correct' }, next)
  state = advance(state, 1, next)
  state = reduceBattle(state, { type: 'correct' }, next)
  state = advance(state, 3, next)
  assert(state.phase === 'victory', `hp1 perfect run should win, got ${state.phase}`)
  assert(state.heroHp === HERO_MAX, 'a one-hit monster should not strike back')

  state = initialBattle(2, ['cat', 'dog', 'sun'])
  state = advance(state, 1, next)
  for (let spell = 0; spell < 2; spell += 1) {
    for (let word = 0; word < 3; word += 1) {
      state = reduceBattle(state, { type: 'correct' }, next)
      state = advance(state, 1, next)
    }
    state = advance(state, 2, next)
    if (spell === 0) {
      assert(state.phase === 'monster-attack', 'monster should answer a non-lethal spell')
      state = advance(state, 2, next)
      assert(state.phase === 'speak', 'fight should continue')
      assert(state.heroHp === HERO_MAX - 1, 'one heart should be gone')
    }
  }
  assert(state.phase === 'victory', 'second spell should win')

  state = initialBattle(1, ['cat', 'dog', 'sun'])
  state = advance(state, 1, next)
  state = reduceBattle(state, { type: 'wrong' }, next)
  state = reduceBattle(state, { type: 'wrong' }, next)
  assert(state.phase === 'speak' && state.tries === 1, 'two misses leave one try')
  state = reduceBattle(state, { type: 'wrong' }, next)
  assert(state.phase === 'monster-attack', 'third miss should let the monster play')
  state = advance(state, 2, next)
  assert(state.phase === 'speak' && state.heroHp === HERO_MAX - 1, 'miss costs one heart and resumes')
  assert(state.orbs === 0 && state.step === 0, 'the same word stays up')

  state = initialBattle(1, ['cat', 'dog', 'sun'])
  state = advance(state, 1, next)
  state = reduceBattle(state, { type: 'correct' }, next)
  state = advance(state, 1, next)
  state = reduceBattle(state, { type: 'timeout' }, next)
  state = advance(state, 2, next)
  assert(state.orbs === 1 && state.step === 1, 'a filled orb stays after the timer')

  state = initialBattle(3, ['cat', 'dog', 'sun'])
  state = advance(state, 1, next)
  for (let hit = 0; hit < HERO_MAX; hit += 1) {
    state = reduceBattle(state, { type: 'timeout' }, next)
    state = advance(state, 2, next)
  }
  assert(state.phase === 'defeat', 'five hits should ask for a retry')
  assert(starsForHearts(5) === 3 && starsForHearts(3) === 2 && starsForHearts(1) === 1, 'stars')
  assert(isStageUnlocked(STAGES[0], []), 'first stage is open')
  assert(!isStageUnlocked(STAGES[1], []), 'second stage starts locked')
  assert(isStageUnlocked(STAGES[1], ['A1']), 'clearing A1 opens A2')
}

function checkVoices() {
  const natural = rankVoice({ name: 'Google US English', lang: 'en-US' })
  const neural = rankVoice({ name: 'Microsoft Aria Online (Natural)', lang: 'en-US' })
  const compact = rankVoice({ name: 'eSpeak compact', lang: 'en-US' })
  const samantha = rankVoice({ name: 'Samantha', lang: 'en-US' })
  const enhanced = rankVoice({ name: 'Samantha (Enhanced)', lang: 'en-US' })
  assert(neural > natural, 'a natural neural voice should outrank a plain one')
  assert(natural > compact, 'a human English voice should outrank a robotic one')
  assert(enhanced > samantha, 'an enhanced voice should outrank the plain one')
  assert(rankVoice({ name: 'Ting-Ting', lang: 'zh-CN' }) < 0, 'non-English voices stay unused')
}

checkVoices()
checkWords()
checkAliases()
checkMatch()
checkBattle()
console.log(`ok ${WORDS.length} words, ${STAGES.length} stages`)
