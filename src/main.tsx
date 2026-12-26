import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const Router = import.meta.env.MODE === 'preview' ? HashRouter : BrowserRouter
const root = document.getElementById('root')!
const app = <StrictMode><Router><App /></Router></StrictMode>
// Hydrate only the page that was prerendered. A host's fallback file for another URL is rendered fresh.
if (root.dataset.path === location.pathname.replace(/(.)\/$/, '$1')) hydrateRoot(root, app)
else { root.replaceChildren(); createRoot(root).render(app) }
