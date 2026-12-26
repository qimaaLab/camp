import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>
// Hydrate only the page that was prerendered. A host's fallback file for another URL is rendered fresh.
if (root.dataset.path === location.pathname.replace(/(.)\/$/, '$1')) hydrateRoot(root, app)
else { root.replaceChildren(); createRoot(root).render(app) }
