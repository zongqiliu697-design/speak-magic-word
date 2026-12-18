import { useEffect, useMemo, useRef, useState } from 'react'
import { PetFigure } from '../art/Pets'
import { WordArt } from '../art/WordArt'
import { Confetti } from '../components/Fx'
import { SpeechStatus } from '../components/SpeechStatus'
import { Btn, TopBar } from '../components/Ui'
import { FOODS, OUTFITS, PET_IDS, PET_META, type PetId } from '../data/pets'
import { WORD_MAP } from '../data/words'
import { useRecognizer } from '../hooks/useRecognizer'
import { sfx } from '../lib/audio'
import { stageGoal, stageOf } from '../lib/pet'
import { speak } from '../lib/speech'
import { useGame } from '../state'

type Mood = 'idle' | 'chew' | 'jump' | 'giggle'
type Tab = 'feed' | 'dress'

const GIGGLES = ['嘿嘿！', '再来一个！', '你好呀！', '摸摸我！']

export function PetScreen() {
  const { save, closePet, setSettings, noteSpoken, wearOutfit, switchPet, acknowledgePet } = useGame()
  const pet = save.pet
  const active = pet.active
  const body = pet.pets[active]
  const meta = PET_META[active]
  const stage = stageOf(body.xp)
  const [tab, setTab] = useState<Tab>('feed')
  const [mood, setMood] = useState<Mood>('idle')
  const [line, setLine] = useState('说一个单词喂我吧！')
  const [offer, setOffer] = useState<string[]>(() => pick(FOODS, []))
  const [fly, setFly] = useState<string | null>(null)
  const [hearts, setHearts] = useState(false)
  const [evolve, setEvolve] = useState<1 | 2 | 3 | null>(null)
  const [hatch, setHatch] = useState<PetId | 'treat' | null>(null)
  const evolveKey = useRef('')
  const hatchKey = useRef(pet.seenHatchSerial)

  useEffect(() => {
    setOffer(pick(tab === 'feed' ? FOODS : OUTFITS, []))
  }, [tab, active])

  const { status, heard, fault, retry } = useRecognizer({
    active: evolve == null && hatch == null,
    targets: offer,
    onMatch: (word) => reward(word, true),
    onWrong: () => {
      sfx.tryAgain()
      setLine('再大声一点，说气泡上的单词。')
    },
  })

  const canTapReward = save.settings.parentAssist || fault != null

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

  function reward(word: string, fromVoice: boolean) {
    noteSpoken(word, 'pet')
    setFly(word)
    setMood('chew')
    setHearts(true)
    setLine(tab === 'feed' ? '好吃！' : '好看好看！')
    sfx.munch()
    window.setTimeout(() => {
      setMood('jump')
      setLine(tab === 'feed' ? '嗝～' : '闪闪亮！')
      if (tab === 'feed') sfx.burp()
      else sfx.sparkle()
      sfx.boing()
    }, 680)
    window.setTimeout(() => {
      setMood('idle')
      setFly(null)
      setHearts(false)
      setOffer((current) => replaceOne(current, word, tab === 'feed' ? FOODS : OUTFITS))
    }, 1400)
    if (!fromVoice) sfx.sparkle()
  }

  function onBubble(word: string) {
    sfx.prime()
    if (canTapReward) {
      reward(word, false)
      return
    }
    void speak(word, 0.92)
  }

  const goal = stageGoal(stage)
  const xpPct = stage === 3 ? 100 : Math.min(100, Math.round((body.xp / goal) * 100))
  const happyHearts = Math.max(1, Math.round(body.happiness / 20))
  const eggName = useMemo(() => {
    const next = PET_IDS.find((id) => !pet.pets[id].unlocked)
    return next ? PET_META[next].egg : '星星蛋'
  }, [pet.pets])

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col pb-6" data-testid="pet-park">
      <TopBar
        title="宠物乐园"
        onBack={closePet}
        extra={
          <Btn
            tone={save.settings.parentAssist ? 'berry' : 'cream'}
            className="!min-h-12 !px-3"
            testId="parent-toggle"
            onClick={() => setSettings({ parentAssist: !save.settings.parentAssist })}
          >
            家长辅助
          </Btn>
        }
      />
      <div className="mx-4 mb-2 grid grid-cols-2 gap-2">
        <Btn tone={tab === 'feed' ? 'sun' : 'cream'} testId="pet-tab-feed" onClick={() => setTab('feed')}>
          说单词喂食
        </Btn>
        <Btn tone={tab === 'dress' ? 'grape' : 'cream'} testId="pet-tab-dress" onClick={() => setTab('dress')}>
          说单词换装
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
        <button
          type="button"
          className="absolute inset-x-10 top-8 bottom-8"
          data-testid="pet-tap"
          onClick={() => {
            sfx.boing()
            setMood('giggle')
            setLine(GIGGLES[Math.floor(Math.random() * GIGGLES.length)] ?? '嘿嘿！')
            window.setTimeout(() => setMood('idle'), 700)
          }}
        >
          <PetFigure id={active} stage={stage} equipped={body.equipped} mood={mood} />
        </button>
        {fly ? (
          <div className="food-fly pointer-events-none absolute top-1/2 left-1/2 h-16 w-16">
            <WordArt word={fly} className="h-16 w-16" />
          </div>
        ) : null}
        {offer.map((word, index) => {
          const spot = SPOTS[index] ?? SPOTS[0]
          const zh = WORD_MAP.get(word)?.zh ?? word
          return (
            <button
              key={`${tab}-${word}`}
              type="button"
              data-testid={`pet-bubble-${word}`}
              className="absolute grid w-24 place-items-center rounded-3xl border-[3px] border-[#4a3428] bg-white p-1 shadow-[0_5px_0_#4a3428] active:translate-y-1"
              style={spot}
              onClick={() => onBubble(word)}
            >
              <WordArt word={word} className="h-12 w-12" />
              <span className="font-black">{word}</span>
              <span className="text-xs font-bold">{zh}</span>
            </button>
          )
        })}
      </div>

      <div className="mx-4 mt-3">
        <SpeechStatus
          status={status}
          fault={fault}
          heard={heard}
          assistOn={save.settings.parentAssist}
          onAssist={() => setSettings({ parentAssist: true })}
        />
        <p className="mt-2 text-center text-sm font-bold text-[#7a6154]">
          {canTapReward ? '点气泡就算说对啦。' : '点气泡可以先听一听，再说出那个单词。'}
        </p>
        <div className="mt-2 flex justify-center">
          <Btn tone="sky" className="!min-h-12" testId="pet-retry-mic" onClick={() => { sfx.prime(); retry() }}>
            {status === 'listening' ? '正在听…' : '再听一次'}
          </Btn>
        </div>
      </div>

      {tab === 'dress' ? (
        <div className="mx-4 mt-3">
          <p className="mb-2 text-center font-bold">衣橱 · 点一下就能穿上或脱掉</p>
          <div className="flex flex-wrap justify-center gap-2">
            {body.wardrobe.length === 0 ? <p className="text-sm">说出帽子、颜色或星星，就会收进衣橱。</p> : null}
            {body.wardrobe.map((word) => (
              <button
                key={word}
                type="button"
                data-testid={`wardrobe-${word}`}
                onClick={() => {
                  wearOutfit(word)
                  sfx.sparkle()
                }}
                className={`rounded-2xl border-[3px] border-[#4a3428] p-1 ${body.equipped.includes(word) ? 'bg-[#ffd447]' : 'bg-white'}`}
              >
                <WordArt word={word} className="h-12 w-12" />
              </button>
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

      {evolve != null ? (
        <div className="fixed inset-0 z-40 grid place-items-center bg-[#4a3428]/45 p-6" data-testid="evolve-banner">
          <Confetti />
          <div className="card-pop relative px-8 py-6 text-center">
            <p className="font-display text-5xl text-[#c4554a]">进化啦！</p>
            <p className="mt-2 text-xl font-bold">
              {meta.name}变成了{meta.stages[evolve - 1]}
            </p>
          </div>
        </div>
      ) : null}
      {hatch != null ? (
        <div className="fixed inset-0 z-40 grid place-items-center bg-[#4a3428]/45 p-6" data-testid="hatch-banner">
          <Confetti />
          <div className="card-pop relative px-8 py-6 text-center">
            <p className="font-display text-5xl text-[#1f8a78]">{hatch === 'treat' ? '星星点心！' : '孵出来啦！'}</p>
            <p className="mt-2 text-xl font-bold">{hatch === 'treat' ? '小宠吃得好开心。' : `${PET_META[hatch].name}来陪你啦`}</p>
          </div>
        </div>
      ) : null}
    </main>
  )
}

const SPOTS = [
  { top: '8%', left: '4%' },
  { top: '8%', right: '4%' },
  { bottom: '4%', left: '50%', transform: 'translateX(-50%)' },
]

function pick(pool: readonly string[], avoid: readonly string[]): string[] {
  const fresh = pool.filter((word) => !avoid.includes(word))
  const source = [...(fresh.length >= 3 ? fresh : pool)]
  for (let i = source.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = source[i]
    source[i] = source[j]
    source[j] = swap
  }
  return source.slice(0, 3)
}

function replaceOne(current: string[], used: string, pool: readonly string[]): string[] {
  const next = pool.find((word) => !current.includes(word) && word !== used) ?? used
  return current.map((word) => (word === used ? next : word))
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
