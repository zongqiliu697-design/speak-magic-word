import { useEffect, useMemo, useRef, useState } from 'react'
import { PetFigure } from '../art/Pets'
import { WordArt } from '../art/WordArt'
import { SpeechStatus } from '../components/SpeechStatus'
import { Btn, TopBar } from '../components/Ui'
import { PET_IDS, PET_META, type PetId } from '../data/pets'
import { SENTENCES, WORD_MAP, WORDS } from '../data/words'
import { useRecognizer } from '../hooks/useRecognizer'
import { sfx } from '../lib/audio'
import { drawMany, drawNext, type BubbleFilter } from '../lib/petDeck'
import { stageGoal, stageOf } from '../lib/pet'
import { cancelSpeak, speak, wait } from '../lib/speech'
import { useGame } from '../state'

type Mood = 'idle' | 'chew' | 'jump' | 'giggle'

export function PetScreen() {
  const { save, closePet, noteSpoken, switchPet, acknowledgePet } = useGame()
  const pet = save.pet
  const active = pet.active
  const body = pet.pets[active]
  const meta = PET_META[active]
  const stage = stageOf(body.xp)
  const [filter, setFilter] = useState<BubbleFilter>('all')
  const deck = useRef<string[]>([])
  const guideToken = useRef(0)
  const [mood, setMood] = useState<Mood>('idle')
  const [line, setLine] = useState('小鹤想听你说')
  const [offer, setOffer] = useState<string[]>([])
  const [focus, setFocus] = useState(0)
  const [guiding, setGuiding] = useState(false)
  const [fly, setFly] = useState<string | null>(null)
  const [hearts, setHearts] = useState(false)
  const [evolve, setEvolve] = useState<1 | 2 | 3 | null>(null)
  const [hatch, setHatch] = useState<PetId | 'treat' | null>(null)
  const evolveKey = useRef('')
  const hatchKey = useRef(pet.seenHatchSerial)

  useEffect(() => {
    const drawn = drawMany(filter, 3)
    deck.current = drawn.queue
    setOffer(drawn.picked)
    setFocus(0)
  }, [filter])

  const offerKey = offer.join('|')
  const featured = offer[focus] ?? offer[0] ?? ''

  useEffect(() => {
    const token = ++guideToken.current
    if (!featured) return
    const zh = WORD_MAP.get(featured)?.zh ?? ''
    setLine(`小鹤想听你说：${featured}${zh ? `（${zh}）` : ''}`)
    if (!save.settings.tts) {
      setGuiding(false)
      return
    }
    let cancelled = false
    setGuiding(true)
    const run = async () => {
      await wait(60)
      if (cancelled || guideToken.current !== token) return
      await speak('小鹤想听你说', 0.92, 'zh-CN')
      if (cancelled || guideToken.current !== token) return
      await speak(featured, 0.9, 'en-US')
      await wait(250)
      if (cancelled || guideToken.current !== token) return
      setGuiding(false)
    }
    void run()
    return () => {
      cancelled = true
      cancelSpeak()
    }
  }, [featured, offerKey, save.settings.tts])

  const { status, heard, fault } = useRecognizer({
    active: !guiding && offer.length > 0,
    targets: offer,
    onMatch: (word) => reward(word),
    onWrong: () => {
      sfx.tryAgain()
      setLine('再大声一点，说气泡上的单词。')
    },
  })

  useEffect(() => {
    if (guiding || !featured || !save.settings.tts) return
    const token = guideToken.current
    const timer = window.setTimeout(() => {
      if (guideToken.current !== token) return
      const slow = ++guideToken.current
      setLine(`慢慢跟我读：${featured}`)
      setGuiding(true)
      void (async () => {
        await wait(60)
        if (guideToken.current !== slow) return
        await speak(featured, 0.72, 'en-US')
        await wait(250)
        if (guideToken.current !== slow) return
        setGuiding(false)
      })()
    }, 7000)
    return () => window.clearTimeout(timer)
  }, [featured, guiding, heard, offerKey, save.settings.tts])

  useEffect(() => {
    if (stage <= pet.seenStage[active]) return
    const key = `${active}:${stage}`
    if (evolveKey.current === key) return
    evolveKey.current = key
    setEvolve(stage)
    sfx.victory()
    acknowledgePet(active, stage, pet.hatchSerial)
    window.setTimeout(() => setEvolve(null), 2200)
  }, [acknowledgePet, active, pet.hatchSerial, pet.seenStage, stage])

  useEffect(() => {
    if (pet.hatchSerial <= pet.seenHatchSerial || !pet.lastHatch) return
    if (hatchKey.current === pet.hatchSerial) return
    hatchKey.current = pet.hatchSerial
    setHatch(pet.lastHatch)
    sfx.victory()
    acknowledgePet(active, stage, pet.hatchSerial)
    window.setTimeout(() => setHatch(null), 2400)
  }, [acknowledgePet, active, pet.hatchSerial, pet.lastHatch, pet.seenHatchSerial, stage])

  function reward(word: string) {
    const index = offer.indexOf(word)
    noteSpoken(word, 'pet')
    setFly(word)
    setMood('chew')
    setHearts(true)
    setLine(word.includes(' ') ? '这句话说对啦！' : '好吃！')
    sfx.munch()
    window.setTimeout(() => {
      setMood('jump')
      sfx.boing()
    }, 420)
    window.setTimeout(() => {
      setMood('idle')
      setFly(null)
      setHearts(false)
      setOffer((current) => {
        const drawn = drawNext(deck.current, current, filter)
        deck.current = drawn.queue
        return current.map((item) => (item === word ? drawn.next : item))
      })
      if (index >= 0) setFocus(index)
    }, 900)
  }

  const goal = stageGoal(stage)
  const xpPct = stage === 3 ? 100 : Math.min(100, Math.round((body.xp / goal) * 100))
  const happyHearts = Math.max(1, Math.round(body.happiness / 20))
  const poolSize = filter === 'word' ? WORDS.length : filter === 'sentence' ? SENTENCES.length : WORDS.length + SENTENCES.length
  const eggName = useMemo(() => {
    const next = PET_IDS.find((id) => !pet.pets[id].unlocked)
    return next ? PET_META[next].egg : '星星蛋'
  }, [pet.pets])

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col pb-6" data-testid="pet-park" data-pool={poolSize}>
      <TopBar title="宠物乐园" onBack={closePet} />
      <div className="mx-4 mb-2 grid grid-cols-3 gap-2">
        <Btn tone={filter === 'all' ? 'sun' : 'cream'} testId="pet-filter-all" onClick={() => setFilter('all')}>
          全部
        </Btn>
        <Btn tone={filter === 'word' ? 'leaf' : 'cream'} testId="pet-filter-word" onClick={() => setFilter('word')}>
          单词
        </Btn>
        <Btn tone={filter === 'sentence' ? 'sky' : 'cream'} testId="pet-filter-sentence" onClick={() => setFilter('sentence')}>
          句子
        </Btn>
      </div>
      <div className="mx-4 mb-2 rounded-[28px] border-[3px] border-[#4a3428] bg-white/80 px-4 py-2">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-3xl">{meta.name}</p>
          <p className="font-bold">
            {meta.stages[stage - 1]} · 开心 {'♥'.repeat(happyHearts)}
          </p>
        </div>
        <div className="mt-1 h-3 overflow-hidden rounded-full border-2 border-[#4a3428] bg-[#efe4d2]">
          <div className="h-full bg-[#ff8a00]" style={{ width: `${xpPct}%` }} data-testid="pet-xp" data-xp={body.xp} />
        </div>
        <p className="mt-1 text-sm font-bold">
          {stage === 3 ? '已经是传奇神兽啦' : `再说 ${Math.max(0, goal - body.xp)} 个词就进化`}
          {pet.eggs > 0 ? ` · ${eggName}还差 ${Math.max(0, 3 - pet.hatchCount)} 个魔法词` : ''}
        </p>
        <p className="mt-1 text-center font-display text-2xl" data-testid="pet-line">
          {line}
        </p>
      </div>

      <div className="relative mx-4 h-80 rounded-[32px] border-[3px] border-[#4a3428] bg-gradient-to-b from-[#fff4c8] to-[#d9f6ff]">
        {hearts ? <FloatingHearts /> : null}
        {evolve != null || hatch != null ? <StageSparkles /> : null}
        {evolve != null || hatch != null ? (
          <div className="pointer-events-none absolute top-[14%] left-1/2 z-[5] flex w-40 -translate-x-1/2 flex-col gap-1">
            {evolve != null ? (
              <p className="celebrate-ribbon" data-testid="evolve-banner">
                进化啦！{meta.name}变成了{meta.stages[evolve - 1]}
              </p>
            ) : null}
            {hatch != null ? (
              <p className="celebrate-ribbon" data-testid="hatch-banner">
                {hatch === 'treat' ? '星星点心！' : `孵出来啦！${PET_META[hatch].name}来陪你啦`}
              </p>
            ) : null}
          </div>
        ) : null}
        <div className="pointer-events-none absolute inset-x-10 top-8 bottom-8" data-testid="pet-figure-wrap">
          <PetFigure id={active} stage={stage} equipped={body.equipped} mood={mood} />
        </div>
        {fly ? (
          <div className="food-fly pointer-events-none absolute top-1/2 left-1/2 h-16 w-16">
            <WordArt word={fly} className="h-16 w-16" />
          </div>
        ) : null}
        {offer.map((word, index) => {
          const spot = SPOTS[index] ?? SPOTS[0]
          const zh = WORD_MAP.get(word)?.zh ?? word
          const sentence = word.includes(' ')
          const featuredBubble = word === featured
          return (
            <div
              key={`${filter}-${word}`}
              data-testid={`pet-bubble-${word}`}
              data-focus={featuredBubble ? 'yes' : 'no'}
              className={`pointer-events-none absolute grid place-items-center rounded-3xl border-[3px] border-[#4a3428] bg-white p-1 shadow-[0_5px_0_#4a3428] ${sentence ? 'w-36' : 'w-24'} ${featuredBubble ? 'pet-focus' : ''}`}
              style={spot}
            >
              <WordArt word={word} className={sentence ? 'h-8 w-8' : 'h-12 w-12'} />
              <span className={`text-center font-black leading-tight ${sentence ? 'text-[11px]' : 'text-sm'}`}>{word}</span>
              <span className="text-center text-[11px] font-bold">{zh}</span>
            </div>
          )
        })}
      </div>

      <div className="mx-4 mt-3">
        <SpeechStatus status={status} fault={fault} heard={heard} />
        <p className="mt-2 text-center text-sm font-bold text-[#7a6154]">跟着小鹤读。三个都可以说，点一下不算，说多少个都可以。</p>
      </div>

      {body.wardrobe.length > 0 ? (
        <div className="mx-4 mt-3">
          <p className="mb-2 text-center font-bold">衣橱</p>
          <div className="flex flex-wrap justify-center gap-2">
            {body.wardrobe.map((word) => (
              <div
                key={word}
                data-testid={`wardrobe-${word}`}
                className={`rounded-2xl border-[3px] border-[#4a3428] p-1 ${body.equipped.includes(word) ? 'bg-[#ffd447]' : 'bg-white'}`}
              >
                <WordArt word={word} className="h-12 w-12" />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mx-4 mt-4 flex justify-center gap-3">
        {PET_IDS.map((id) => {
          const unlocked = pet.pets[id].unlocked
          return (
            <button
              key={id}
              type="button"
              disabled={!unlocked}
              data-testid={`pet-switch-${id}`}
              onClick={() => switchPet(id)}
              className={`h-20 w-20 rounded-3xl border-[3px] border-[#4a3428] ${id === active ? 'bg-[#ffd447]' : 'bg-white'} disabled:opacity-40`}
            >
              <PetFigure id={id} stage={stageOf(pet.pets[id].xp)} equipped={pet.pets[id].equipped} mood="idle" />
            </button>
          )
        })}
      </div>

    </main>
  )
}

const SPOTS = [
  { top: '8%', left: '4%' },
  { top: '8%', right: '4%' },
  { bottom: '4%', left: '50%', transform: 'translateX(-50%)' },
]

function StageSparkles() {
  return (
    <div className="pointer-events-none absolute inset-x-[28%] top-[18%] bottom-[28%]" aria-hidden="true">
      <span className="sparkle absolute top-2 left-2 text-2xl">✦</span>
      <span className="sparkle absolute top-6 right-3 text-xl">✦</span>
      <span className="sparkle absolute bottom-4 left-8 text-lg">✦</span>
    </div>
  )
}

function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center gap-3" aria-hidden="true">
      <span className="heart-pop text-3xl">♥</span>
      <span className="heart-pop text-3xl [animation-delay:120ms]">♥</span>
      <span className="heart-pop text-3xl [animation-delay:240ms]">♥</span>
    </div>
  )
}
