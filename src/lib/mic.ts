export type VoiceClip = {
  finish: () => Promise<string | null>
  cancel: () => void
}

class Clip implements VoiceClip {
  private rec: MediaRecorder
  private chunks: Blob[] = []
  private settled = false
  private url: string | null = null

  constructor(stream: MediaStream) {
    const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4']
    const mime = types.find((type) => MediaRecorder.isTypeSupported(type)) ?? ''
    this.rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream)
    this.rec.ondataavailable = (event) => {
      if (event.data.size) this.chunks.push(event.data)
    }
    this.rec.start()
  }

  finish(): Promise<string | null> {
    if (this.settled) return Promise.resolve(this.url)
    this.settled = true
    if (this.rec.state === 'inactive') return Promise.resolve(this.makeUrl())
    return new Promise((resolve) => {
      this.rec.onstop = () => resolve(this.makeUrl())
      try {
        this.rec.stop()
      } catch {
        resolve(null)
      }
    })
  }

  cancel() {
    if (this.settled) return
    this.settled = true
    try {
      if (this.rec.state !== 'inactive') this.rec.stop()
    } catch {
      /* ignore */
    }
  }

  private makeUrl() {
    if (!this.chunks.length) return null
    const blob = new Blob(this.chunks, { type: this.rec.mimeType || 'audio/webm' })
    if (!blob.size) return null
    this.url = URL.createObjectURL(blob)
    return this.url
  }
}

type LevelListener = (level: number) => void

class MicEngine {
  private stream: MediaStream | null = null
  private ctx: AudioContext | null = null
  private analyser: AnalyserNode | null = null
  private data: Uint8Array<ArrayBuffer> | null = null
  private listeners = new Set<LevelListener>()
  private raf = 0
  private token = 0

  async prepare(): Promise<boolean> {
    if (this.stream) return true
    if (!navigator.mediaDevices?.getUserMedia) return false
    const mine = ++this.token
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      })
      if (mine !== this.token) {
        stream.getTracks().forEach((track) => track.stop())
        return false
      }
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctx) {
        stream.getTracks().forEach((track) => track.stop())
        return false
      }
      this.ctx = new Ctx()
      const source = this.ctx.createMediaStreamSource(stream)
      this.analyser = this.ctx.createAnalyser()
      this.analyser.fftSize = 1024
      source.connect(this.analyser)
      this.data = new Uint8Array(new ArrayBuffer(this.analyser.fftSize))
      this.stream = stream
      this.loop()
      return true
    } catch {
      return false
    }
  }

  private loop = () => {
    if (!this.analyser || !this.data) return
    this.analyser.getByteTimeDomainData(this.data)
    let sum = 0
    for (let i = 0; i < this.data.length; i += 1) {
      const value = (this.data[i] - 128) / 128
      sum += value * value
    }
    const level = Math.min(1, Math.sqrt(sum / this.data.length) * 3.6)
    this.listeners.forEach((listener) => listener(level))
    this.raf = requestAnimationFrame(this.loop)
  }

  subscribe(listener: LevelListener) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  beginClip(): VoiceClip | null {
    if (!this.stream || typeof MediaRecorder === 'undefined') return null
    try {
      return new Clip(this.stream)
    } catch {
      return null
    }
  }

  stop() {
    this.token += 1
    cancelAnimationFrame(this.raf)
    this.stream?.getTracks().forEach((track) => track.stop())
    this.stream = null
    void this.ctx?.close()
    this.ctx = null
    this.analyser = null
    this.data = null
    this.listeners.forEach((listener) => listener(0))
  }
}

export const micEngine = new MicEngine()
