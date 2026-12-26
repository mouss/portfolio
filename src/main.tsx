import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { isEn } from './i18n'

if (isEn) {
  document.documentElement.lang = 'en'
  document.title = 'Moussa Diallo -- AI Product Builder'
  document.querySelector('meta[name="description"]')?.setAttribute('content', 'Moussa Diallo, AI Product Builder. 10+ years of UX/UI design for business applications; today I design and ship AI agents, automations and MVPs.')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
