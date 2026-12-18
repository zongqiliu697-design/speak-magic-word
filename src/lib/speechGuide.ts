import type { SpeechFault } from '../hooks/useRecognizer'

export function speechDiagnosis(fault: SpeechFault | null): { title: string; hint: string } | null {
  if (!fault) return null
  if (fault === 'network') {
    return {
      title: '浏览器连不上语音服务',
      hint: 'Windows 上的 Chrome 在国内经常报 network，所以听不见你说话。可以换 Edge 试试，或打开能访问 Google 的网络。也可以先打开家长辅助，点食物就算说对。',
    }
  }
  if (fault === 'not-allowed' || fault === 'service-not-allowed') {
    return {
      title: '麦克风还没有打开',
      hint: '请在地址栏允许麦克风，或直接打开家长辅助。点一下食物，小宠也会吃下去。',
    }
  }
  if (fault === 'audio-capture') {
    return {
      title: '没有找到麦克风',
      hint: '请看看耳机有没有插好，或在系统里选一个录音设备。也可以打开家长辅助继续玩。',
    }
  }
  if (fault === 'unsupported') {
    return {
      title: '这个浏览器不会听英语',
      hint: '请换成 Chrome 或 Edge。家长辅助打开后，点单词就能喂小宠。',
    }
  }
  return {
    title: '刚才没听清',
    hint: '再点一次麦克风。如果还是不行，打开家长辅助，点一下就算说对。',
  }
}
