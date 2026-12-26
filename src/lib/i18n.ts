import { useLocation } from 'react-router-dom'
import { ui } from '../content/ui'
import type { Lang } from '../content/site'

export const langOf = (path: string): Lang => (/^\/ar(\/|$)/.test(path) ? 'ar' : 'en')
export const stripLang = (path: string) => path.replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '') || '/'
export const withLang = (path: string, lang: Lang) => (lang === 'ar' ? ('/ar' + path).replace(/\/$/, '') : path)
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export function useI18n() {
  const { pathname } = useLocation()
  const lang = langOf(pathname)
  return { lang, t: ui[lang], path: stripLang(pathname), to: (p: string) => { const [a, h] = p.split('#'); return { pathname: withLang(a || '/', lang), hash: h ? '#' + h : '' } } }
}
