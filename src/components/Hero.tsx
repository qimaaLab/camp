import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Images, Pause, Play } from 'lucide-react'
import { heroSlides } from '../content/media'
import { site } from '../content/site'
import { asset, useI18n } from '../lib/i18n'
import { Icon, Img } from './ui'

export function Hero() {
  const { t, to } = useI18n()
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [loaded, setLoaded] = useState(false) // later slides wait for the first photo
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
    const id = setTimeout(() => setLoaded(true), 2500)
    return () => clearTimeout(id)
  }, [])
  useEffect(() => {
    if (!playing || site.video.hero) return
    const id = setTimeout(() => setI((n) => (n + 1) % heroSlides.length), 7000)
    return () => clearTimeout(id)
  }, [i, playing])
  useEffect(() => { playing ? video.current?.play().catch(() => {}) : video.current?.pause() }, [playing])

  return (
    <section className={`on-dark relative flex h-[88svh] max-h-[900px] min-h-[640px] items-center max-md:mt-14 max-md:h-auto max-md:min-h-0 overflow-hidden bg-ocean text-white xl:min-h-[680px] ${playing ? '' : 'paused'}`}>
      {site.video.hero
        ? <video ref={video} className="absolute inset-0 size-full object-cover" src={asset(site.video.hero)} poster={asset('assets/hero/hero-poster.webp')} autoPlay muted loop playsInline preload="metadata" />
        : heroSlides.map((s, n) => (n === 0 || loaded) && (
          <div key={s.image} className={`absolute inset-0 transition-opacity duration-[1600ms] ${n === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={n !== i}>
            <Img k={s.image} mobile={s.mobile} eager={n === 0} sizes="(max-width: 767px) 100vw, 110vw" className={`kenburns size-full object-cover ${s.focus}`} />
          </div>))}
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-[#140c07]/70 via-[#140c07]/50 via-40% to-transparent to-80% rtl:bg-linear-to-l max-md:bg-linear-to-b max-md:from-[#140c07]/55 max-md:via-[#140c07]/60 max-md:to-[#140c07]/20" />
      <div className="wrap relative pt-[92px] pb-[150px] max-md:pt-8 max-md:pb-[132px] md:pb-[120px] xl:pt-[110px]">
        <div className="rise [text-shadow:0_1px_14px_rgb(20_12_7/.55)] xl:ps-14 [&_a]:[text-shadow:none]">
          <p className="text-[12px] font-bold uppercase tracking-[0.24em] md:text-[14px]">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-[19ch] text-[clamp(32px,9.4vw,40px)] leading-[0.98] max-md:leading-none rtl:max-md:text-[clamp(27px,8vw,33px)] md:text-[70px] xl:text-[88px]">{t.heroTitle}</h1>
          <p className="mt-4 max-w-[34ch] text-[16px] leading-relaxed max-md:mt-3 max-md:text-[15px] md:max-w-[46ch] md:text-[18px]">{t.heroText}</p>
          <div className="mt-7 max-md:mt-5 flex flex-wrap gap-3 max-md:gap-2.5 max-[359px]:!gap-1.5 md:gap-5">
            <Link to={to('/stay')} className="btn-sun max-md:!min-h-11 max-md:px-4 max-md:text-[14px] max-[359px]:gap-1.5 max-[359px]:px-3 max-[359px]:text-[13px] md:min-h-14 md:px-8"><Icon name="booking" className="size-5" />{t.bookStay}</Link>
            {site.video.hero
              ? <a href={asset(site.video.hero)} className="btn-line md:min-h-14 md:px-8"><Play size={18} fill="currentColor" aria-hidden />{t.watch}</a>
              : <Link to={to('/gallery')} className="btn-line max-md:!min-h-11 max-md:px-4 max-md:text-[14px] max-[359px]:gap-1.5 max-[359px]:px-3 max-[359px]:text-[13px] md:min-h-14 md:px-8"><Images size={19} aria-hidden />{t.explore}</Link>}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[54px] md:bottom-[84px]">
        <div className="wrap relative flex items-center justify-center">
          {!site.video.hero && heroSlides.map((s, n) => (
            <button key={s.image} type="button" onClick={() => { setLoaded(true); setI(n) }} aria-label={`${t.slide} ${n + 1}`} aria-current={n === i} className="group grid h-8 place-items-center px-1 max-xl:h-11 max-xl:min-w-11">
              <span className={`h-1 rounded-full transition-all ${n === i ? 'w-9 max-md:w-7 bg-white' : 'w-6 max-md:w-5 bg-white/50 group-hover:bg-white/80'}`} />
            </button>))}
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t.pause : t.play} className="absolute end-5 grid size-11 place-items-center rounded-full border-[1.5px] border-white bg-ocean/40 hover:bg-ocean/70 max-md:end-4 max-md:border-0 max-md:bg-transparent max-md:[&>svg]:size-[34px] max-md:[&>svg]:rounded-full max-md:[&>svg]:border-[1.5px] max-md:[&>svg]:border-white max-md:[&>svg]:bg-ocean/45 max-md:[&>svg]:p-[9px] md:end-10">
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
        </div>
      </div>
    </section>
  )
}
