import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Globe, Menu, Phone, X } from 'lucide-react'
import { site } from '../content/site'
import { asset, useI18n, withLang } from '../lib/i18n'
import { Icon } from './ui'

const items = [['home', '/'], ['stay', '/stay'], ['experiences', '/experiences'], ['gallery', '/gallery'], ['about', '/about'], ['contact', '/contact']] as const

const activeItem = (path: string) => (path === '/' ? 'home' : path.split('/')[1])

function LangLink({ className }: { className: string }) {
  const { lang, t, path } = useI18n()
  const other = lang === 'en' ? 'ar' : 'en'
  return <Link to={withLang(path, other)} lang={other} hrefLang={other} className={className}><Globe size={18} aria-hidden /><span className="xl:hidden" aria-hidden>{other === 'ar' ? 'ع' : 'EN'}</span><span className="sr-only xl:not-sr-only">{t.otherLang}</span></Link>
}

export function Logo({ className }: { className: string }) {
  return <img src={asset('assets/brand/sea-view-logo-light.svg')} width={2005} height={567} alt="Sea View Camp Nuweiba" className={className} />
}

export function Header() {
  const { t, to, path, lang } = useI18n()
  const { pathname, hash } = useLocation()
  const [solid, setSolid] = useState(false)
  const active = activeItem(path)
  const menu = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const f = () => setSolid(scrollY > 40)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => menu.current?.close(), [pathname, hash])
  const bg = solid || path !== '/'
  return (
    <header className={`on-dark fixed inset-x-0 top-0 z-40 text-white transition-colors duration-300 ${bg ? 'bg-sea shadow-[0_1px_0_rgb(255_255_255/.08)]' : 'max-md:bg-sea md:bg-linear-to-b md:from-[#140c07]/60 md:to-transparent'}`}>
      <div className={`wrap flex items-center gap-4 max-md:gap-1.5 max-md:pe-2.5 transition-[height] duration-300 ${bg ? 'h-14 md:h-[76px]' : 'h-14 md:h-[92px] xl:h-[112px]'}`}>
        <Link to={to('/')} aria-label="Sea View Camp" className="flex min-h-11 shrink-0 items-center"><Logo className={`w-auto transition-[height] duration-300 ${bg ? 'h-[37px] md:h-[46px] xl:h-[54px]' : 'h-[37px] md:h-[60px] xl:h-[76px]'}`} /></Link>
        <nav aria-label={t.menu} className="mx-auto hidden gap-8 xl:flex">
          {items.map(([k, href]) => (
            <Link key={k} to={to(href)} aria-current={active === k ? 'page' : undefined}
              className="relative py-2 text-[15px] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded after:bg-sun after:transition-transform hover:after:scale-x-100 aria-[current]:after:scale-x-100">{t[k]}</Link>
          ))}
        </nav>
        <LangLink className="ms-auto flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-ocean/40 px-4 max-md:bg-transparent max-md:px-3 text-[15px] font-semibold hover:bg-ocean/70 xl:ms-0" />
        <Link to={to('/stay')} className="btn-sun !hidden md:!inline-flex"><Icon name="booking" className="size-5" />{t.bookNow}</Link>
        <button type="button" onClick={() => menu.current?.showModal()} aria-label={t.menu} aria-haspopup="dialog" className="grid size-11 shrink-0 place-items-center xl:hidden"><Menu size={30} strokeWidth={1.75} /></button>
      </div>
      <dialog ref={menu} aria-label={t.menuLabel} onClick={(e) => { if (e.target === menu.current || (e.target as HTMLElement).closest('a')) menu.current?.close() }}
        className="drawer on-dark ms-auto h-dvh w-[min(88vw,380px)] overscroll-contain bg-sea text-white backdrop:bg-ocean/60 open:flex open:flex-col">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/12 ps-6 pe-3 md:h-[76px]"><Logo className="h-[36px] w-auto md:h-[40px]" />
          <button type="button" onClick={() => menu.current?.close()} aria-label={t.close} className="grid size-12 place-items-center rounded-full hover:bg-white/10"><X size={26} strokeWidth={1.75} /></button></div>
        <nav aria-label={t.menuLabel} className="grow overflow-y-auto px-3 py-3">
          {items.map(([k, href]) => <Link key={k} to={to(href)} aria-current={active === k ? 'page' : undefined}
            className="flex min-h-[46px] items-center justify-between rounded-[12px] px-3.5 text-[16px] md:min-h-[52px] md:text-[18px] font-semibold hover:bg-white/8 aria-[current]:bg-white/10 aria-[current]:text-sun">{t[k]}<ChevronRight size={18} aria-hidden className="flip opacity-60" /></Link>)}
        </nav>
        <div className="grid shrink-0 gap-3 border-t border-white/12 px-5 pt-4 pb-[calc(20px+env(safe-area-inset-bottom))]">
          <div role="group" aria-label={t.language} className="grid grid-cols-2 rounded-full bg-ocean/60 p-1">{(['en', 'ar'] as const).map((l) => <Link key={l} to={withLang(path, l)} lang={l} hrefLang={l} aria-current={lang === l ? 'true' : undefined} className="flex min-h-11 items-center justify-center rounded-full text-[15px] font-semibold aria-[current]:bg-white/16">{l === 'en' ? 'English' : 'العربية'}</Link>)}</div>
          <Link to={to('/stay')} className="btn-sun"><Icon name="booking" className="size-5" />{t.bookNow}</Link>
          <a href={`tel:${site.phone.tel}`} className="btn border border-white/40"><Phone size={18} aria-hidden /><span dir="ltr">{site.phone.display}</span></a>
        </div>
      </dialog>
    </header>
  )
}
