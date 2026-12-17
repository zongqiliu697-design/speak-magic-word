import { useCallback, useEffect, useRef, useState } from 'react'
import { matchesWord, tokensOf } from '../lib/match'
import { recognitionCtor } from '../lib/speech'

export type RecStatus = 'idle' | 'listening' | 'denied' | 'unsupported' | 'error'

export function useRecognizer(opts: {
  active: boolean
  target: string
  onMatch: () => void
  onWrong: (heard: string) => void
}) {
  const [status, setStatus] = useState<RecStatus>('idle')
  const [heard, setHeard] = useState('')
  const targetRef = useRef(opts.target)
  const onMatchRef = useRef(opts.onMatch)
  const onWrongRef = useRef(opts.onWrong)
  const blocked = useRef(false)
  const recRef = useRef<SpeechRecognition | null>(null)
  const keepRef = useRef(false)
  targetRef.current = opts.target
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
    let restarts = 0
    rec.onresult = (event) => {
      const latest = event.results[event.results.length - 1]
      if (!latest) return
      const alts: string[] = []
      for (let index = 0; index < latest.length; index += 1) alts.push(latest[index].transcript)
      const text = alts[0] ?? ''
      setHeard(text)
      const target = targetRef.current
      const mode = latest.isFinal ? 'final' : 'interim'
      if (alts.some((alt) => matchesWord(target, alt, mode))) {
        keepRef.current = false
        try {
          rec.abort()
        } catch {
          /* ignore */
        }
        onMatchRef.current()
        return
      }
      if (!latest.isFinal) return
      const now = Date.now()
      if (text === lastFinal && now - lastAt < 1200) return
      lastFinal = text
      lastAt = now
      if (tokensOf(text).length === 0) return
      onWrongRef.current(text)
    }
    rec.onerror = (event) => {
      if (event.error === 'aborted' || event.error === 'no-speech') return
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        blocked.current = true
        keepRef.current = false
        setStatus('denied')
        return
      }
      setStatus('error')
    }
    rec.onend = () => {
      if (!keepRef.current || recRef.current !== rec) return
      restarts += 1
      if (restarts > 30) {
        keepRef.current = false
        setStatus('error')
        return
      }
      window.setTimeout(() => {
        if (!keepRef.current || recRef.current !== rec) return
        try {
          rec.start()
        } catch {
          /* start can throw if it is already running */
        }
      }, 280)
    }
    try {
      rec.start()
      blocked.current = false
      setStatus('listening')
    } catch {
      setStatus('error')
    }
  }, [stop])

  useEffect(() => {
    if (!opts.active) {
      stop()
      setStatus((current) => (current === 'denied' || current === 'unsupported' ? current : 'idle'))
      return
    }
    if (blocked.current) return
    arm()
    return () => stop()
  }, [opts.active, opts.target, arm, stop])

  const retry = useCallback(() => {
    blocked.current = false
    arm()
  }, [arm])

  return { status, heard, retry }
}
