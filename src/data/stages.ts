import type { Level } from './words'

export type AttackKind = 'leaf' | 'bubble' | 'jelly' | 'pillow' | 'star'

export type MonsterKind =
  | 'puff'
  | 'cater'
  | 'mudfrog'
  | 'treant'
  | 'crab'
  | 'starfish'
  | 'jelly'
  | 'shellknight'
  | 'gumdrop'
  | 'lolly'
  | 'cupcake'
  | 'cakeking'
  | 'starbit'
  | 'moonbun'
  | 'comet'
  | 'galadragon'

export type Stage = {
  id: string
  level: Level
  index: number
  name: string
  blurb: string
  monster: MonsterKind
  monsterName: string
  hp: number
  attack: AttackKind
  boss?: boolean
}

export type World = {
  level: Level
  name: string
  en: string
  raz: string
  tagline: string
  bg: string
  ink: string
  chip: string
}

export const WORLDS: World[] = [
  {
    level: 'A',
    name: '魔法森林',
    en: 'Magic Forest',
    raz: 'RAZ A',
    tagline: '短短的小词，从这里出发',
    bg: 'linear-gradient(165deg, #e7fff3 0%, #b6f3c8 55%, #8edf7a 100%)',
    ink: '#245c34',
    chip: '#dcffe8',
  },
  {
    level: 'B',
    name: '阳光海滩',
    en: 'Sunny Beach',
    raz: 'RAZ B',
    tagline: '海边的动物、颜色和动作',
    bg: 'linear-gradient(165deg, #d9f4ff 0%, #fff1b8 58%, #ffd27a 100%)',
    ink: '#8a4b12',
    chip: '#fff7d6',
  },
  {
    level: 'C',
    name: '糖果城堡',
    en: 'Candy Castle',
    raz: 'RAZ C',
    tagline: '更多名词、形容词和动作',
    bg: 'linear-gradient(165deg, #ffe0f2 0%, #fff0fb 42%, #e4d4ff 100%)',
    ink: '#7a2f68',
    chip: '#ffe6f6',
  },
  {
    level: 'D',
    name: '星空奇境',
    en: 'Star Wonder',
    raz: 'RAZ D',
    tagline: '双音节和更丰富的词',
    bg: 'linear-gradient(165deg, #2a1768 0%, #4b2f9a 48%, #7a4ec4 100%)',
    ink: '#fff6e6',
    chip: '#3a2478',
  },
]

export const STAGES: Stage[] = [
  { id: 'A1', level: 'A', index: 1, name: '蘑菇小径', blurb: '三词咒语，轻松热身', monster: 'puff', monsterName: '蘑菇噗噗', hp: 1, attack: 'leaf' },
  { id: 'A2', level: 'A', index: 2, name: '毛毛虫树洞', blurb: '再来一轮小魔法', monster: 'cater', monsterName: '叶叶虫', hp: 2, attack: 'leaf' },
  { id: 'A3', level: 'A', index: 3, name: '泥巴池塘', blurb: '小心软软的泥点', monster: 'mudfrog', monsterName: '泥巴蛙', hp: 2, attack: 'jelly' },
  { id: 'A4', level: 'A', index: 4, name: '古树之心', blurb: '森林守护者', monster: 'treant', monsterName: '古树爷爷', hp: 3, attack: 'leaf', boss: true },

  { id: 'B1', level: 'B', index: 1, name: '泡泡浅滩', blurb: '泡泡蟹想和你玩', monster: 'crab', monsterName: '泡泡蟹', hp: 1, attack: 'bubble' },
  { id: 'B2', level: 'B', index: 2, name: '星星沙堡', blurb: '海星在沙子上打滚', monster: 'starfish', monsterName: '海星宝', hp: 2, attack: 'bubble' },
  { id: 'B3', level: 'B', index: 3, name: '水母湾', blurb: '果冻一样的水母', monster: 'jelly', monsterName: '果冻水母', hp: 2, attack: 'jelly' },
  { id: 'B4', level: 'B', index: 4, name: '贝壳城堡', blurb: '海滩小骑士', monster: 'shellknight', monsterName: '贝壳骑士', hp: 3, attack: 'bubble', boss: true },

  { id: 'C1', level: 'C', index: 1, name: '软糖草地', blurb: '甜甜的第一关', monster: 'gumdrop', monsterName: '软糖兔', hp: 1, attack: 'jelly' },
  { id: 'C2', level: 'C', index: 2, name: '棒棒糖塔', blurb: '转呀转的糖灵', monster: 'lolly', monsterName: '糖糖灵', hp: 2, attack: 'jelly' },
  { id: 'C3', level: 'C', index: 3, name: '纸杯蛋糕房', blurb: '奶油会跳起来', monster: 'cupcake', monsterName: '杯杯蛋糕', hp: 2, attack: 'pillow' },
  { id: 'C4', level: 'C', index: 4, name: '蛋糕王座', blurb: '蛋糕国王请客', monster: 'cakeking', monsterName: '蛋糕国王', hp: 3, attack: 'pillow', boss: true },

  { id: 'D1', level: 'D', index: 1, name: '星星摇篮', blurb: '长一点的单词也不可怕', monster: 'starbit', monsterName: '星星宝', hp: 1, attack: 'star' },
  { id: 'D2', level: 'D', index: 2, name: '月兔云', blurb: '月亮上的小兔子', monster: 'moonbun', monsterName: '月兔', hp: 2, attack: 'star' },
  { id: 'D3', level: 'D', index: 3, name: '彗星滑梯', blurb: '跟着彗星猫滑下去', monster: 'comet', monsterName: '彗星猫', hp: 2, attack: 'star' },
  { id: 'D4', level: 'D', index: 4, name: '银河龙巢', blurb: '最闪亮的朋友', monster: 'galadragon', monsterName: '银河龙', hp: 3, attack: 'star', boss: true },
]

export function worldByLevel(level: Level): World {
  return WORLDS.find((world) => world.level === level) ?? WORLDS[0]
}

export function stageById(id: string): Stage | undefined {
  return STAGES.find((stage) => stage.id === id)
}

export function stagesFor(level: Level): Stage[] {
  return STAGES.filter((stage) => stage.level === level)
}

export function isStageUnlocked(stage: Stage, cleared: readonly string[]): boolean {
  if (stage.index === 1) return true
  const prev = STAGES.find((item) => item.level === stage.level && item.index === stage.index - 1)
  return prev ? cleared.includes(prev.id) : true
}

export function nextStage(id: string): Stage | null {
  const index = STAGES.findIndex((stage) => stage.id === id)
  if (index < 0) return null
  return STAGES[index + 1] ?? null
}

export function worldStars(level: Level, stars: Record<string, number>): { got: number; total: number } {
  const stages = stagesFor(level)
  const got = stages.reduce((sum, stage) => sum + (stars[stage.id] ?? 0), 0)
  return { got, total: stages.length * 3 }
}
