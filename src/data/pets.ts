export type PetId = 'crane' | 'dragon' | 'panda'

export const PET_IDS: readonly PetId[] = ['crane', 'dragon', 'panda']

export const FOODS = ['apple', 'cake', 'milk', 'banana', 'fish', 'egg', 'bread', 'pie', 'cup'] as const

export const OUTFITS = ['red', 'blue', 'hat', 'star', 'sun', 'king'] as const

export type FoodWord = (typeof FOODS)[number]
export type OutfitWord = (typeof OUTFITS)[number]

export const PET_META: Record<
  PetId,
  { name: string; stages: readonly [string, string, string]; egg: string }
> = {
  crane: {
    name: '小鹤',
    stages: ['幼年萌宠', '魔法少年', '传奇神兽'],
    egg: '仙鹤蛋',
  },
  dragon: {
    name: '小神龙',
    stages: ['幼年萌宠', '魔法少年', '传奇神兽'],
    egg: '神龙蛋',
  },
  panda: {
    name: '小熊猫',
    stages: ['幼年萌宠', '魔法少年', '传奇神兽'],
    egg: '熊猫蛋',
  },
}
