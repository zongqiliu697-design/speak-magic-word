import { FOODS, OUTFITS, PET_IDS, type PetId } from '../data/pets'

export type PetBody = {
  xp: number
  happiness: number
  unlocked: boolean
  wardrobe: string[]
  equipped: string[]
}

export type PetSave = {
  active: PetId
  pets: Record<PetId, PetBody>
  eggs: number
  hatchCount: number
  hatchSerial: number
  seenHatchSerial: number
  seenStage: Record<PetId, 1 | 2 | 3>
  lastHatch: PetId | 'treat' | null
}

const STAGE_XP = [0, 6, 14] as const

const OUTFIT_SET = new Set<string>(OUTFITS)

export function emptyPet(): PetSave {
  return {
    active: 'crane',
    pets: {
      crane: body(true),
      dragon: body(false),
      panda: body(false),
    },
    eggs: 0,
    hatchCount: 0,
    hatchSerial: 0,
    seenHatchSerial: 0,
    seenStage: { crane: 1, dragon: 1, panda: 1 },
    lastHatch: null,
  }
}

function body(unlocked: boolean): PetBody {
  return { xp: 0, happiness: 46, unlocked, wardrobe: [], equipped: [] }
}

export function stageOf(xp: number): 1 | 2 | 3 {
  if (xp >= STAGE_XP[2]) return 3
  if (xp >= STAGE_XP[1]) return 2
  return 1
}

export function stageGoal(stage: 1 | 2 | 3): number {
  if (stage === 1) return STAGE_XP[1]
  if (stage === 2) return STAGE_XP[2]
  return STAGE_XP[2]
}

export function outfitSlot(word: string): string {
  if (word === 'hat' || word === 'king') return 'head'
  if (word === 'star' || word === 'sun') return 'charm'
  if (word === 'red' || word === 'blue') return 'color'
  return word
}

function lockedPet(pets: Record<PetId, PetBody>): PetId | null {
  for (const id of PET_IDS) {
    if (!pets[id].unlocked) return id
  }
  return null
}

function clonePets(pets: Record<PetId, PetBody>): Record<PetId, PetBody> {
  return {
    crane: { ...pets.crane, wardrobe: [...pets.crane.wardrobe], equipped: [...pets.crane.equipped] },
    dragon: { ...pets.dragon, wardrobe: [...pets.dragon.wardrobe], equipped: [...pets.dragon.equipped] },
    panda: { ...pets.panda, wardrobe: [...pets.panda.wardrobe], equipped: [...pets.panda.equipped] },
  }
}

export function applySpoken(save: PetSave, word: string, happinessGain: number): PetSave {
  const pets = clonePets(save.pets)
  const active = save.active
  const current = pets[active]
  const before = stageOf(current.xp)
  current.xp += 1
  current.happiness = Math.min(100, current.happiness + happinessGain)
  if (OUTFIT_SET.has(word)) equipOn(current, word)
  let eggs = save.eggs
  if (stageOf(current.xp) > before && lockedPet(pets)) eggs += 1
  let hatchCount = save.hatchCount
  let hatchSerial = save.hatchSerial
  let lastHatch = save.lastHatch
  let activeId = active
  if (eggs > 0) {
    hatchCount += 1
    if (hatchCount >= 3) {
      const next = lockedPet(pets)
      if (next) {
        pets[next].unlocked = true
        lastHatch = next
        activeId = next
      } else {
        current.happiness = Math.min(100, current.happiness + 20)
        lastHatch = 'treat'
      }
      eggs -= 1
      hatchCount = 0
      hatchSerial += 1
    }
  }
  return { ...save, active: activeId, pets, eggs, hatchCount, hatchSerial, lastHatch }
}

function equipOn(current: PetBody, word: string) {
  if (!current.wardrobe.includes(word)) current.wardrobe.push(word)
  const slot = outfitSlot(word)
  current.equipped = [...current.equipped.filter((item) => outfitSlot(item) !== slot), word]
}

export function toggleEquip(save: PetSave, word: string): PetSave {
  if (!OUTFIT_SET.has(word)) return save
  const pets = clonePets(save.pets)
  const current = pets[save.active]
  if (!current.wardrobe.includes(word)) current.wardrobe.push(word)
  if (current.equipped.includes(word)) {
    current.equipped = current.equipped.filter((item) => item !== word)
  } else {
    equipOn(current, word)
  }
  return { ...save, pets }
}

export function chooseActive(save: PetSave, id: PetId): PetSave {
  if (!save.pets[id].unlocked) return save
  return { ...save, active: id }
}

export function markPetSeen(save: PetSave, id: PetId, stage: 1 | 2 | 3, seenHatchSerial: number): PetSave {
  return {
    ...save,
    seenHatchSerial,
    seenStage: { ...save.seenStage, [id]: stage },
  }
}

export function isFood(word: string): boolean {
  return (FOODS as readonly string[]).includes(word)
}

export function isOutfit(word: string): boolean {
  return OUTFIT_SET.has(word)
}
