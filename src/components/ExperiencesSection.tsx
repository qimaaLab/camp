import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { home } from '../content/home'
import { experiences, type Feature } from '../content/site'
import type { ImageKey } from '../content/media'
import type { Trip } from '../content/trips'
import { tripText } from '../content/tripText'
import { asset, useI18n } from '../lib/i18n'
import { SeeMore } from './sections'
import { Icon, Img } from './ui'
import './experiences.css'

/** Rendered 3D scene. The still shows first; the loop is fetched only near the viewport and plays only in view. */
function Scene({ name, near, play }: { name: string; near: boolean; play: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => { play ? ref.current?.play().catch(() => {}) : ref.current?.pause() }, [play, near])
  return (
    <div className="exp-art aspect-square md:aspect-[6/5] xl:aspect-square">
      <Img k={`experiences/3d/${name}` as ImageKey} sizes="(max-width: 767px) 46vw, (max-width: 1279px) 44vw, 290px" className="absolute inset-0 size-full object-cover" />
      {near && <video ref={ref} src={asset(`assets/experiences/3d/${name}.mp4`)} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} onPlaying={() => setReady(true)}
        className={`absolute inset-0 size-full object-cover ${ready ? 'opacity-100' : 'opacity-0'}`} />}
    </div>
  )
}

/** Glass frame that leans toward the mouse. */
function Tilt({ i, children }: { i: number; children: ReactNode }) {
  const card = useRef<HTMLDivElement>(null)
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const el = card.current!, r = el.parentElement!.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`); el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`)
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`)
  }
  const leave = () => ['--rx', '--ry'].forEach((p) => card.current?.style.removeProperty(p))
  return (
    <li className="exp-item" style={{ '--i': i } as CSSProperties} onPointerMove={move} onPointerLeave={leave}>
      <div ref={card} className="exp-card">{children}</div>
    </li>
  )
}

function TripTile({ trip, focus }: { trip: Trip; focus: string }) {
  const { lang, to } = useI18n()
  const x = tripText[lang]
  return (
    <Link to={to(`/experiences/${trip.slug}`)} className="flex h-full flex-col rounded-[16px]">
      <span className="exp-art block aspect-[4/3] md:aspect-[8/5] xl:aspect-square"><Img k={trip.photos[0] ?? trip.stock[0]} decorative sizes="(max-width: 767px) 80vw, (max-width: 1279px) 46vw, 480px" className={`absolute inset-0 size-full object-cover ${focus}`} /></span>
      <span className="flex grow flex-col px-1 pt-3 pb-1 md:px-2.5 md:pt-4 md:pb-2.5">
        <h3 className="text-[21px] leading-[1.05] md:text-[29px] rtl:text-[17px] md:rtl:text-[21px]">{trip.name[lang]}</h3>
        <span className="mt-2 hidden text-[14px] leading-relaxed text-white/90 md:block">{trip.summary[lang]}</span>
        <span className="mt-auto flex items-center gap-2 pt-2.5 text-[13px] font-bold text-sun md:pt-3.5 md:text-[14px]">{x.explore}<ArrowRight size={16} aria-hidden className="flip" /></span>
      </span>
    </Link>
  )
}

function Card({ item, i, near, play }: { item: Feature; i: number; near: boolean; play: boolean }) {
  const { lang } = useI18n()
  return (
    <Tilt i={i}>
        {item.scene ? <Scene name={item.scene} near={near} play={play} /> : <div className="grid aspect-square place-items-center md:aspect-[6/5] xl:aspect-square"><Icon name={item.icon} className="size-14 text-sun" /></div>}
        <h3 className="grid min-h-[64px] place-items-center px-1 pt-3 pb-1.5 text-center !font-sans text-[15px] leading-snug !font-bold !tracking-normal md:min-h-[70px] md:text-[18px]">{item.label[lang]}</h3>
    </Tilt>
  )
}

export function ExperiencesSection({ top }: { top?: boolean }) {
  const H = top ? 'h1' : 'h2'
  const { t, lang } = useI18n()
  const picks = top ? [] : home.trips
  const root = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)
  const [moving, setMoving] = useState(true)
  const live = inView && moving

  useEffect(() => {
    const el = root.current!
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm) setMoving(false)
    const cards = [...el.querySelectorAll('.exp-item')]
    if (!calm && el.getBoundingClientRect().top > innerHeight) cards.forEach((c) => c.classList.add('off'))
    const reveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { cards.forEach((c) => c.classList.remove('off')); reveal.disconnect() } }), { threshold: 0.1 })
    reveal.observe(el.querySelector('ul')!)
    const view = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 })
    view.observe(el)
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(!calm); load.disconnect() } }, { rootMargin: '500px 0px' })
    load.observe(el)
    return () => { reveal.disconnect(); view.disconnect(); load.disconnect() }
  }, [])

  // Parallax: runs only while the section is on screen
  useEffect(() => {
    if (!live) return
    const el = root.current!
    let id = 0
    const draw = () => { id = 0; const r = el.getBoundingClientRect(); el.style.setProperty('--p', String(Math.max(-1, Math.min(1, (innerHeight / 2 - r.top - r.height / 2) / ((innerHeight + r.height) / 2))).toFixed(4))) }
    const on = () => { id ||= requestAnimationFrame(draw) }
    on(); addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(id) }
  }, [live])

  return (
    <section ref={root} id="experiences" data-live={live} aria-labelledby="exp-h" className={`exp on-dark relative isolate overflow-hidden bg-ocean pb-9 text-white md:pb-24 ${top ? 'pt-[96px] md:pt-[150px]' : 'pt-9 md:pt-20'}`}>
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="exp-photo"><Img k="experiences/nuweiba-panorama" mobile="experiences/nuweiba-panorama-mobile" decorative sizes="(max-width: 1279px) 170vw, 120vw" className="size-full object-cover object-[50%_35%]" /></div>
        <div className="exp-clouds" dir="ltr">
          {[1, 2].map((n) => <span key={n} style={{ backgroundImage: near || inView ? `url("${asset(`assets/experiences/cloud-${n}.webp`)}")` : undefined }} />)}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_620px_230px_at_50%_130px,rgb(16_30_44/.66),transparent),linear-gradient(rgb(16_30_44/.34),rgb(16_30_44/.10)_34%,rgb(11_41_46/.5)_76%,rgb(11_41_46/.88))]" />
      </div>
      <div className="wrap">
        <div className="text-center max-md:flex max-md:items-end max-md:justify-between max-md:gap-3 max-md:text-start [text-shadow:0_1px_18px_rgb(6_26_30/.65)]">
          <div><p className="eyebrow !text-sun">{t.expEye}</p>
          <H id="exp-h" className="h2 mt-2 xl:!text-[60px]">{t.expTitle}</H></div>{!top && <span className="contents md:hidden"><SeeMore to="/experiences" about={t.expTitle} light /></span>}
        </div>
        <ul className="swipe mt-9 grid grid-cols-2 gap-3.5 max-md:mt-4 max-md:[--card:clamp(128px,38vw,172px)] md:mt-16 md:gap-6 xl:mt-20 xl:grid-cols-4 xl:gap-7">
          {picks.length ? picks.map((p, i) => <Tilt key={p.trip.slug} i={i}><TripTile {...p} /></Tilt>) : (top ? experiences : home.experiences).filter((e) => e.confirmed).map((e, i) => <Card key={e.label.en} item={e} i={i} near={near} play={live} />)}
        </ul>
        {!top && <div className="mt-9 text-center max-md:mt-3"><SeeMore to="/experiences" about={t.expTitle} dark className="max-md:hidden" />{picks.some((p) => !p.trip.photos.length) && <p className="mt-4 text-[13px] text-white/85 max-md:mt-0">{tripText[lang].stockList}</p>}</div>}
        <button type="button" onClick={() => { setNear(true); setMoving(!moving) }} aria-label={moving ? t.motionOff : t.motionOn} className={`absolute end-5 grid size-11 place-items-center rounded-full border border-white/60 bg-ocean/45 hover:bg-ocean/75 max-md:end-3.5 max-md:border-0 max-md:bg-transparent max-md:[&>svg]:size-7 max-md:[&>svg]:rounded-full max-md:[&>svg]:border max-md:[&>svg]:border-white/70 max-md:[&>svg]:bg-ocean/45 max-md:[&>svg]:p-[7px] md:end-10 ${top ? 'top-[60px] md:top-[108px]' : 'top-1 md:top-8'}`}>
          {moving ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </button>
      </div>
    </section>
  )
}
