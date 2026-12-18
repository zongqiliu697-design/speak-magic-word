import { useCallback, useEffect, useRef, useState } from 'react'
import { matchAny, tokensOf } from '../lib/match'
import { recognitionCtor } from '../lib/speech'

export type RecStatus = 'idle' | 'listening' | 'denied' | 'unsupported' | 'error'

export type SpeechFault = 'network' | 'not-allowed' | 'service-not-allowed' | 'audio-capture' | 'unsupported' | 'error'

const FATAL = new Set(['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'language-not-supported'])

function asFault(code: string): SpeechFault {
  if (code === 'network' || code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') return code
  return 'error'
}

export function useRecognizer(opts: {
  active: boolean
  target?: string
  targets?: readonly string[]
  onMatch: (word: string) => void
  onWrong: (heard: string) => void
  epoch?: number
}) {
  const [status, setStatus] = useState<RecStatus>('idle')
  const [heard, setHeard] = useState('')
  const [fault, setFault] = useState<SpeechFault | null>(null)
  const targetsRef = useRef<string[]>([])
  const onMatchRef = useRef(opts.onMatch)
  const onWrongRef = useRef(opts.onWrong)
  const blocked = useRef(false)
  const recRef = useRef<SpeechRecognition | null>(null)
  const keepRef = useRef(false)
  const targets = opts.targets ?? (opts.target ? [opts.target] : [])
  const targetKey = targets.join('\n')
  targetsRef.current = [...targets]
  onMatchRef.current = opts.onMatch
  onWrongRef.current = opts.onWrong

  const stop = useCallback(() => {
    keepRef.current = false
    const rec = recRef.current
    recRef.current = null
    if (!rec) return
    rec.onend = null
    rec.onresult = null
    rec.onerror = null
    try {
      rec.abort()
    } catch {
      /* already stopped */
    }
  }, [])

  const arm = useCallback(() => {
    stop()
    const Ctor = recognitionCtor()
    if (!Ctor) {
      blocked.current = true
      setFault('unsupported')
      setStatus('unsupported')
      return
    }
    const rec = new Ctor()
    rec.lang = 'en-US'
    rec.interimResults = true
    rec.continuous = true
    rec.maxAlternatives = 5
    keepRef.current = true
    recRef.current = rec
    let lastFinal = ''
    let lastAt = 0
    let startFails = 0
    let cooldownUntil = 0
    const kick = () => {
      if (!keepRef.current || recRef.current !== rec) return
      try {
        rec.start()
        startFails = 0
        setFault(null)
        setStatus('listening')
      } catch {
        startFails += 1
        if (startFails > 4) {
          keepRef.current = false
          setFault('error')
          setStatus('error')
          return
        }
        window.setTimeout(kick, 280)
      }
    }
    rec.onresult = (event) => {
      const list = event.results
      const from = Math.max(0, list.length - 3)
      let latestText = ''
      let latestFinal = false
      for (let index = from; index < list.length; index += 1) {
        const result = list[index]
        if (!result) continue
        const alts: string[] = []
        for (let alt = 0; alt < result.length; alt += 1) alts.push(result[alt].transcript)
        if (index === list.length - 1) {
          latestText = alts[0] ?? ''
          latestFinal = result.isFinal
          setHeard(latestText)
        }
        if (index !== list.length - 1) continue
        for (const alt of alts) {
          const mode = result.isFinal ? 'final' : 'interim'
          const hit = matchAny(targetsRef.current, alt, mode) ?? (mode === 'interim' ? matchAny(targetsRef.current, alt, 'final') : null)
          if (!hit) continue
          const now = Date.now()
          if (now < cooldownUntil) return
          cooldownUntil = now + 1100
          onMatchRef.current(hit)
          return
        }
      }
      if (!latestFinal) return
      const now = Date.now()
      if (latestText === lastFinal && now - lastAt < 1200) return
      lastFinal = latestText
      lastAt = now
      if (tokensOf(latestText).length === 0) return
      onWrongRef.current(latestText)
    }
    rec.onerror = (event) => {
      const code = event.error
      if (code === 'aborted' || code === 'no-speech') return
      const next = asFault(code)
      setFault(next)
      if (FATAL.has(code)) {
        blocked.current = code === 'not-allowed' || code === 'service-not-allowed'
        keepRef.current = false
        setStatus(code === 'not-allowed' || code === 'service-not-allowed' ? 'denied' : 'error')
        return
      }
      setStatus('error')
    }
    rec.onend = () => {
      if (!keepRef.current || recRef.current !== rec) return
      window.setTimeout(kick, 280)
    }
    blocked.current = false
    kick()
  }, [stop])

  useEffect(() => {
    if (!opts.active) {
      stop()
      setStatus((current) => (current === 'denied' || current === 'unsupported' || current === 'error' ? current : 'idle'))
      return
    }
    if (blocked.current) return
    arm()
    return () => stop()
  }, [opts.active, opts.epoch, targetKey, arm, stop])

  const retry = useCallback(() => {
    blocked.current = false
    setFault(null)
    arm()
  }, [arm])

  return { status, heard, fault, retry }
}
