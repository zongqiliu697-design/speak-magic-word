function tone(
  ctx: AudioContext,
  freq: number,
  start: number,
  duration: number,
  type: OscillatorType,
  gainValue: number,
) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.03)
}

function noise(ctx: AudioContext, start: number, duration: number, gainValue: number) {
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration))
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1
  const source = ctx.createBufferSource()
  source.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(900, start)
  filter.frequency.exponentialRampToValueAtTime(2400, start + duration)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(gainValue, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  source.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  source.start(start)
  source.stop(start + duration)
}

class Sfx {
  private ctx: AudioContext | null = null
  muted = false

  setMuted(muted: boolean) {
    this.muted = muted
  }

  prime() {
    try {
      const ctx = this.ensure()
      if (ctx.state === 'suspended') void ctx.resume()
    } catch {
      /* audio is optional */
    }
  }

  private ensure() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctx) throw new Error('no audio')
      this.ctx = new Ctx()
    }
    return this.ctx
  }

  private play(fn: (ctx: AudioContext, now: number) => void) {
    if (this.muted) return
    try {
      const ctx = this.ensure()
      if (ctx.state === 'suspended') void ctx.resume()
      fn(ctx, ctx.currentTime)
    } catch {
      /* sound is a treat, never a blocker */
    }
  }

  tap() {
    this.play((ctx, now) => tone(ctx, 660, now, 0.08, 'triangle', 0.04))
  }

  sparkle() {
    this.play((ctx, now) => {
      tone(ctx, 880, now, 0.12, 'triangle', 0.06)
      tone(ctx, 1174, now + 0.07, 0.14, 'sine', 0.05)
      tone(ctx, 1568, now + 0.14, 0.18, 'triangle', 0.05)
    })
  }

  spell() {
    this.play((ctx, now) => {
      noise(ctx, now, 0.35, 0.04)
      ;[523, 659, 784, 1046].forEach((freq, index) => {
        tone(ctx, freq, now + index * 0.08, 0.28, 'triangle', 0.06)
      })
    })
  }

  strike() {
    this.play((ctx, now) => {
      noise(ctx, now + 0.14, 0.16, 0.035)
      const hit = now + 0.5
      noise(ctx, hit, 0.08, 0.1)
      tone(ctx, 196, hit, 0.14, 'triangle', 0.1)
      tone(ctx, 740, hit + 0.01, 0.07, 'sine', 0.035)
    })
  }

  boing() {
    this.play((ctx, now) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(520, now)
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.28)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.34)
    })
  }

  heart() {
    this.play((ctx, now) => {
      tone(ctx, 196, now, 0.18, 'triangle', 0.07)
      tone(ctx, 146, now + 0.08, 0.22, 'sine', 0.05)
    })
  }

  tryAgain() {
    this.play((ctx, now) => {
      tone(ctx, 494, now, 0.14, 'sine', 0.04)
      tone(ctx, 370, now + 0.12, 0.2, 'sine', 0.04)
    })
  }

  munch() {
    this.play((ctx, now) => {
      noise(ctx, now, 0.07, 0.06)
      noise(ctx, now + 0.1, 0.06, 0.045)
      tone(ctx, 210, now, 0.08, 'triangle', 0.05)
      tone(ctx, 160, now + 0.1, 0.08, 'triangle', 0.04)
    })
  }

  burp() {
    this.play((ctx, now) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(240, now)
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.32)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.07, now + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.36)
    })
  }

  victory() {
    this.play((ctx, now) => {
      const notes = [523, 659, 784, 1046, 784, 1318]
      notes.forEach((freq, index) => tone(ctx, freq, now + index * 0.12, 0.22, 'triangle', 0.06))
    })
  }
}

export const sfx = new Sfx()
