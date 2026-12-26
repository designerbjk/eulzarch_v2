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

void import('./fonts')
