import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initAnalytics } from './lib/analytics'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 2000))
window.addEventListener('load', () => idle(initAnalytics), { once: true })
