import type { RecStatus, SpeechFault } from '../hooks/useRecognizer'
import { speechDiagnosis } from '../lib/speechGuide'

export function SpeechStatus({ status, fault, heard }: { status: RecStatus; fault: SpeechFault | null; heard: string }) {
  const diagnosis = speechDiagnosis(fault)
  const listening = status === 'listening'
  const text = heard.trim()
  return (
    <div className="w-full space-y-2">
      <p
        className={`rounded-full border-[3px] border-[#4a3428] px-4 py-2 text-center text-base font-bold ${listening ? 'mic-live bg-[#fff4c8]' : 'bg-white'}`}
        data-testid="heard-pill"
        data-listening={listening ? 'yes' : 'no'}
      >
        {listening ? '正在听… ' : '麦克风 '}
        {text ? `听到了：${text}` : listening ? '说出气泡上的单词' : '正在准备听你说'}
      </p>
      {diagnosis ? (
        <div className="rounded-3xl bg-[#fff1c9] p-3 text-center" data-testid="speech-fault" data-fault={fault ?? ''}>
          <p className="font-display text-2xl">{diagnosis.title}</p>
          <p className="mt-1 text-base">{diagnosis.hint}</p>
        </div>
      ) : null}
    </div>
  )
}
