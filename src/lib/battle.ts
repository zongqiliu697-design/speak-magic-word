export const HERO_MAX = 5
export const TRIES_MAX = 3

export type Phase =
  | 'intro'
  | 'speak'
  | 'word-ok'
  | 'casting'
  | 'monster-hit'
  | 'monster-attack'
  | 'hero-hurt'
  | 'victory'
  | 'defeat'

export type BattleState = {
  phase: Phase
  heroHp: number
  monsterHp: number
  monsterMax: number
  combo: string[]
  step: number
  orbs: number
  tries: number
  round: number
  spoken: string[]
  nudge: number
}

export type BattleAction =
  | { type: 'advance' }
  | { type: 'correct' }
  | { type: 'wrong' }
  | { type: 'timeout' }

export function initialBattle(monsterMax: number, combo: string[]): BattleState {
  return {
    phase: 'intro',
    heroHp: HERO_MAX,
    monsterHp: monsterMax,
    monsterMax,
    combo,
    step: 0,
    orbs: 0,
    tries: TRIES_MAX,
    round: 1,
    spoken: [],
    nudge: 0,
  }
}

export function reduceBattle(state: BattleState, action: BattleAction, nextCombo: () => string[]): BattleState {
  if (action.type === 'correct') {
    if (state.phase !== 'speak') return state
    const word = state.combo[state.step] ?? ''
    const spoken = word && !state.spoken.includes(word) ? [...state.spoken, word] : state.spoken
    return { ...state, phase: 'word-ok', orbs: state.orbs + 1, tries: TRIES_MAX, spoken }
  }
  if (action.type === 'wrong') {
    if (state.phase !== 'speak') return state
    if (state.tries <= 1) return { ...state, phase: 'monster-attack', tries: TRIES_MAX }
    return { ...state, tries: state.tries - 1, nudge: state.nudge + 1 }
  }
  if (action.type === 'timeout') {
    if (state.phase !== 'speak') return state
    return { ...state, phase: 'monster-attack', tries: TRIES_MAX }
  }
  switch (state.phase) {
    case 'intro':
      return { ...state, phase: 'speak' }
    case 'word-ok':
      if (state.orbs >= 3) return { ...state, phase: 'casting' }
      return { ...state, phase: 'speak', step: state.step + 1 }
    case 'casting':
      return { ...state, phase: 'monster-hit', monsterHp: state.monsterHp - 1 }
    case 'monster-hit':
      if (state.monsterHp <= 0) return { ...state, phase: 'victory' }
      return { ...state, phase: 'monster-attack' }
    case 'monster-attack':
      return { ...state, phase: 'hero-hurt', heroHp: state.heroHp - 1 }
    case 'hero-hurt':
      if (state.heroHp <= 0) return { ...state, phase: 'defeat' }
      if (state.orbs >= 3) {
        return {
          ...state,
          phase: 'speak',
          orbs: 0,
          step: 0,
          tries: TRIES_MAX,
          combo: nextCombo(),
          round: state.round + 1,
        }
      }
      return { ...state, phase: 'speak', tries: TRIES_MAX }
    default:
      return state
  }
}

export function starsForHearts(hp: number, max = HERO_MAX): 1 | 2 | 3 {
  if (hp >= max - 1) return 3
  if (hp >= 3) return 2
  return 1
}

export function spellKind(round: number): 'rainbow' | 'stars' | 'fire' {
  const index = (round - 1) % 3
  if (index === 1) return 'stars'
  if (index === 2) return 'fire'
  return 'rainbow'
}

export const PHASE_MS: Record<Exclude<Phase, 'speak' | 'victory' | 'defeat'>, number> = {
  intro: 1500,
  'word-ok': 980,
  casting: 1900,
  'monster-hit': 1280,
  'monster-attack': 1400,
  'hero-hurt': 1000,
}

export const SPELL_NAME = {
  rainbow: '彩虹光束',
  stars: '星星雨',
  fire: '魔法火球',
} as const
