import { Link } from 'react-router-dom'
import { BedDouble, Compass, House, Mail } from 'lucide-react'
import { useI18n } from '../lib/i18n'

const items = [['home', '/', House], ['stay', '/stay', BedDouble], ['experiences', '/experiences', Compass], ['contact', '/contact', Mail]] as const

/** Phones only. Booking bars sit directly above it, and sheets and menus open over it. */
export function BottomNav() {
  const { t, to, path } = useI18n()
  return (
    <nav aria-label={t.quick} className="bottom-nav on-dark fixed inset-x-0 bottom-0 z-30 border-t border-white/12 bg-sea text-white md:hidden">
      <ul className="grid h-[58px] grid-cols-4">{items.map(([k, href, I]) => (
        <li key={k}><Link to={to(href)} aria-current={path === href ? 'page' : href !== '/' && path.startsWith(href + '/') ? 'true' : undefined}
          className="relative flex h-full flex-col items-center justify-center gap-1 text-[12px] font-semibold before:absolute before:top-0 before:h-[3px] before:w-9 before:origin-center before:scale-x-0 before:rounded-b before:bg-sun before:transition-transform aria-[current]:text-sun aria-[current]:before:scale-x-100"><I size={22} strokeWidth={1.7} aria-hidden /><span className="max-w-full truncate px-1 leading-none rtl:leading-tight">{t[k]}</span></Link></li>))}</ul>
    </nav>
  )
}
