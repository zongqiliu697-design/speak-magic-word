import { ICONS } from '../art/WordArt'
import { EXTRA_SENTENCES } from '../data/sentences'
import { PHRASES, SENTENCES, WORDS, VOCAB } from '../data/words'
import { buildDeck } from './petDeck'
import { STAGES, isStageUnlocked } from '../data/stages'
import { HERO_MAX, initialBattle, reduceBattle, starsForHearts } from './battle'
import { ALIASES, matchAny, matchesWord } from './match'
import { applySpoken, emptyPet, stageOf, toggleEquip } from './pet'
import { FOODS, OUTFITS } from '../data/pets'
import { speechDiagnosis } from './speechGuide'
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
  const skip = new Set(['a', 'an', 'the', 'I', 'my', 'to', 'at', 'and'])
  for (const sentence of EXTRA_SENTENCES) {
    assert(sentence.chunks.join(' ') === sentence.en, `${sentence.en} chunks`)
    assert(sentence.chunks.length >= 2 && sentence.chunks.length <= 4, `${sentence.en} length`)
    assert(ICONS[sentence.en] !== undefined, `missing art for ${sentence.en}`)
    for (const part of sentence.chunks) {
      if (skip.has(part)) continue
      assert(VOCAB.has(part), `${sentence.en} uses unknown word ${part}`)
    }
  }
  const wordDeck = buildDeck('word')
  assert(wordDeck.length === 1000, `word deck has ${wordDeck.length}`)
  assert(new Set(wordDeck).size === 1000, 'word deck repeats a word')
  const sentenceDeck = buildDeck('sentence')
  assert(sentenceDeck.length === SENTENCES.length, 'sentence deck dropped a line')
  assert(buildDeck('all').length === 1000 + SENTENCES.length, 'the mixed deck is missing prompts')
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
    ['big red apple', 'red big apple', 'final'],
    ['look at the sun', 'look sun', 'interim'],
    ['run to mom', 'run mom', 'final'],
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

function checkPet() {
  for (const word of [...FOODS, ...OUTFITS]) assert(VOCAB.has(word), `${word} missing from the word bank`)
  assert(matchAny(['apple', 'milk', 'cake'], 'I want cake', 'interim') === 'cake', 'any of the three foods should match')
  assert(matchAny(['hat', 'star', 'red'], 'read', 'final') === 'red', 'a color alias should dress the pet')
  let pet = emptyPet()
  for (let i = 0; i < 5; i += 1) pet = applySpoken(pet, 'apple', 18)
  assert(stageOf(pet.pets.crane.xp) === 1 && pet.eggs === 0, 'five bites stay a baby')
  pet = applySpoken(pet, 'milk', 18)
  assert(stageOf(pet.pets.crane.xp) === 2 && pet.eggs === 1, 'the sixth bite evolves and lays an egg')
  pet = applySpoken(pet, 'cake', 18)
  pet = applySpoken(pet, 'fish', 18)
  assert(pet.pets.dragon.unlocked && pet.active === 'dragon', 'three magic words hatch the dragon')
  pet = toggleEquip(pet, 'hat')
  assert(pet.pets.dragon.equipped.includes('hat'), 'a hat can be worn')
  pet = toggleEquip(pet, 'king')
  assert(pet.pets.dragon.equipped.includes('king') && !pet.pets.dragon.equipped.includes('hat'), 'a crown replaces the hat')
  const network = speechDiagnosis('network')
  assert(!!network && network.hint.includes('Edge') && !network.hint.includes('家长辅助'), 'a network failure should mention Edge and not a tap shortcut')
  assert(speechDiagnosis(null) === null, 'a healthy mic has no banner')
}

checkPet()
checkVoices()
checkWords()
checkAliases()
checkMatch()
checkBattle()
console.log(`ok ${WORDS.length} words, ${STAGES.length} stages`)
