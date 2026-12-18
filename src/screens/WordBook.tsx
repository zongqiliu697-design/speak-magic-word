import { useEffect, useMemo, useRef, useState } from 'react'
import { WordArt } from '../art/WordArt'
import { SpeechStatus } from '../components/SpeechStatus'
import { Btn, Modal, PhonicsWord, Stars, TopBar } from '../components/Ui'
import { PHRASES, WORDS, wordStars, type Level, type Word } from '../data/words'
import { useRecognizer } from '../hooks/useRecognizer'
import { sfx } from '../lib/audio'
import { cancelSpeak, speak, speakSlow } from '../lib/speech'
import { useGame } from '../state'

type Filter = 'all' | 'got' | 'phrase' | Level

export function WordBook() {
  const { closeBook, save, setSettingsOpen } = useGame()
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [current, setCurrent] = useState<Word | null>(null)
  const learned = WORDS.filter((word) => (save.words[word.en] ?? 0) > 0).length
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const source = filter === 'phrase' ? PHRASES : WORDS
    return source.filter((word) => {
      if (filter === 'got' && (save.words[word.en] ?? 0) <= 0) return false
      if ((filter === 'A' || filter === 'B' || filter === 'C' || filter === 'D') && word.level !== filter) return false
      if (!q) return true
      return word.en.includes(q) || word.zh.includes(query.trim())
    })
  }, [filter, query, save.words])

  return (
    <main className="mx-auto min-h-dvh max-w-5xl pb-10">
      <TopBar
        title="妙计词典"
        onBack={closeBook}
        extra={
          <Btn tone="cream" className="!min-h-12 !px-3" onClick={() => setSettingsOpen(true)} testId="open-settings">
            设置
          </Btn>
        }
      />
      <p className="px-4 text-center text-lg">已学会 {learned} / {WORDS.length}</p>
      <div className="flex flex-wrap justify-center gap-2 px-4 py-3">
        {(
          [
            ['all', '全部'],
            ['got', '已学会'],
            ['phrase', '短句'],
            ['A', 'A'],
            ['B', 'B'],
            ['C', 'C'],
            ['D', 'D'],
          ] as const
        ).map(([id, label]) => (
          <Btn key={id} tone={filter === id ? 'sun' : 'cream'} className="!min-h-12 !px-4" onClick={() => setFilter(id)}>
            {label}
          </Btn>
        ))}
      </div>
      <div className="px-4">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="找单词"
          className="card-pop mb-4 w-full px-4 py-3 text-xl outline-none"
          aria-label="找单词"
        />
      </div>
      {shown.length === 0 ? <p className="text-center text-lg font-bold">这里还没有单词，去冒险吧！</p> : null}
      <div className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((word) => {
          const count = save.words[word.en] ?? 0
          return (
            <button key={word.en} type="button" className="card-pop p-3 text-center [content-visibility:auto] [contain-intrinsic-size:16rem]" onClick={() => setCurrent(word)} data-testid={`book-${word.en}`}>
              <WordArt word={word.en} className="mx-auto h-32 w-32" />
              <p className={`font-black ${word.en.includes(' ') ? 'text-2xl' : 'text-3xl'}`}>{word.en}</p>
              <p className="font-display text-xl">{word.zh}</p>
              <p className="text-sm font-bold">Level {word.level}</p>
              <div className="mt-1 flex justify-center">
                <Stars n={wordStars(count)} />
              </div>
            </button>
          )
        })}
      </div>
      {current ? <Practice word={current} onClose={() => setCurrent(null)} /> : null}
    </main>
  )
}

function Practice({ word, onClose }: { word: Word; onClose: () => void }) {
  const { save, noteSpoken, setSettings } = useGame()
  const [pulse, setPulse] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [listenOn, setListenOn] = useState(false)
  const [flash, setFlash] = useState(false)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      cancelSpeak()
    }
  }, [])
  const { status, heard, fault, retry } = useRecognizer({
    active: listenOn && !paused && !flash,
    target: word.en,
    onMatch: () => {
      noteSpoken(word.en, 'book')
      setFlash(true)
      setListenOn(false)
      sfx.sparkle()
    },
    onWrong: () => sfx.tryAgain(),
  })

  useEffect(() => {
    if (!save.settings.tts) return
    void speak(word.en, 0.96)
    return () => cancelSpeak()
  }, [save.settings.tts, word.en])

  const slow = async () => {
    setPaused(true)
    await speakSlow(word.chunks, word.en, setPulse, () => alive.current)
    setPulse(null)
    setPaused(false)
  }

  return (
    <Modal title={word.zh} onClose={onClose}>
      <WordArt word={word.en} className="mx-auto h-44 w-44" />
      <div className="my-3">
        <PhonicsWord chunks={word.chunks} pulse={pulse} huge sentence={word.en.includes(' ')} />
      </div>
      <p className="mb-3 text-center text-sm font-bold">Level {word.level}</p>
      <Stars n={wordStars(save.words[word.en] ?? 0)} />
      {flash ? <p className="my-2 text-center font-display text-3xl text-[#ff7aa2]">学会啦！</p> : null}
      <div className="my-2">
        <SpeechStatus
          status={status}
          fault={fault}
          heard={heard}
          assistOn={save.settings.parentAssist}
          onAssist={() => setSettings({ parentAssist: true })}
        />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Btn
          tone="sky"
          testId="listen"
          onClick={() => {
            setPaused(true)
            void speak(word.en, 0.96).then(() => setPaused(false))
          }}
        >
          听一听
        </Btn>
        <Btn tone="grape" testId="slow" onClick={() => void slow()}>
          慢速跟读
        </Btn>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <Btn
          tone="sun"
          className="!min-h-14 !px-3"
          testId="practice-mic"
          onClick={() => {
            sfx.prime()
            setFlash(false)
            setListenOn(true)
            retry()
          }}
        >
          {status === 'listening' ? '正在听…' : '我说这个词'}
        </Btn>
        {save.settings.parentAssist ? (
          <Btn
            tone="leaf"
            className="!min-h-14 !px-3"
            testId="parent-yes"
            onClick={() => {
              noteSpoken(word.en, 'book')
              setFlash(true)
              sfx.sparkle()
            }}
          >
            念对啦！
          </Btn>
        ) : (
          <Btn tone="cream" className="!min-h-14 !px-3" onClick={() => setSettings({ parentAssist: true })}>
            打开家长辅助
          </Btn>
        )}
      </div>
      <Btn tone="cream" className="mt-3 w-full" testId="close-practice" onClick={onClose}>
        关闭
      </Btn>
    </Modal>
  )
}
