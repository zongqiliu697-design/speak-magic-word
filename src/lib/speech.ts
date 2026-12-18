let generation = 0

export function recognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null
}

export function recognitionAvailable(): boolean {
  return recognitionCtor() !== null
}

export function ttsAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function warmVoices() {
  try {
    const synth = window.speechSynthesis
    synth.getVoices()
    synth.addEventListener('voiceschanged', () => {
      synth.getVoices()
    })
  } catch {
    /* synthesis is optional */
  }
}

const ROBOT = /espeak|compact|android|zarvox|albert|fred|bad news|bells|boing|whisper|superstar|trinoids|pipe organ|bahh|cellos|good news|wobble|junior/

export function rankVoice(voice: { name: string; lang: string; default?: boolean }): number {
  const name = voice.name.toLowerCase()
  const lang = voice.lang.toLowerCase().replace('_', '-')
  if (!lang.startsWith('en')) return -100
  let score = lang.startsWith('en-us') ? 40 : lang.startsWith('en-gb') ? 24 : 12
  if (/neural|natural|premium|enhanced|wavenet|studio/.test(name)) score += 70
  if (name.includes('google') && /english|us/.test(name)) score += 48
  if (/samantha|karen|moira|serena|allison|ava|jenny|aria|sonia|libby|daniel|susan|fiona|kate/.test(name)) score += 32
  if (ROBOT.test(name)) score -= 80
  if (voice.default) score += 3
  return score
}

function chooseVoice(lang = 'en'): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis?.getVoices() ?? []
  const wantZh = lang.startsWith('zh')
  let best: SpeechSynthesisVoice | null = null
  let bestScore = -Infinity
  for (const voice of voices) {
    const code = voice.lang.toLowerCase().replace('_', '-')
    if (wantZh) {
      if (!code.startsWith('zh')) continue
      const score = (code.startsWith('zh-cn') ? 20 : 8) + (voice.default ? 2 : 0)
      if (score > bestScore) {
        best = voice
        bestScore = score
      }
      continue
    }
    const score = rankVoice(voice)
    if (score > bestScore) {
      best = voice
      bestScore = score
    }
  }
  return best
}

export function cancelSpeak() {
  generation += 1
  try {
    window.speechSynthesis?.cancel()
  } catch {
    /* ignore */
  }
}

export function speak(text: string, rate = 0.96, lang = 'en-US'): Promise<void> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis
    if (!synth || !text) {
      resolve()
      return
    }
    const mine = ++generation
    try {
      synth.cancel()
    } catch {
      /* ignore */
    }
    let started = false
    const start = () => {
      if (started || mine !== generation) {
        if (!started) resolve()
        return
      }
      started = true
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = rate
      utterance.pitch = 1
      utterance.volume = 1
      const voice = chooseVoice(lang)
      if (voice) utterance.voice = voice
      let done = false
      const finish = () => {
        if (done) return
        done = true
        window.clearTimeout(timer)
        resolve()
      }
      utterance.onend = finish
      utterance.onerror = finish
      const timer = window.setTimeout(() => {
        if (mine === generation) {
          try {
            synth.cancel()
          } catch {
            /* ignore */
          }
        }
        finish()
      }, Math.min(4800, 1200 + text.length * 320))
      try {
        synth.resume()
        synth.speak(utterance)
      } catch {
        finish()
      }
    }
    if (synth.getVoices().length === 0) {
      const kick = () => {
        synth.removeEventListener('voiceschanged', kick)
        window.setTimeout(start, 30)
      }
      synth.addEventListener('voiceschanged', kick)
      window.setTimeout(kick, 250)
    } else {
      window.setTimeout(start, 40)
    }
  })
}

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export async function speakSlow(
  chunks: readonly string[],
  word: string,
  onChunk: (index: number | null) => void,
  still: () => boolean,
) {
  for (let index = 0; index < chunks.length; index += 1) {
    if (!still()) return
    onChunk(index)
    await speak(chunks[index], 0.82)
  }
  onChunk(null)
  if (!still()) return
  await speak(word, 0.92)
}
