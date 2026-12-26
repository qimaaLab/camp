import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { Admin } from './App'
import { supabaseApi } from './supabase'
import '../index.css'

const demo = import.meta.env.VITE_ADMIN_DEMO === '1'
let lang = '/'
try { if (localStorage.getItem('svc-admin-lang') === 'ar') lang = '/ar' } catch { /* storage unavailable */ }
// The shared components read the language from the route, so the panel keeps a small route of its own.
const start = async () => createRoot(document.getElementById('root')!).render(
  <StrictMode><MemoryRouter initialEntries={[lang]}><Admin api={demo ? (await import('./demo')).demoApi : supabaseApi} demo={demo} /></MemoryRouter></StrictMode>)
start()
