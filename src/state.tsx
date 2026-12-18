import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Level } from './data/words'
import { sfx } from './lib/audio'
import type { PetId } from './data/pets'
import { applySpoken, chooseActive, markPetSeen, toggleEquip } from './lib/pet'
import { emptySave, loadSave, writeSave, type SaveData, type Settings } from './lib/storage'

export type Screen =
  | { name: 'title' }
  | { name: 'map' }
  | { name: 'stages'; level: Level }
  | { name: 'battle'; stageId: string }
  | { name: 'book' }
  | { name: 'pet' }

type GameApi = {
  save: SaveData
  screen: Screen
  go: (screen: Screen) => void
  setSettings: (patch: Partial<Settings>) => void
  collectWord: (en: string) => void
  noteSpoken: (en: string, source: 'pet' | 'battle' | 'book') => void
  wearOutfit: (en: string) => void
  switchPet: (id: PetId) => void
  acknowledgePet: (id: PetId, stage: 1 | 2 | 3, hatchSerial: number) => void
  finishStage: (id: string, stars: number) => void
  resetProgress: () => void
  closePet: () => void
  settingsOpen: boolean
  setSettingsOpen: (open: boolean) => void
  helpOpen: boolean
  setHelpOpen: (open: boolean) => void
  closeBook: () => void
}

const Ctx = createContext<GameApi | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState<SaveData>(() => loadSave())
  const [screen, setScreen] = useState<Screen>({ name: 'title' })
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const bookReturn = useRef<Screen>({ name: 'title' })
  const petReturn = useRef<Screen>({ name: 'title' })

  useEffect(() => {
    writeSave(save)
  }, [save])

  useEffect(() => {
    sfx.setMuted(save.settings.muted)
  }, [save.settings.muted])

  const api = useMemo<GameApi>(
    () => ({
      save,
      screen,
      go: (next) => {
        sfx.tap()
        setScreen((current) => {
          if (next.name === 'book' && current.name !== 'book') bookReturn.current = current
          if (next.name === 'pet' && current.name !== 'pet') petReturn.current = current
          return next
        })
      },
      closeBook: () => {
        sfx.tap()
        const back = bookReturn.current
        setScreen(back.name === 'book' ? { name: 'title' } : back)
      },
      setSettings: (patch) => {
        setSave((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
      },
      collectWord: (en) => {
        setSave((prev) => ({ ...prev, words: { ...prev.words, [en]: (prev.words[en] ?? 0) + 1 } }))
      },
      noteSpoken: (en, source) => {
        setSave((prev) => ({
          ...prev,
          words: { ...prev.words, [en]: (prev.words[en] ?? 0) + 1 },
          pet: applySpoken(prev.pet, en, source === 'pet' ? 18 : 8),
        }))
      },
      wearOutfit: (en) => {
        setSave((prev) => ({ ...prev, pet: toggleEquip(prev.pet, en) }))
      },
      switchPet: (id) => {
        sfx.tap()
        setSave((prev) => ({ ...prev, pet: chooseActive(prev.pet, id) }))
      },
      acknowledgePet: (id, stage, hatchSerial) => {
        setSave((prev) => ({ ...prev, pet: markPetSeen(prev.pet, id, stage, hatchSerial) }))
      },
      closePet: () => {
        sfx.tap()
        const back = petReturn.current
        setScreen(back.name === 'pet' ? { name: 'title' } : back)
      },
      finishStage: (id, stars) => {
        setSave((prev) => ({
          ...prev,
          cleared: prev.cleared.includes(id) ? prev.cleared : [...prev.cleared, id],
          stars: { ...prev.stars, [id]: Math.max(prev.stars[id] ?? 0, stars) },
        }))
      },
      resetProgress: () => {
        setSave((prev) => ({ ...emptySave(), settings: prev.settings }))
      },
      settingsOpen,
      setSettingsOpen,
      helpOpen,
      setHelpOpen,
    }),
    [helpOpen, save, screen, settingsOpen],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useGame() {
  const value = useContext(Ctx)
  if (!value) throw new Error('useGame must be used inside GameProvider')
  return value
}
