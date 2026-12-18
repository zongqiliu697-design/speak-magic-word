import { Owl, Wizard } from '../art/Characters'
import { SparkleField } from '../components/Fx'
import { Btn } from '../components/Ui'
import { WORDS } from '../data/words'
import { useGame } from '../state'

export function TitleScreen() {
  const { go, save, setHelpOpen, setSettingsOpen } = useGame()
  const learned = WORDS.filter((word) => (save.words[word.en] ?? 0) > 0).length
  return (
    <main className="relative mx-auto flex min-h-dvh max-w-3xl flex-col items-center px-4 py-6 text-center">
      <SparkleField />
      <div className="relative z-10 flex w-full items-end justify-center gap-2">
        <div className="h-28 w-28 sm:h-36 sm:w-36">
          <Owl mood="cheer" />
        </div>
        <div className="h-40 w-36 sm:h-52 sm:w-44">
          <div className="bob h-full">
            <Wizard mood="win" />
          </div>
        </div>
      </div>
      <p className="relative z-10 mt-2 rounded-full bg-white/80 px-4 py-1 text-sm font-bold">5 岁 · 三国小任务 · RAZ A–D</p>
      <h1 className="title-wiggle font-display relative z-10 mt-3 text-6xl text-[#1f8a78] sm:text-7xl">言出法随</h1>
      <p className="relative z-10 text-2xl font-black text-[#c4554a]">诸葛亮出山</p>
      <p className="relative z-10 mt-2 max-w-md text-lg">先说两个单词，再说一句短句，羽扇一挥，妙计就成真。</p>
      {learned > 0 ? <p className="relative z-10 mt-1 font-bold">妙计词典已学会 {learned} 个词</p> : null}
      <div className="relative z-10 mt-6 flex w-full max-w-sm flex-col gap-3">
        <Btn tone="leaf" testId="pet-park" onClick={() => go({ name: 'pet' })}>
          宠物乐园 · 养小宠
        </Btn>
        <Btn testId="start-adventure" onClick={() => go({ name: 'map' })}>
          开始闯关
        </Btn>
        <div className="grid grid-cols-2 gap-3">
          <Btn tone="berry" testId="word-book" onClick={() => go({ name: 'book' })}>
            妙计词典
          </Btn>
          <Btn tone="sky" testId="how-to" onClick={() => setHelpOpen(true)}>
            怎么玩
          </Btn>
        </div>
        <Btn tone="cream" onClick={() => setSettingsOpen(true)} testId="open-settings">
          家长设置
        </Btn>
      </div>
    </main>
  )
}
