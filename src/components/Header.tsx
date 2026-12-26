import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Globe, Menu, X } from 'lucide-react'
import { asset, useI18n, withLang } from '../lib/i18n'
import { Icon } from './ui'

const items = [['home', '/'], ['stay', '/stay'], ['experiences', '/#experiences'], ['gallery', '/gallery'], ['about', '/#about'], ['contact', '/#contact']] as const

function useActive(path: string) {
  const [section, set] = useState('')
  useEffect(() => {
    if (path !== '/') return
    const f = () => set([...['about', 'stay', 'experiences', 'gallery', 'contact']].reverse().find((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4) ?? 'home')
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [path])
  return path === '/' ? section || 'home' : path.startsWith('/stay') ? 'stay' : path.slice(1)
}

function LangLink({ className }: { className: string }) {
  const { lang, t, path } = useI18n()
  const other = lang === 'en' ? 'ar' : 'en'
  return <Link to={withLang(path, other)} lang={other} hrefLang={other} className={className}><Globe size={18} aria-hidden /><span className="xl:hidden" aria-hidden>{other === 'ar' ? 'ع' : 'EN'}</span><span className="sr-only xl:not-sr-only">{t.otherLang}</span></Link>
}

export function Logo({ className }: { className: string }) {
  return <img src={asset('assets/brand/sea-view-logo-light.svg')} width={2005} height={567} alt="Sea View Camp Nuweiba" className={className} />
}

export function Header() {
  const { t, to, path } = useI18n()
  const { pathname, hash } = useLocation()
  const [solid, setSolid] = useState(false)
  const active = useActive(path)
  const menu = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const f = () => setSolid(scrollY > 40)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => menu.current?.close(), [pathname, hash])
  const bg = solid || path !== '/'
  return (
    <header className={`on-dark fixed inset-x-0 top-0 z-40 text-white transition-colors duration-300 ${bg ? 'bg-sea shadow-[0_1px_0_rgb(255_255_255/.08)]' : 'bg-linear-to-b from-[#140c07]/60 to-transparent'}`}>
      <div className={`wrap flex items-center gap-4 transition-[height] duration-300 ${bg ? 'h-[76px]' : 'h-[92px] xl:h-[112px]'}`}>
        <Link to={to('/')} aria-label="Sea View Camp" className="shrink-0"><Logo className={`w-auto transition-[height] duration-300 ${bg ? 'h-[46px] xl:h-[54px]' : 'h-[50px] md:h-[60px] xl:h-[76px]'}`} /></Link>
        <nav aria-label={t.menu} className="mx-auto hidden gap-8 xl:flex">
          {items.map(([k, href]) => (
            <Link key={k} to={to(href)} aria-current={active === k ? 'page' : undefined}
              className="relative py-2 text-[15px] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded after:bg-sun after:transition-transform hover:after:scale-x-100 aria-[current]:after:scale-x-100">{t[k]}</Link>
          ))}
        </nav>
        <LangLink className="ms-auto flex min-h-11 items-center gap-2 rounded-full bg-ocean/40 px-4 text-[15px] font-semibold hover:bg-ocean/70 xl:ms-0" />
        <Link to={to('/book')} className="btn-sun !hidden md:!inline-flex"><Icon name="booking" className="size-5" />{t.bookNow}</Link>
        <button type="button" onClick={() => menu.current?.showModal()} aria-label={t.menu} className="grid size-11 place-items-center xl:hidden"><Menu size={30} strokeWidth={1.75} /></button>
      </div>
      <dialog ref={menu} aria-label={t.menu} onClick={(e) => (e.target as HTMLElement).closest('a') && menu.current?.close()} className="on-dark h-dvh w-screen bg-sea text-white open:flex open:flex-col">
        <div className="wrap flex h-[92px] shrink-0 items-center justify-between"><Logo className="h-[50px] w-auto md:h-[60px]" />
          <button type="button" onClick={() => menu.current?.close()} aria-label={t.close} className="grid size-11 place-items-center"><X size={30} strokeWidth={1.75} /></button></div>
        <nav className="wrap rise flex grow flex-col justify-center gap-1 overflow-y-auto">
          {items.map(([k, href]) => <Link key={k} to={to(href)} className="border-b border-white/12 py-3 font-serif text-[34px] font-semibold">{t[k]}</Link>)}
        </nav>
        <div className="wrap flex gap-3 py-8"><Link to={to('/book')} className="btn-sun grow"><Icon name="booking" className="size-5" />{t.bookNow}</Link><LangLink className="btn border border-white/50" /></div>
      </dialog>
    </header>
  )
}
