import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { alt, tileFocus, type ImageKey } from '../content/media'
import { num } from '../lib/format'
import { useI18n } from '../lib/i18n'
import { Img } from './ui'

// Each pattern fills three rows of four columns exactly
const big = 'col-span-2 row-span-2', wide = 'md:col-span-2', lead = 'max-md:col-span-3 max-md:row-span-2 md:col-span-2 md:row-span-2', two = 'max-md:col-span-2'
const plain = ['']
// Phones use three columns: `two` and `lead` only change the phone layout
const seven = [big, '', '', two, '', wide, 'col-span-2']
const six = [big, '', '', wide, wide, wide]
const eight = [big, '', '', '', '', 'col-span-2', '', '']
const leadSeven = [lead, '', '', '', '', wide, wide]
const leadSix = [lead, '', '', wide, wide, 'col-span-2']
const leadEight = [lead, '', '', '', '', 'col-span-2', '', '']

export function Gallery({ images, priority, trip, room }: { images: ImageKey[]; priority?: boolean; /** Phones show the first photo full width and three under it. The third counts the rest. */ room?: boolean; /** One wide photo with thumbnails under it. */ trip?: boolean }) {
  const { t, lang } = useI18n()
  const [open, setOpen] = useState<number | null>(null)
  const dlg = useRef<HTMLDialogElement>(null)
  const spans = trip ? ['col-span-3 aspect-[16/10] md:aspect-[5/2]', ...images.slice(1).map(() => 'aspect-[4/3] md:aspect-[5/2]')] : images.length === 6 ? (room ? leadSix : six) : images.length === 8 ? (room ? leadEight : eight) : images.length === 7 ? (room ? leadSeven : seven) : plain
  const isOpen = open !== null
  useEffect(() => { if (isOpen) dlg.current?.showModal() }, [isOpen])
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length))
  const dir = lang === 'ar' ? -1 : 1
  const x0 = useRef(0)
  return (
    <>
      <ul className={trip ? 'grid grid-cols-3 gap-2.5' : `grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 max-md:auto-rows-[96px] max-md:grid-cols-3 max-md:gap-2 md:gap-4 md:auto-rows-[200px] md:grid-cols-4 xl:auto-rows-[230px]`}>
        {images.map((k, i) => (
          <li key={k} className={`${spans[i % spans.length]} ${room && i > 3 ? 'max-md:hidden' : ''}`}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`${t.openPhoto}: ${alt[k][lang]}`} className="group relative block size-full overflow-hidden rounded-[16px] max-md:rounded-[12px] bg-sand/40">
              <Img k={k} decorative eager={i === 0 && !!priority} sizes={trip ? (i ? '(max-width: 767px) 31vw, 280px' : '(max-width: 1023px) 92vw, 830px') : spans[i % spans.length] && spans[i % spans.length] !== two ? '(max-width: 767px) 92vw, 620px' : '(max-width: 767px) 46vw, 420px'} className={`size-full object-cover ${tileFocus[k] ?? ''} transition-transform duration-700 group-hover:scale-105`} />
              {room && i === 3 && images.length > 4 && <span dir="ltr" className="absolute inset-0 grid place-items-center bg-ocean/60 text-[26px] font-bold text-white md:hidden">+{num(images.length - 4, lang)}</span>}
            </button>
          </li>))}
      </ul>
      <dialog ref={dlg} aria-label={t.gallery} onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(dir); if (e.key === 'ArrowLeft') step(-dir) }}
        onTouchStart={(e) => { x0.current = e.touches[0].clientX }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) step(d < 0 ? dir : -dir) }}
        className="on-dark h-dvh w-screen bg-ocean/95 text-white">
        {open !== null && (
          <figure className="pointer-events-none flex size-full flex-col items-center justify-center gap-4 p-4 md:px-24 md:py-10">
            <Img key={images[open]} k={images[open]} eager sizes="90vw" className="pointer-events-auto max-h-[78dvh] w-auto max-w-full rounded-xl object-contain" />
            <figcaption aria-live="polite" className="max-w-[60ch] text-center text-[15px]">{alt[images[open]][lang]}<span className="mt-1 block text-[13px] text-white/75">{open + 1} {t.of} {images.length}</span></figcaption>
          </figure>)}
        <button type="button" onClick={() => dlg.current?.close()} aria-label={t.close} className="absolute end-4 top-4 grid size-12 place-items-center rounded-full bg-ocean/70 hover:bg-sea"><X /></button>
        <button type="button" onClick={() => step(-1)} aria-label={t.prev} className="absolute start-3 bottom-4 grid size-12 place-items-center rounded-full border border-white/70 bg-ocean/70 hover:bg-sea md:top-1/2 md:bottom-auto"><ChevronLeft className="flip" /></button>
        <button type="button" onClick={() => step(1)} aria-label={t.next} className="absolute end-3 bottom-4 grid size-12 place-items-center rounded-full border border-white/70 bg-ocean/70 hover:bg-sea md:top-1/2 md:bottom-auto"><ChevronRight className="flip" /></button>
      </dialog>
    </>
  )
}
