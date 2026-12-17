import '@fontsource/fredoka/latin-500.css'
import '@fontsource/fredoka/latin-700.css'
import '@fontsource/zcool-kuaile/chinese-simplified-400.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { warmVoices } from './lib/speech'

warmVoices()

const root = document.getElementById('root')
if (!root) throw new Error('root missing')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
