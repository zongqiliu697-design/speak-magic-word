import type { SpeechFault } from '../hooks/useRecognizer'

export function speechDiagnosis(fault: SpeechFault | null): { title: string; hint: string } | null {
  if (!fault) return null
  if (fault === 'network') {
    return {
      title: '浏览器连不上语音服务',
      hint: 'Windows 上的 Chrome 在国内经常报 network，所以听不见你说话。可以换 Edge 试试，或打开能访问 Google 的网络。说对单词才会喂小宠，点屏幕不算。',
    }
  }
  if (fault === 'not-allowed' || fault === 'service-not-allowed') {
    return {
      title: '麦克风还没有打开',
      hint: '请在地址栏允许麦克风。允许之后会自己开始听，不用再点开始。',
    }
  }
  if (fault === 'audio-capture') {
    return {
      title: '没有找到麦克风',
      hint: '请看看耳机有没有插好，或在系统里选一个录音设备。接好之后会自己开始听。',
    }
  }
  if (fault === 'unsupported') {
    return {
      title: '这个浏览器不会听英语',
      hint: '请换成 Chrome 或 Edge。只有说出来的英语单词才算数。',
    }
  }
  return {
    title: '刚才没听清',
    hint: '请再说一次气泡上的英语单词。点一下屏幕不会喂小宠。',
  }
}
