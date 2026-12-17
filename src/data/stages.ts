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
    name: '隆中出山',
    en: 'Longzhong',
    raz: '第一章 · RAZ A',
    tagline: '草庐里的短词，说出来就能出发',
    bg: 'linear-gradient(165deg, #fff1ea 0%, #d8f5c8 52%, #f7c9c0 100%)',
    ink: '#245c34',
    chip: '#fff6ea',
  },
  {
    level: 'B',
    name: '大江东风',
    en: 'The Great River',
    raz: '第二章 · RAZ B',
    tagline: '江上的风、船和颜色',
    bg: 'linear-gradient(165deg, #d9f4ff 0%, #fff1c4 58%, #9fd0ea 100%)',
    ink: '#1d4e73',
    chip: '#e7f7ff',
  },
  {
    level: 'C',
    name: '锦城灯会',
    en: 'Lantern City',
    raz: '第三章 · RAZ C',
    tagline: '灯笼下面的名词和动作',
    bg: 'linear-gradient(165deg, #fff0d8 0%, #ffd0c8 46%, #ffe7a3 100%)',
    ink: '#8a2e24',
    chip: '#fff4e4',
  },
  {
    level: 'D',
    name: '观星高台',
    en: 'Star Terrace',
    raz: '第四章 · RAZ D',
    tagline: '夜空里更长的单词',
    bg: 'linear-gradient(165deg, #241454 0%, #3d2a86 48%, #6a4bb8 100%)',
    ink: '#fff6e6',
    chip: '#3a2478',
  },
]

export const STAGES: Stage[] = [
  { id: 'A1', level: 'A', index: 1, name: '草庐初醒', blurb: '叫醒打瞌睡的小书童', monster: 'puff', monsterName: '小书童', hp: 1, attack: 'leaf' },
  { id: 'A2', level: 'A', index: 2, name: '桃园小径', blurb: '把桃子送回树上', monster: 'cater', monsterName: '桃桃', hp: 2, attack: 'leaf' },
  { id: 'A3', level: 'A', index: 3, name: '池中锦鲤', blurb: '锦鲤想听三个词', monster: 'mudfrog', monsterName: '锦鲤', hp: 2, attack: 'jelly' },
  { id: 'A4', level: 'A', index: 4, name: '隆中老松', blurb: '老松爷爷挡住山路', monster: 'treant', monsterName: '老松', hp: 3, attack: 'leaf', boss: true },

  { id: 'B1', level: 'B', index: 1, name: '草船靠岸', blurb: '帮小草船找到方向', monster: 'crab', monsterName: '小草船', hp: 1, attack: 'bubble' },
  { id: 'B2', level: 'B', index: 2, name: '江上纸鸢', blurb: '纸鸢被风吹跑啦', monster: 'starfish', monsterName: '纸鸢', hp: 2, attack: 'bubble' },
  { id: 'B3', level: 'B', index: 3, name: '东风初起', blurb: '把云朵轻轻推开', monster: 'jelly', monsterName: '江风', hp: 2, attack: 'jelly' },
  { id: 'B4', level: 'B', index: 4, name: '羽扇校尉', blurb: '和校尉比一比扇子', monster: 'shellknight', monsterName: '校尉', hp: 3, attack: 'bubble', boss: true },

  { id: 'C1', level: 'C', index: 1, name: '第一盏灯', blurb: '点亮门口的红灯笼', monster: 'gumdrop', monsterName: '灯笼', hp: 1, attack: 'jelly' },
  { id: 'C2', level: 'C', index: 2, name: '蜀锦小巷', blurb: '锦缎想跳舞', monster: 'lolly', monsterName: '蜀锦', hp: 2, attack: 'jelly' },
  { id: 'C3', level: 'C', index: 3, name: '孔明灯市', blurb: '孔明灯想飞高一点', monster: 'cupcake', monsterName: '孔明灯', hp: 2, attack: 'pillow' },
  { id: 'C4', level: 'C', index: 4, name: '灯会大官', blurb: '灯官等你说完三个词', monster: 'cakeking', monsterName: '灯官', hp: 3, attack: 'pillow', boss: true },

  { id: 'D1', level: 'D', index: 1, name: '第一颗星', blurb: '长一点的词也能说', monster: 'starbit', monsterName: '星童', hp: 1, attack: 'star' },
  { id: 'D2', level: 'D', index: 2, name: '台上玉兔', blurb: '玉兔在数星星', monster: 'moonbun', monsterName: '玉兔', hp: 2, attack: 'star' },
  { id: 'D3', level: 'D', index: 3, name: '流星滑梯', blurb: '跟着流星滑下去', monster: 'comet', monsterName: '流星', hp: 2, attack: 'star' },
  { id: 'D4', level: 'D', index: 4, name: '应龙守夜', blurb: '最亮的朋友在等你', monster: 'galadragon', monsterName: '应龙', hp: 3, attack: 'star', boss: true },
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
