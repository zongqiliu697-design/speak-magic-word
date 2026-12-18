import { useEffect, useReducer, useRef, useState } from 'react'
import { Monster, Owl, Wizard } from '../art/Characters'
import { Scenery } from '../art/Scenery'
import { WordArt } from '../art/WordArt'
import { AttackVisual, Bonk, Confetti, ImpactBurst, SparkleField, SpellVisual, StrikeImpact } from '../components/Fx'
import { Btn, Hearts, MicIcon, Modal, PhonicsWord, Stars } from '../components/Ui'
import { nextStage, stageById, worldByLevel, type Stage } from '../data/stages'
import { WORD_MAP, phrasesFor, wordsFor } from '../data/words'
import { useRecognizer } from '../hooks/useRecognizer'
import { sfx } from '../lib/audio'
import {
  HERO_MAX,
  PHASE_MS,
  SPELL_NAME,
  initialBattle,
  reduceBattle,
  spellKind,
  starsForHearts,
  type BattleAction,
  type BattleState,
} from '../lib/battle'
import { pickCombo } from '../lib/match'
import { micEngine, type VoiceClip } from '../lib/mic'
import { cancelSpeak, speak, speakSlow, wait } from '../lib/speech'
import { useGame } from '../state'

export function BattleScreen({ stageId }: { stageId: string }) {
  const { go } = useGame()
  const stage = stageById(stageId)
  const [roundKey, setRoundKey] = useState(0)
  if (!stage) {
    return (
      <main className="grid min-h-dvh place-items-center">
        <Btn onClick={() => go({ name: 'map' })}>回到地图</Btn>
      </main>
    )
  }
  return <BattlePlay key={`${stage.id}-${roundKey}`} stage={stage} onRestart={() => setRoundKey((value) => value + 1)} />
}

function BattlePlay({ stage, onRestart }: { stage: Stage; onRestart: () => void }) {
  const { go, save, setSettings, finishStage, collectWord } = useGame()
  const bank = wordsFor(stage.level).map((word) => word.en)
  const phraseBank = phrasesFor(stage.level).map((word) => word.en)
  const [state, dispatch] = useReducer(
    (current: BattleState, action: BattleAction) => reduceBattle(current, action, () => pickCombo(bank, current.combo, phraseBank)),
    stage.hp,
    (hp) => initialBattle(hp, pickCombo(bank, [], phraseBank)),
  )
  const word = WORD_MAP.get(state.combo[state.step] ?? '')
  const world = worldByLevel(stage.level)
  const [modeling, setModeling] = useState(false)
  const [heardReady, setHeardReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hinted, setHinted] = useState(false)
  const [pulse, setPulse] = useState<number | null>(null)
  const [clipUrl, setClipUrl] = useState<string | null>(null)
  const [timerPct, setTimerPct] = useState(1)
  const [leave, setLeave] = useState(false)
  const phaseRef = useRef(state.phase)
  const tokenRef = useRef(0)
  const clipRef = useRef<VoiceClip | null>(null)
  const clips = useRef<string[]>([])
  const lock = useRef(false)
  const noted = useRef('')
  const finished = useRef(false)
  const slowLock = useRef(false)
  const nudgeSeen = useRef(0)
  phaseRef.current = state.phase

  const wantListen = state.phase === 'speak' && heardReady && !modeling && !paused && !!word
  const { status, heard, retry } = useRecognizer({
    active: wantListen,
    target: word?.en ?? '',
    onMatch: () => {
      if (lock.current || phaseRef.current !== 'speak') return
      lock.current = true
      const clip = clipRef.current
      clipRef.current = null
      void (async () => {
        try {
          const url = clip ? await clip.finish() : null
          if (url) {
            clips.current.push(url)
            setClipUrl(url)
          }
        } finally {
          dispatch({ type: 'correct' })
        }
      })()
    },
    onWrong: () => {
      if (phaseRef.current === 'speak') dispatch({ type: 'wrong' })
    },
  })

  const micBlocked = status === 'denied' || status === 'unsupported' || status === 'error'
  const stuck = micBlocked && !save.settings.parentAssist && state.phase === 'speak' && heardReady && !modeling

  useEffect(() => {
    void micEngine.prepare()
    return () => {
      micEngine.stop()
      clips.current.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  useEffect(() => {
    if (state.phase === 'speak') lock.current = false
  }, [state.phase, state.step, state.round])

  useEffect(() => {
    if (state.phase !== 'speak') {
      setModeling(false)
      setHeardReady(false)
      setPaused(false)
      setHinted(false)
      setPulse(null)
      return
    }
    const token = ++tokenRef.current
    const en = state.combo[state.step]
    let cancelled = false
    setHinted(false)
    setPulse(null)
    setHeardReady(false)
    if (!save.settings.tts || !en) {
      setModeling(false)
      setHeardReady(true)
      return () => {
        cancelled = true
        tokenRef.current += 1
      }
    }
    setModeling(true)
    const run = async () => {
      await speak(en, 0.96)
      await wait(260)
      if (!cancelled && tokenRef.current === token) {
        setModeling(false)
        setHeardReady(true)
      }
    }
    void run()
    return () => {
      cancelled = true
      tokenRef.current += 1
      cancelSpeak()
    }
  }, [save.settings.tts, state.combo, state.phase, state.round, state.step])

  useEffect(() => {
    if (!wantListen) return
    const clip = micEngine.beginClip()
    clipRef.current = clip
    return () => {
      clip?.cancel()
      if (clipRef.current === clip) clipRef.current = null
    }
  }, [wantListen, state.step, state.round])

  useEffect(() => {
    if (state.phase !== 'speak' || !heardReady || modeling || hinted) return
    const id = window.setTimeout(() => {
      setHinted(true)
      void playSlow()
    }, 10000)
    return () => window.clearTimeout(id)
    // playSlow is recreated each render; the timer only needs the speak session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [heardReady, hinted, modeling, state.phase, state.round, state.step])

  useEffect(() => {
    if (state.phase === 'speak' || state.phase === 'victory' || state.phase === 'defeat') return
    const ms = PHASE_MS[state.phase]
    const id = window.setTimeout(() => dispatch({ type: 'advance' }), ms)
    return () => window.clearTimeout(id)
  }, [state.orbs, state.phase, state.round, state.step])

  useEffect(() => {
    if (state.phase === 'word-ok') {
      sfx.sparkle()
      sfx.strike()
    }
    else if (state.phase === 'casting') {
      sfx.spell()
      sfx.strike()
    } else if (state.phase === 'monster-attack') sfx.strike()
    else if (state.phase === 'hero-hurt') sfx.heart()
    else if (state.phase === 'victory') sfx.victory()
    else if (state.phase === 'defeat') sfx.tryAgain()
  }, [state.phase, state.round, state.step])

  useEffect(() => {
    if (state.nudge === 0 || state.nudge === nudgeSeen.current || state.phase !== 'speak') return
    nudgeSeen.current = state.nudge
    sfx.tryAgain()
    const en = state.combo[state.step]
    if (!en || !save.settings.tts) return
    const token = ++tokenRef.current
    let cancelled = false
    setPaused(true)
    setHeardReady(false)
    const run = async () => {
      await speak(en, 0.94)
      await wait(260)
      if (!cancelled && tokenRef.current === token) {
        setPaused(false)
        setHeardReady(true)
      }
    }
    void run()
    return () => {
      cancelled = true
      tokenRef.current += 1
      cancelSpeak()
    }
  }, [save.settings.tts, state.combo, state.nudge, state.phase, state.step])

  useEffect(() => {
    if (state.phase !== 'word-ok') return
    const en = state.combo[state.step]
    const key = `${state.round}-${state.step}-${en}`
    if (!en || noted.current === key) return
    noted.current = key
    collectWord(en)
  }, [collectWord, state.combo, state.phase, state.round, state.step])

  useEffect(() => {
    if (state.phase !== 'victory' || finished.current) return
    finished.current = true
    finishStage(stage.id, starsForHearts(state.heroHp))
  }, [finishStage, stage.id, state.heroHp, state.phase])

  useEffect(() => {
    const armed =
      state.phase === 'speak' &&
      heardReady &&
      !modeling &&
      !paused &&
      !save.settings.parentAssist &&
      !stuck &&
      save.settings.timerSec > 0
    if (!armed) {
      setTimerPct(1)
      return
    }
    const total = save.settings.timerSec * 1000
    const start = performance.now()
    let frame = 0
    const loop = (now: number) => {
      const left = 1 - (now - start) / total
      if (left <= 0) {
        setTimerPct(0)
        dispatch({ type: 'timeout' })
        return
      }
      setTimerPct(left)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [heardReady, modeling, paused, save.settings.parentAssist, save.settings.timerSec, state.phase, state.round, state.step, state.tries, stuck])

  async function playSlow() {
    if (!word || slowLock.current) return
    slowLock.current = true
    const token = ++tokenRef.current
    setPaused(true)
    setHeardReady(false)
    await speakSlow(word.chunks, word.en, setPulse, () => tokenRef.current === token && phaseRef.current === 'speak')
    setPulse(null)
    if (tokenRef.current === token && phaseRef.current === 'speak') {
      setPaused(false)
      setHeardReady(true)
    }
    slowLock.current = false
  }

  const spell = spellKind(state.round)
  const wizardMood = state.phase === 'victory' ? 'win' : state.phase === 'hero-hurt' || state.phase === 'defeat' ? 'hurt' : state.phase === 'casting' || state.phase === 'word-ok' ? 'cast' : 'idle'
  const wordStrike = state.phase === 'word-ok' || state.phase === 'casting'
  const wizardClass = wordStrike
    ? 'hero-strike'
    : state.phase === 'monster-attack'
      ? 'hero-flinch'
      : state.phase === 'hero-hurt' || state.phase === 'defeat'
        ? 'knockback'
        : 'bob'
  const monsterClass = wordStrike ? 'foe-flinch' : state.phase === 'monster-attack' ? 'foe-strike' : ''
  const monsterMood =
    state.phase === 'victory' || (state.phase === 'monster-hit' && state.monsterHp <= 0)
      ? 'down'
      : state.phase === 'monster-hit'
        ? 'hit'
        : state.phase === 'monster-attack'
          ? 'attack'
          : 'idle'
  const owl = owlLine(state.phase, word?.en ?? '', modeling, hinted, state.tries, micBlocked && !save.settings.parentAssist)
  const stars = starsForHearts(state.heroHp)
  const upcoming = nextStage(stage.id)

  return (
    <main className="relative min-h-dvh lg:h-dvh lg:overflow-hidden" style={{ background: world.bg }} data-testid="battle" data-phase={state.phase}>
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col lg:grid lg:h-full lg:min-h-0 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-3 lg:p-3">
        <header className="m-3 flex items-center gap-2 rounded-full border-[3px] border-[#4a3428] bg-[#fff6e6] px-3 py-2 text-[#4a3428] shadow-[0_5px_0_#4a3428] lg:col-span-2 lg:m-0">
          <Btn tone="sky" className="!min-h-12 !px-4" testId="back" onClick={() => setLeave(true)}>
            返回
          </Btn>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-2xl">
              {world.name} · 第{stage.index}关
            </p>
            <p className="truncate text-sm font-bold">{stage.name}</p>
          </div>
          <Btn
            tone={save.settings.parentAssist ? 'berry' : 'cream'}
            className="!min-h-12 !px-3 whitespace-nowrap"
            testId="parent-toggle"
            onClick={() => setSettings({ parentAssist: !save.settings.parentAssist })}
          >
            <span className="sm:hidden">辅助</span>
            <span className="hidden sm:inline">家长辅助</span>
          </Btn>
        </header>

        <section className="relative mx-3 min-h-[240px] overflow-hidden rounded-[32px] border-[3px] border-[#4a3428] bg-white/25 lg:mx-0 lg:h-full lg:min-h-0">
          <Scenery level={stage.level} />
          {(state.phase === 'casting' || state.phase === 'monster-hit') && <SpellVisual kind={spell} />}
          {wordStrike && <StrikeImpact side="foe" />}
          {state.phase === 'monster-hit' && <ImpactBurst />}
          {state.phase === 'monster-attack' && <AttackVisual kind={stage.attack} />}
          {state.phase === 'monster-attack' && <StrikeImpact side="hero" />}
          {state.phase === 'hero-hurt' && <Bonk />}
          {state.phase === 'casting' && (
            <div className="pointer-events-none absolute inset-x-0 top-2 z-20 text-center" data-testid="spell-banner">
              <p className="spell-title font-display text-6xl sm:text-7xl">言出法随！</p>
              <p className="font-black">{SPELL_NAME[spell]}</p>
            </div>
          )}
          <div className="relative flex h-full flex-col justify-end px-2 pt-3 pb-2">
            <div className={`mb-1 ${state.phase === 'hero-hurt' ? 'heart-bounce' : ''}`}>
              <Hearts hp={state.heroHp} max={HERO_MAX} />
            </div>
            <div className="grid grid-cols-2 items-end">
              <div>
                <div key={`hero-${state.phase}-${state.round}-${state.step}`} className={`relative mx-auto h-40 w-40 sm:h-52 sm:w-52 ${wizardClass}`}>
                  {wordStrike ? (
                    <svg viewBox="0 0 80 80" className="speed-lines absolute top-8 -left-3 h-16 w-16" aria-hidden="true">
                      <path d="M6 22 H70 M2 40 H58 M12 58 H74" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
                      <path d="M6 22 H70 M2 40 H58 M12 58 H74" fill="none" stroke="#7dcec0" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  ) : null}
                  <Wizard mood={wizardMood} />
                </div>
                <p className="mx-auto w-fit rounded-full bg-[#fff6e6] px-3 text-center font-display text-2xl text-[#4a3428]">诸葛亮</p>
              </div>
              <div>
                <div className="mb-1 flex justify-center gap-1" data-testid="monster-hp" data-hp={state.monsterHp}>
                  {Array.from({ length: state.monsterMax }, (_, index) => (
                    <span key={index} className={index < state.monsterHp ? 'pip pip-on' : 'pip'} />
                  ))}
                </div>
                <div className={stage.boss ? 'origin-bottom scale-110' : ''}>
                  <div key={`foe-${state.phase}-${state.round}-${state.step}`} className={`relative mx-auto h-40 w-40 sm:h-52 sm:w-52 ${monsterClass}`}>
                    <Monster kind={stage.monster} mood={monsterMood} />
                  </div>
                </div>
                <p className="mx-auto w-fit rounded-full bg-[#fff6e6] px-3 text-center font-display text-2xl text-[#4a3428]">{stage.monsterName}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="battle-card card-pop relative m-3 flex flex-col items-center gap-1.5 overflow-hidden p-2 lg:m-0 lg:min-h-0 lg:overflow-y-auto">
          {state.phase === 'word-ok' ? <SparkleField /> : null}
          <div className="flex w-full items-center gap-2">
            <div className="h-12 w-12 shrink-0">
              <Owl mood={owl.mood} />
            </div>
            <p className="bubble flex-1 text-lg font-bold" data-testid="owl-line">
              {owl.text}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((index) => (
              <div key={index} className={index < state.orbs ? 'orb orb-on' : 'orb'} data-testid="orb" data-filled={index < state.orbs ? 'yes' : 'no'}>
                {index < state.orbs && state.combo[index] ? (
                  <WordArt word={state.combo[index]} className="h-16 w-16" />
                ) : (
                  <span className="text-2xl text-[#d9c7a4]">✦</span>
                )}
              </div>
            ))}
          </div>
          <p className="font-black">咒语 {Math.min(state.orbs, 3)}/3</p>

          {word ? (
            <div key={`${state.round}-${state.step}`} className="deal-in relative flex flex-col items-center gap-2">
              {state.phase === 'word-ok' ? <p className="praise-stamp font-display">真棒！</p> : null}
              <div className="relative grid h-28 w-28 place-items-center">
                <TimerRing pct={save.settings.parentAssist || save.settings.timerSec === 0 || stuck ? null : timerPct} />
                <WordArt word={word.en} className="relative h-24 w-24" />
              </div>
              <PhonicsWord chunks={word.chunks} pulse={pulse} testId="battle-word" huge chips={false} sentence={word.en.includes(' ')} />
              <p className="font-display text-3xl leading-none">{word.zh}</p>
            </div>
          ) : null}

          <div className="flex gap-1" data-testid="tries" data-tries={state.tries}>
            {Array.from({ length: 3 }, (_, index) => (
              <span key={index} className={index < state.tries ? 'try-on' : 'try-off'} />
            ))}
          </div>

          {stuck ? (
            <div className="w-full rounded-3xl bg-[#fff1c9] p-3 text-center">
              <p className="font-bold">这个浏览器还听不见声音。请允许麦克风，或请家长帮忙。</p>
              <Btn className="mt-2" tone="berry" testId="enable-parent" onClick={() => setSettings({ parentAssist: true })}>
                打开家长辅助
              </Btn>
            </div>
          ) : null}

          <div className="grid w-full grid-cols-2 gap-2">
            <Btn
              tone="sky"
              className="!min-h-12"
              testId="listen"
              disabled={!word || state.phase !== 'speak'}
              onClick={() => {
                if (!word || state.phase !== 'speak') return
                const token = ++tokenRef.current
                setPaused(true)
                setHeardReady(false)
                void speak(word.en, 0.96)
                  .then(() => wait(260))
                  .finally(() => {
                    if (tokenRef.current === token && phaseRef.current === 'speak') {
                      setPaused(false)
                      setHeardReady(true)
                    }
                  })
              }}
            >
              听一听
            </Btn>
            <Btn tone="grape" className="!min-h-12" testId="slow" disabled={!word || state.phase !== 'speak'} onClick={() => void playSlow()}>
              慢速跟读
            </Btn>
          </div>

          <MicGlow
            listening={status === 'listening'}
            label={status === 'listening' ? '正在听…' : micBlocked ? '点我再说' : '我说！'}
            onClick={() => {
              sfx.prime()
              void micEngine.prepare()
              retry()
            }}
          />
          {clipUrl ? (
            <Btn
              tone="cream"
              className="!min-h-12"
              testId="play-clip"
              onClick={() => {
                const audio = new Audio(clipUrl)
                void audio.play()
              }}
            >
              听听我的声音
            </Btn>
          ) : null}

          {save.settings.parentAssist ? (
            <div className="grid w-full grid-cols-2 gap-2">
              <Btn tone="leaf" className="!min-h-12" testId="parent-yes" disabled={state.phase !== 'speak'} onClick={() => dispatch({ type: 'correct' })}>
                念对啦！
              </Btn>
              <Btn tone="cream" className="!min-h-12" testId="parent-retry" disabled={state.phase !== 'speak'} onClick={() => dispatch({ type: 'wrong' })}>
                再试试
              </Btn>
            </div>
          ) : null}
          {save.settings.parentAssist && heard ? <p className="text-sm text-[#7a6154]">家长看到的声音：{heard}</p> : null}
        </section>
      </div>

      {state.phase === 'victory' ? (
        <>
          <Confetti />
          <Modal title="任务完成！">
            <div className="flex flex-col items-center gap-3" data-testid="victory">
              <Stars n={stars} />
              <p className="text-center text-lg">你赢啦！这一关的朋友被你说服啦。</p>
              <div className="flex flex-wrap justify-center gap-2">
                {state.spoken.map((en) => (
                  <div key={en} className="w-20 text-center">
                    <WordArt word={en} className="h-16 w-16" />
                    <p className="font-bold">{en}</p>
                  </div>
                ))}
              </div>
              {upcoming ? (
                <Btn
                  testId="next-stage"
                  onClick={() => {
                    sfx.prime()
                    void micEngine.prepare()
                    go({ name: 'battle', stageId: upcoming.id })
                  }}
                >
                  下一关
                </Btn>
              ) : null}
              <Btn tone="sky" testId="retry-stage" onClick={onRestart}>
                再玩一次
              </Btn>
              <Btn tone="cream" testId="back-map" onClick={() => go({ name: 'stages', level: stage.level })}>
                回到地图
              </Btn>
            </div>
          </Modal>
        </>
      ) : null}

      {state.phase === 'defeat' ? (
        <Modal title="失败了，再来一次！" titleTestId="defeat-title">
          <div className="flex flex-col items-center gap-3" data-testid="defeat">
            <div className="h-24 w-24">
              <Owl mood="oops" />
            </div>
            <p className="text-center text-lg">我相信你。我们再来一次吧！</p>
            <Btn testId="retry-stage" onClick={onRestart}>
              再来一次
            </Btn>
            <Btn tone="cream" testId="back-map" onClick={() => go({ name: 'stages', level: stage.level })}>
              回到地图
            </Btn>
          </div>
        </Modal>
      ) : null}

      {leave ? (
        <Modal title="要离开这一关吗？">
          <p className="mb-3 text-center">这一关还没保存，离开后要重新开始。</p>
          <div className="grid grid-cols-2 gap-2">
            <Btn tone="cream" onClick={() => setLeave(false)}>
              留下
            </Btn>
            <Btn tone="berry" testId="confirm-leave" onClick={() => go({ name: 'stages', level: stage.level })}>
              离开
            </Btn>
          </div>
        </Modal>
      ) : null}
    </main>
  )
}

function owlLine(
  phase: BattleState['phase'],
  word: string,
  modeling: boolean,
  hinted: boolean,
  tries: number,
  needsParent: boolean,
): { text: string; mood: 'idle' | 'cheer' | 'think' | 'oops' } {
  if (phase === 'victory') return { text: '任务完成！言出法随！', mood: 'cheer' }
  if (phase === 'defeat') return { text: '我一直陪着你，再试一次就好。', mood: 'oops' }
  if (phase === 'casting') return { text: '言出法随！', mood: 'cheer' }
  if (phase === 'monster-hit') return { text: '妙计成功！', mood: 'cheer' }
  if (phase === 'monster-attack') return { text: '它来闹着玩啦，小心～', mood: 'oops' }
  if (phase === 'hero-hurt') return { text: '没关系，还有爱心！', mood: 'oops' }
  if (phase === 'intro') return { text: '任务来啦！先听，再说两个词和一句短句。', mood: 'cheer' }
  if (phase === 'word-ok') return { text: word.includes(' ') ? '短句说对啦！' : '真棒！下一个。', mood: 'cheer' }
  if (modeling) return { text: `先听一听：${word}`, mood: 'think' }
  if (needsParent) return { text: '麦克风还不能听。可以请家长打开辅助模式。', mood: 'think' }
  if (hinted) return { text: '慢慢说，一个音一个音来。', mood: 'think' }
  if (tries < 3) return { text: '再试试，大声一点！', mood: 'oops' }
  if (word.includes(' ')) return { text: `现在说短句：${word}`, mood: 'idle' }
  return { text: `轮到你啦，说 ${word}`, mood: 'idle' }
}

function TimerRing({ pct }: { pct: number | null }) {
  const radius = 52
  const circ = 2 * Math.PI * radius
  const dash = pct == null ? circ : Math.max(0, circ * pct)
  const color = pct != null && pct < 0.28 ? '#ff5d73' : '#3cbe6a'
  return (
    <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="60" cy="60" r={radius} fill="none" stroke="#f3e2c2" strokeWidth="8" />
      {pct != null ? (
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          transform="rotate(-90 60 60)"
        />
      ) : null}
    </svg>
  )
}

function MicGlow({ listening, label, onClick }: { listening: boolean; label: string; onClick: () => void }) {
  const [level, setLevel] = useState(0)
  useEffect(() => micEngine.subscribe((value) => setLevel(value)), [])
  return (
    <button
      type="button"
      data-testid="mic-button"
      onClick={onClick}
      className={`mic-btn ${listening ? 'mic-live' : ''}`}
      style={{ boxShadow: `0 0 0 ${6 + level * 22}px rgba(255, 208, 64, ${0.22 + level * 0.4}), 0 6px 0 #4a3428` }}
    >
      <MicIcon />
      <span>{label}</span>
    </button>
  )
}
