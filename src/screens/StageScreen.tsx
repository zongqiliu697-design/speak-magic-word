import { useState } from 'react'
import { Monster } from '../art/Characters'
import { Btn, Stars, TopBar } from '../components/Ui'
import { isStageUnlocked, stagesFor, worldByLevel } from '../data/stages'
import type { Level } from '../data/words'
import { sfx } from '../lib/audio'
import { micEngine } from '../lib/mic'
import { useGame } from '../state'

export function StageScreen({ level }: { level: Level }) {
  const { go, save, setSettingsOpen } = useGame()
  const world = worldByLevel(level)
  const stages = stagesFor(level)
  const [tip, setTip] = useState('')
  return (
    <main className="min-h-dvh" style={{ background: world.bg }}>
      <div className="mx-auto max-w-5xl">
        <TopBar
          title={`${world.name} · ${world.raz}`}
          onBack={() => go({ name: 'map' })}
          extra={
            <Btn tone="cream" className="!min-h-12 !px-3" onClick={() => setSettingsOpen(true)} testId="open-settings">
              设置
            </Btn>
          }
        />
        <p className="px-5 text-center text-lg font-bold" style={{ color: world.ink }}>
          {world.tagline}
        </p>
        {tip ? <p className="mx-auto mt-2 max-w-md rounded-full bg-white px-4 py-2 text-center font-bold">{tip}</p> : null}
        <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => {
            const open = isStageUnlocked(stage, save.cleared)
            const stars = save.stars[stage.id] ?? 0
            const nextId = stages.find((item) => isStageUnlocked(item, save.cleared) && !save.cleared.includes(item.id))?.id
            return (
              <button
                key={stage.id}
                type="button"
                data-testid={`stage-${stage.id}`}
                data-locked={open ? 'no' : 'yes'}
                onClick={() => {
                  if (!open) {
                    setTip('先通过上一关，再来这里哦！')
                    sfx.tryAgain()
                    return
                  }
                  sfx.prime()
                  void micEngine.prepare()
                  go({ name: 'battle', stageId: stage.id })
                }}
                className={`card-pop p-3 text-center ${open ? '' : 'opacity-60'} ${stage.id === nextId ? 'node-pulse' : ''}`}
              >
                <div className="mx-auto h-28 w-28">
                  <Monster kind={stage.monster} />
                </div>
                <p className="font-bold">
                  第 {stage.index} 关 {stage.boss ? '· 大任务' : ''}
                </p>
                <h2 className="font-display text-3xl">{stage.name}</h2>
                <p>{stage.monsterName}</p>
                <p className="text-sm text-[#7a6154]">{stage.blurb}</p>
                <div className="mt-1 flex justify-center">{open ? <Stars n={stars} /> : <span className="font-bold">先通过上一关</span>}</div>
              </button>
            )
          })}
        </div>
      </div>
    </main>
  )
}
