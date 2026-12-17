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

function pickVoice(): SpeechSynthesisVoice | null {
  const synth = window.speechSynthesis
  if (!synth) return null
  const voices = synth.getVoices()
  return (
    voices.find((voice) => voice.lang.toLowerCase().startsWith('en-us')) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith('en')) ??
    null
  )
}

export function cancelSpeak() {
  generation += 1
  try {
    window.speechSynthesis?.cancel()
  } catch {
    /* ignore */
  }
}

export function speak(text: string, rate = 0.92): Promise<void> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis
    if (!synth) {
      resolve()
      return
    }
    const mine = ++generation
    try {
      synth.cancel()
    } catch {
      /* ignore */
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = rate
    utterance.pitch = 1.08
    utterance.volume = 1
    const voice = pickVoice()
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
    }, Math.min(4200, 1000 + text.length * 280))
    try {
      synth.resume()
      synth.speak(utterance)
    } catch {
      finish()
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
    await speak(chunks[index], 0.55)
  }
  onChunk(null)
  if (!still()) return
  await speak(word, 0.64)
}
