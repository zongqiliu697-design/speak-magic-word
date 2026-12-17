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
}

const KEY = 'yan-chu-fa-sui-v1'

export function emptySave(): SaveData {
  return { v: 1, stars: {}, cleared: [], words: {}, settings: { ...defaultSettings } }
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
