import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Unable to initialize the application: #root is missing.')
}

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

const prerenderPath = root.dataset.prerenderPath
const hasPrerenderedMarkup = root.childNodes.length > 0
const shouldHydrate =
  hasPrerenderedMarkup &&
  Boolean(prerenderPath) &&
  window.location.pathname === prerenderPath

if (shouldHydrate) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}

// Load webfont stylesheet on desktop after initial page load so mobile stays on
// native Korean system fonts (saving ~310 KB and 19 requests) and LCP is never delayed.
const shouldLoadWebfont = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return false
  return window.matchMedia('(min-width: 768px)').matches
}

const loadFonts = () => {
  if (shouldLoadWebfont()) {
    void import('./fonts')
  }
}

if (document.readyState === 'complete') {
  loadFonts()
} else {
  window.addEventListener('load', loadFonts, { once: true })
}
