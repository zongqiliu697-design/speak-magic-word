import { PET_IDS, type PetId } from '../data/pets'
import { emptyPet, stageOf, type PetBody, type PetSave } from './pet'

export type Settings = {
  muted: boolean
  tts: boolean
  timerSec: 0 | 20 | 30 | 45
  parentAssist: boolean
}

export const defaultSettings: Settings = {
  muted: false,
  tts: true,
  timerSec: 30,
  parentAssist: false,
}

export type SaveData = {
  v: 1
  stars: Record<string, number>
  cleared: string[]
  words: Record<string, number>
  settings: Settings
  pet: PetSave
}

const KEY = 'yan-chu-fa-sui-v1'

export function emptySave(): SaveData {
  return { v: 1, stars: {}, cleared: [], words: {}, settings: { ...defaultSettings }, pet: emptyPet() }
}

function asStage(value: unknown): 1 | 2 | 3 {
  return value === 2 || value === 3 ? value : 1
}

function asBody(value: unknown, unlocked: boolean): PetBody {
  const blank = emptyPet().pets.crane
  const base = unlocked ? { ...blank, unlocked: true } : { ...blank, unlocked: false, happiness: 46 }
  if (!value || typeof value !== 'object') return base
  const raw = value as Partial<PetBody>
  const wardrobe = Array.isArray(raw.wardrobe) ? raw.wardrobe.filter((item) => typeof item === 'string') : []
  const equipped = Array.isArray(raw.equipped) ? raw.equipped.filter((item) => typeof item === 'string' && wardrobe.includes(item)) : []
  return {
    xp: typeof raw.xp === 'number' && raw.xp >= 0 ? Math.floor(raw.xp) : 0,
    happiness: typeof raw.happiness === 'number' ? Math.max(0, Math.min(100, Math.floor(raw.happiness))) : base.happiness,
    unlocked: !!raw.unlocked || unlocked,
    wardrobe,
    equipped,
  }
}

function loadPet(value: unknown): PetSave {
  const blank = emptyPet()
  if (!value || typeof value !== 'object') return blank
  const raw = value as Partial<PetSave>
  const pets = { ...blank.pets }
  const rawPets = raw.pets && typeof raw.pets === 'object' ? raw.pets : {}
  for (const id of PET_IDS) {
    pets[id] = asBody((rawPets as Partial<Record<PetId, PetBody>>)[id], id === 'crane')
  }
  if (!pets.crane.unlocked) pets.crane = { ...pets.crane, unlocked: true }
  const active = raw.active === 'dragon' || raw.active === 'panda' || raw.active === 'crane' ? raw.active : 'crane'
  const seen = raw.seenStage && typeof raw.seenStage === 'object' ? raw.seenStage : blank.seenStage
  return {
    active: pets[active].unlocked ? active : 'crane',
    pets,
    eggs: typeof raw.eggs === 'number' && raw.eggs > 0 ? Math.min(3, Math.floor(raw.eggs)) : 0,
    hatchCount: typeof raw.hatchCount === 'number' ? Math.max(0, Math.min(2, Math.floor(raw.hatchCount))) : 0,
    hatchSerial: typeof raw.hatchSerial === 'number' ? Math.max(0, Math.floor(raw.hatchSerial)) : 0,
    seenHatchSerial: typeof raw.seenHatchSerial === 'number' ? Math.max(0, Math.floor(raw.seenHatchSerial)) : 0,
    seenStage: {
      crane: asStage(seen.crane) <= stageOf(pets.crane.xp) ? asStage(seen.crane) : stageOf(pets.crane.xp),
      dragon: asStage(seen.dragon),
      panda: asStage(seen.panda),
    },
    lastHatch: raw.lastHatch === 'crane' || raw.lastHatch === 'dragon' || raw.lastHatch === 'panda' || raw.lastHatch === 'treat' ? raw.lastHatch : null,
  }
}

function asTimer(value: unknown): Settings['timerSec'] {
  return value === 0 || value === 20 || value === 30 || value === 45 ? value : 30
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptySave()
    const data = JSON.parse(raw) as Partial<SaveData>
    if (data.v !== 1) return emptySave()
    const settings: Partial<Settings> = data.settings ?? {}
    return {
      v: 1,
      stars: data.stars && typeof data.stars === 'object' ? data.stars : {},
      cleared: Array.isArray(data.cleared) ? data.cleared.filter((id) => typeof id === 'string') : [],
      words: data.words && typeof data.words === 'object' ? data.words : {},
      settings: {
        muted: !!settings.muted,
        tts: settings.tts !== false,
        timerSec: asTimer(settings.timerSec),
        parentAssist: !!settings.parentAssist,
      },
      pet: loadPet((data as { pet?: unknown }).pet),
    }
  } catch {
    return emptySave()
  }
}

export function writeSave(data: SaveData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    /* private mode or a full disk should not break play */
  }
}
