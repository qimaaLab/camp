import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import manifest from '../content/images.json'
import { alt as alts, type ImageKey } from '../content/media'
import { asset, useI18n } from '../lib/i18n'

export function Icon({ name, className = 'size-6' }: { name: string; className?: string }) {
  return <span aria-hidden className={`icon ${className}`} style={{ '--i': `url("${asset(`assets/icons/${name}.svg`)}")` } as CSSProperties} />
}

const srcset = (k: ImageKey, ext: string) => manifest[k].widths.map((w) => `${asset(`assets/${k}-${w}.${ext}`)} ${w}w`).join(', ')

/** Responsive AVIF/WebP image with intrinsic size. `mobile` swaps the art direction below 768px. */
export function Img({ k, sizes, className = '', eager, mobile, decorative, onReady }: {
  k: ImageKey; sizes: string; className?: string; eager?: boolean; mobile?: ImageKey; decorative?: boolean; onReady?: () => void
}) {
  const { lang } = useI18n()
  const m = manifest[k]
  return (
    <picture className="contents">
      {mobile && <><source media="(max-width: 767px)" type="image/avif" srcSet={srcset(mobile, 'avif')} sizes="100vw" /><source media="(max-width: 767px)" type="image/webp" srcSet={srcset(mobile, 'webp')} sizes="100vw" /></>}
      <source type="image/avif" srcSet={srcset(k, 'avif')} sizes={sizes} />
      <img src={asset(`assets/${k}-${m.widths[Math.min(1, m.widths.length - 1)]}.webp`)} srcSet={srcset(k, 'webp')} sizes={sizes} width={m.w} height={m.h}
        alt={decorative ? '' : alts[k][lang]} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" onLoad={onReady} className={className} />
    </picture>
  )
}

/** Content is visible without JavaScript; it only animates when it starts below the fold. */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (el.getBoundingClientRect().top < innerHeight) return
    el.classList.add('off')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove('off'); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

export function Heading({ eye, title, id, dark, line, top }: { eye: string; title: string; id?: string; dark?: boolean; line?: boolean; top?: boolean }) {
  const H = top ? 'h1' : 'h2'
  return (
    <div className="grow">
      <p className={`eyebrow flex items-center gap-4 ${dark ? '!text-sun' : ''}`}><span className="shrink-0">{eye}</span>{line && <span aria-hidden className="h-px grow bg-amber/35" />}</p>
      <H id={id} className="h2 mt-2">{title}</H>
    </div>
  )
}
