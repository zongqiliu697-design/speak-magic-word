import { useState, type ReactNode } from 'react'
import { Btn, Modal } from './Ui'
import { useGame } from '../state'
import type { Settings } from '../lib/storage'

const TIMERS: Settings['timerSec'][] = [0, 20, 30, 45]

export function SettingsModal() {
  const { save, setSettings, setSettingsOpen, resetProgress } = useGame()
  const { settings } = save
  const [askReset, setAskReset] = useState(false)
  return (
    <Modal title="小设置" onClose={() => setSettingsOpen(false)}>
      <div className="space-y-4 text-lg">
        <Row label="音效">
          <Btn tone={settings.muted ? 'cream' : 'leaf'} testId="mute-toggle" onClick={() => setSettings({ muted: !settings.muted })}>
            {settings.muted ? '关' : '开'}
          </Btn>
        </Row>
        <Row label="自动朗读">
          <Btn tone={settings.tts ? 'leaf' : 'cream'} testId="tts-toggle" onClick={() => setSettings({ tts: !settings.tts })}>
            {settings.tts ? '开' : '关'}
          </Btn>
        </Row>
        <div>
          <p className="mb-2 font-bold">想一想时间</p>
          <p className="mb-2 text-base text-[#7a6154]">给小朋友慢慢说。时间到了会轻轻提醒，点屏幕不算说对。</p>
          <div className="flex flex-wrap gap-2">
            {TIMERS.map((seconds) => (
              <Btn
                key={seconds}
                tone={settings.timerSec === seconds ? 'sun' : 'cream'}
                className="!min-h-12 !px-4"
                testId={`timer-${seconds}`}
                onClick={() => setSettings({ timerSec: seconds })}
              >
                {seconds === 0 ? '不限时' : `${seconds}秒`}
              </Btn>
            ))}
          </div>
        </div>
        {askReset ? (
          <div className="space-y-2">
            <p className="font-bold">确定要清空星星、词典和小宠物吗？</p>
            <div className="flex gap-2">
              <Btn
                tone="berry"
                onClick={() => {
                  resetProgress()
                  setAskReset(false)
                }}
              >
                清空
              </Btn>
              <Btn tone="cream" onClick={() => setAskReset(false)}>
                留下
              </Btn>
            </div>
          </div>
        ) : (
          <Btn tone="cream" onClick={() => setAskReset(true)}>
            清空进度
          </Btn>
        )}
        <Btn tone="sun" onClick={() => setSettingsOpen(false)}>
          好啦
        </Btn>
      </div>
    </Modal>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-bold">{label}</span>
      {children}
    </div>
  )
}

export function HelpModal() {
  const { setHelpOpen } = useGame()
  const steps = [
    ['1', '听一听', '每个词先读一遍，马上轮到你说。也可以点「慢速跟读」。'],
    ['2', '两个词加短句', '先说对两个单词，再说一句短句。三颗珠齐了，羽扇就挥出去。'],
    ['3', '再来一次', '小对手会轻轻回一下。爱心用完了，就失败了，再来一次！'],
    ['4', '宠物乐园', '首页可以养小鹤。只能把气泡上的英语说出来，才会喂食、换衣服。说多少个都可以，点一下不算。'],
  ]
  return (
    <Modal title="怎么玩" onClose={() => setHelpOpen(false)}>
      <ol className="space-y-3">
        {steps.map(([n, title, body]) => (
          <li key={n} className="flex gap-3 rounded-3xl bg-[#fff8ea] p-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffd447] font-display text-2xl">{n}</span>
            <span>
              <span className="block font-display text-2xl">{title}</span>
              <span className="text-base text-[#5c4638]">{body}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="my-3 text-base text-[#5c4638]">只能说英语单词才会往下走。Chrome 在国内如果出现 network，可以换 Edge。点屏幕不算说对。</p>
      <Btn tone="sun" onClick={() => setHelpOpen(false)}>
        我知道啦
      </Btn>
    </Modal>
  )
}
