import { Monster } from '../art/Characters'
import { Btn, Stars, TopBar } from '../components/Ui'
import { STAGES, WORLDS, worldStars } from '../data/stages'
import { useGame } from '../state'

export function MapScreen() {
  const { go, save, setSettingsOpen } = useGame()
  const total = Object.values(save.stars).reduce((sum, n) => sum + n, 0)
  return (
    <main className="mx-auto min-h-dvh max-w-3xl pb-8">
      <TopBar
        title="出山去哪里？"
        onBack={() => go({ name: 'title' })}
        extra={
          <>
            <Btn tone="berry" className="!min-h-12 !px-3" testId="word-book" onClick={() => go({ name: 'book' })}>
              词典
            </Btn>
            <Btn tone="sun" className="!min-h-12 !px-3" onClick={() => setSettingsOpen(true)} testId="open-settings">
              设置
            </Btn>
          </>
        }
      />
      <p className="px-5 text-center text-lg">诸葛亮要走四章三国小故事。每一章有八关，一关一关往前走。</p>
      <p className="mb-3 text-center font-bold">一共 {total} 颗星</p>
      <div className="relative mx-auto flex max-w-xl flex-col gap-4 px-4">
        <div className="absolute top-8 bottom-8 left-8 w-1 -translate-x-1/2 border-l-4 border-dashed border-[#4a3428]/25" />
        {WORLDS.map((world) => {
          const first = STAGES.find((stage) => stage.level === world.level)
          const stars = worldStars(world.level, save.stars)
          return (
            <button
              key={world.level}
              type="button"
              data-testid={`world-${world.level}`}
              onClick={() => go({ name: 'stages', level: world.level })}
              className="relative ml-6 rounded-[28px] border-[3px] border-[#4a3428] p-4 text-left shadow-[0_8px_0_#4a3428] active:translate-y-1 active:shadow-[0_3px_0_#4a3428]"
              style={{ background: world.bg, color: world.ink }}
            >
              <div className="flex items-center gap-3">
                <div className="h-24 w-24 shrink-0">{first ? <Monster kind={first.monster} /> : null}</div>
                <div>
                  <p className="text-sm font-black">{world.raz}</p>
                  <h2 className="font-display text-4xl leading-none">{world.name}</h2>
                  <p className="font-bold">{world.en}</p>
                  <p className="text-sm">{world.tagline}</p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-bold">
                    <Stars n={Math.min(3, stars.got)} />
                    <span>
                      {stars.got}/{stars.total}
                    </span>
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </main>
  )
}
