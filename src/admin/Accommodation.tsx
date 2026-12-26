import { useState } from 'react'
import { ArrowLeft, Check, Pencil, Plus, Trash2 } from 'lucide-react'
import { Icon, Img } from '../components/ui'
import manifest from '../content/images.json'
import type { ImageKey } from '../content/media'
import { mealNames, rates as builtInRates, type MealCode, type RoomRates } from '../content/pricing'
import { rooms as builtIn, type Room } from '../content/rooms'
import { today } from '../lib/dates'
import { egp, fmtDate, num } from '../lib/format'
import { nightlyRate } from '../lib/quote'
import { amenityList, applyEdit, applyRates, checkPeriods, toEdit, type RoomEdit } from '../lib/roomEdit'
import { photoExists } from '../lib/rooms'
import type { RoomType, Unit } from './data'
import { Btn, card, DateField, Field, H2, input, roomSlugs, Tabs, Title, Toggle, useNames, useStore, useT } from './ui'
import type { T } from './text'

const typeOf = (types: RoomType[], slug: string) => types.find((t) => t.slug === slug) ?? { slug, active: true, draft: null, published: null }

export function Accommodation() {
  const { data, nav, go } = useStore()
  const { x, lang } = useT()
  const names = useNames()
  if (nav.open && roomSlugs.includes(nav.open)) return <Editor slug={nav.open} start={nav.tab ?? 'details'} />
  return (
    <><Title sub={x.accSub}>{x.accommodation}</Title>
      <ul className="grid gap-4 md:grid-cols-2">{names.rooms.map((r) => { const t = typeOf(data.types, r.slug), n = data.units.filter((u) => u.room_slug === r.slug && u.active).length; return (
        <li key={r.slug} className={`${card} flex flex-col overflow-hidden`}><Img k={r.image as ImageKey} decorative sizes="(max-width: 767px) 92vw, 560px" className="aspect-[2/1] w-full object-cover" />
          <div className="flex grow flex-col gap-3 p-4"><div className="flex flex-wrap items-center gap-2"><H2>{r.name[lang]}</H2><span className={`rounded-full px-3 py-1 text-[13px] font-bold ${t.active ? 'bg-[#cfe6bd] text-[#1f4a16]' : 'bg-ocean/10'}`}>{t.active ? x.published : x.hidden}</span>{t.draft && <span className="rounded-full bg-[#f8dfab] px-3 py-1 text-[13px] font-bold">{x.draftTag}</span>}</div>
            <p className={`text-[15px] ${n ? '' : 'font-semibold text-[#b3261e]'}`}>{n ? `${num(n, lang)} ${x.units}` : x.noUnitsYet}</p>
            <div className="mt-auto flex flex-wrap gap-2"><Btn kind="main" onClick={() => go({ page: 'accommodation', open: r.slug })}><Pencil size={16} aria-hidden />{x.edit}</Btn><Btn onClick={() => go({ page: 'accommodation', open: r.slug, tab: 'units' })}>{x.tUnits}</Btn></div></div></li>) })}</ul></>)
}

export function Rates() {
  const { go } = useStore()
  const { x, lang } = useT()
  const names = useNames(), now = today()
  return (
    <><Title sub={x.ratesSub}>{x.rates}</Title>
      <ul className={`${card} divide-y divide-ocean/10`}>{names.rooms.map((r) => { const p = names.rates[r.slug], n = nightlyRate(p, now), last = [...(p.periods ?? [])].sort((a, b) => b.to.localeCompare(a.to))[0]?.to, meals = (Object.keys(mealNames) as MealCode[]).filter((m) => p.meals?.[m]); return (
        <li key={r.slug} className="grid items-center gap-x-5 gap-y-2 p-4 text-[15px] md:grid-cols-[1.2fr_1fr_1fr_1.2fr_auto]"><strong className="text-[17px]">{r.name[lang]}</strong><span>{x.tonight}: <strong>{n == null ? x.onRequest : egp(n, lang)}</strong></span><span>{p.base == null && last && <>{x.lastPriced} {fmtDate(last, lang)}</>}</span><span>{x.meals}: {meals.length ? meals.map((m) => mealNames[m].name[lang]).join(lang === 'ar' ? '، ' : ', ') : x.off}</span><Btn onClick={() => go({ page: 'accommodation', open: r.slug, tab: 'rates' })}>{x.editRates}</Btn></li>) })}</ul></>)
}

/** Money and counts are typed as text, so an empty box can mean "not set". */
const Num = ({ value, set, label }: { value: number | undefined; set: (n: number | undefined) => void; label?: string }) => <input inputMode="decimal" dir="ltr" aria-label={label} defaultValue={value ?? ''} onChange={(e) => { const v = e.target.value.trim(), n = Number(v); set(v === '' || !Number.isFinite(n) || n < 0 ? undefined : n) }} className={input} />

function Editor({ slug, start }: { slug: string; start: string }) {
  const { data, act, api, go } = useStore()
  const { x, lang } = useT()
  const base = builtIn.find((r) => r.slug === slug)!, t = typeOf(data.types, slug)
  const now = (e: RoomEdit | null) => toEdit(applyEdit(base, e, photoExists), applyRates(builtInRates[slug], e))
  const [e, set] = useState<RoomEdit>(() => now(t.draft ?? t.published))
  const [active, setActive] = useState(t.active)
  const [tab, setTab] = useState(start)
  const [err, setErr] = useState<keyof T | null>(null)
  const [busy, setBusy] = useState(false)
  const up = (p: Partial<RoomEdit>) => { setErr(null); set({ ...e, ...p }) }
  const rate = (p: Partial<RoomRates>) => up({ rates: { ...e.rates, ...p } })
  const periods = e.rates.periods ?? []
  async function save(publish: boolean) {
    const full = [e.name, e.intro, e.beds].every((l) => l.en.trim() && l.ar.trim()), pe = checkPeriods(periods)
    const bad: [keyof T, string] | null = !full ? ['errFields', 'details'] : !e.photos.length ? ['errPhoto', 'photos'] : pe ? [pe, 'rates'] : null
    if (bad) { setErr(bad[0]); setTab(bad[1]); return }
    // A typed key with no value would hide the built-in one, so unset prices are dropped.
    const clean: RoomEdit = { ...e, rates: JSON.parse(JSON.stringify(e.rates)) }
    setBusy(true); await act(() => api.saveType(slug, publish ? { published: clean, draft: null, active } : { draft: clean }), publish ? 'publishedOk' : 'done'); setBusy(false)
  }
  const shown: Room = applyEdit(base, e, photoExists)
  const pair = (k: 'name' | 'intro' | 'beds', en: string, ar: string, long?: number) => (['en', 'ar'] as const).map((l) => { const p = { dir: l === 'ar' ? 'rtl' : 'ltr', lang: l, value: e[k][l], maxLength: long ?? 80, 'aria-invalid': !!err && !e[k][l].trim(), onChange: (v: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => up({ [k]: { ...e[k], [l]: v.target.value } }) }; return <Field key={l} label={l === 'en' ? en : ar} hint={long ? `${num(e[k][l].length, lang)} / ${num(long, lang)}` : undefined}>{long ? <textarea rows={4} {...p} className={`${input} py-2.5 leading-relaxed`} /> : <input {...p} className={input} />}</Field> })
  const mealMode = (m: MealCode) => { const o = e.rates.meals?.[m]; return !o ? 'off' : o.included || m === 'RO' ? 'inc' : 'paid' }
  const setMeal = (m: MealCode, v: { included?: boolean; adult?: number } | null) => { const n = { ...e.rates.meals }; if (v) n[m] = v; else delete n[m]; rate({ meals: n }) }
  const more = Object.keys(manifest).filter((k) => k.startsWith(`accommodation/${slug}/`) && !k.endsWith('-card') && !e.photos.includes(k))
  const thumb = (k: string, tools: React.ReactNode, cover?: boolean) => <li key={k} className="relative overflow-hidden rounded-[12px] border border-ocean/12 bg-paper"><Img k={k as ImageKey} sizes="240px" className="aspect-[4/3] w-full object-cover" />{cover && <span className="absolute start-2 top-2 rounded-full bg-sun px-3 py-1 text-[13px] font-bold">{x.cover}</span>}<div className="flex flex-wrap gap-1 p-1.5">{tools}</div></li>
  const small = 'min-h-11 grow rounded-[8px] px-2 text-[13px] font-bold hover:bg-ivory'
  return (
    <>
      <button type="button" onClick={() => go({ page: 'accommodation' })} className="mb-2 flex min-h-11 items-center gap-2 text-[15px] font-bold hover:text-rust"><ArrowLeft size={18} aria-hidden className="flip" />{x.accommodation}</button>
      <Title sub={shown.name[lang]}>{x.editAcc}</Title>
      <Tabs value={tab} set={setTab} items={[['details', x.tDetails], ['photos', x.tPhotos], ['amenities', x.tAmenities], ['rates', x.tRates], ['units', x.tUnits]]} />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className={`${card} grid min-w-0 gap-5 p-4 md:p-6`}>
          {tab === 'details' && <><H2>{x.basic}</H2><div className="grid gap-4 md:grid-cols-2">{pair('name', x.nameEn, x.nameAr)}{pair('intro', x.descEn, x.descAr, 300)}{pair('beds', x.bedsEn, x.bedsAr)}
            <Field label={x.maxGuests}><select value={e.capacity} onChange={(v) => up({ capacity: +v.target.value })} className={input}>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{num(n, lang)}</option>)}</select></Field></div>
            <div className="border-t border-ocean/12 pt-5"><H2>{x.visibility}</H2><div className="mt-2"><Toggle on={active} set={setActive} label={x.visible} /></div></div></>}
          {tab === 'photos' && <><div><H2>{x.tPhotos}</H2><p className="mt-1 text-[15px]">{x.photosHint}</p></div><ul className="grid grid-cols-2 gap-3 md:grid-cols-3">{e.photos.map((k, i) => thumb(k, <>{i > 0 && <button type="button" className={small} onClick={() => up({ photos: [k, ...e.photos.filter((p) => p !== k)] })}>{x.makeCover}</button>}<button type="button" className={small} onClick={() => up({ photos: e.photos.filter((p) => p !== k) })}>{x.remove}</button></>, i === 0))}</ul>
            {more.length > 0 && <><H2>{x.moreHere}</H2><ul className="grid grid-cols-2 gap-3 md:grid-cols-3">{more.map((k) => thumb(k, <button type="button" className={small} onClick={() => up({ photos: [...e.photos, k] })}>{x.add}</button>))}</ul></>}</>}
          {tab === 'amenities' && <><div><H2>{x.tAmenities}</H2><p className="mt-1 text-[15px]">{x.amenHint}</p></div><div className="grid gap-x-6 gap-y-1 md:grid-cols-2">{amenityList.map((a) => <Toggle key={a.key} label={a.text[lang]} on={e.amenities.includes(a.key)} set={(v) => up({ amenities: v ? [...e.amenities, a.key] : e.amenities.filter((k) => k !== a.key) })} />)}</div></>}
          {tab === 'rates' && <>
            <div className="grid gap-4 md:grid-cols-3"><Field label={x.baseRate} hint={x.baseHint}><Num value={e.rates.base} set={(base) => rate({ base })} /></Field><Field label={x.included}><select value={e.rates.includedAdults ?? 0} onChange={(v) => rate({ includedAdults: +v.target.value || undefined })} className={input}><option value={0}>{x.all}</option>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{num(n, lang)}</option>)}</select></Field><Field label={x.extra}><Num value={e.rates.extraAdult} set={(extraAdult) => rate({ extraAdult })} /></Field></div>
            <div className="grid gap-3 border-t border-ocean/12 pt-5"><H2>{x.seasons}</H2>{periods.map((p, i) => { const s = (v: Partial<typeof p>) => rate({ periods: periods.map((o, k) => (k === i ? { ...o, ...v } : o)) }); return (
              <div key={i} className="grid items-end gap-3 rounded-[12px] bg-ivory p-3 md:grid-cols-[1fr_1fr_1fr_44px]"><DateField label={x.from} value={p.from} set={(from) => s({ from })} /><DateField label={x.to} value={p.to} set={(to) => s({ to })} /><Field label={x.nightly}><Num key={periods.length} value={p.nightly || undefined} set={(n) => s({ nightly: n ?? 0 })} /></Field><button type="button" aria-label={`${x.remove}: ${x.seasons} ${num(i + 1, lang)}`} onClick={() => rate({ periods: periods.filter((_, k) => k !== i) })} className="grid size-11 place-items-center rounded-[10px] text-[#b3261e] hover:bg-white"><Trash2 size={18} /></button></div>) })}
              <Btn className="w-fit" onClick={() => rate({ periods: [...periods, { from: '', to: '', nightly: 0 }] })}><Plus size={17} aria-hidden />{x.addSeason}</Btn></div>
            <div className="grid gap-3 border-t border-ocean/12 pt-5"><div><H2>{x.meals}</H2><p className="mt-1 text-[15px]">{x.mealsHint}</p></div>{(Object.keys(mealNames) as MealCode[]).map((m) => <div key={m} className="grid items-center gap-3 md:grid-cols-3"><span><strong className="text-[15px]">{mealNames[m].name[lang]}</strong><span className="block text-[13px]">{mealNames[m].includes[lang]}</span></span>
              <select aria-label={mealNames[m].name[lang]} value={mealMode(m)} onChange={(v) => setMeal(m, v.target.value === 'off' ? null : v.target.value === 'inc' ? { included: true } : {})} className={input}><option value="off">{x.off}</option><option value="inc">{x.inc}</option>{m !== 'RO' && <option value="paid">{x.paid}</option>}</select>
              {mealMode(m) === 'paid' && <Field label={x.perAdult}><Num value={e.rates.meals?.[m]?.adult} set={(adult) => setMeal(m, { adult })} /></Field>}</div>)}</div></>}
          {tab === 'units' && <Units slug={slug} />}
          {err && <p role="alert" className="text-[15px] font-semibold text-[#b3261e]">{x[err] as string}</p>}
        </div>
        {tab !== 'units' && <aside className={`${card} p-4 xl:sticky xl:top-[84px]`}><H2>{x.preview}</H2><p className="mb-3 text-[14px]">{x.previewSub}</p>
          {e.photos[0] && <Img key={e.photos[0]} k={e.photos[0] as ImageKey} sizes="370px" className="aspect-[3/2] w-full rounded-[12px] object-cover" />}
          <p className="mt-3 font-serif text-[29px] leading-tight font-bold rtl:font-sans rtl:text-[21px]">{shown.name[lang]}</p><p className="mt-1.5 text-[15px] leading-relaxed">{shown.intro[lang]}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-semibold"><li className="flex items-center gap-2"><Icon name="guests" className="size-5 text-amber" />{shown.line1.text[lang]}</li><li className="flex items-center gap-2"><Icon name="stay" className="size-5 text-amber" />{shown.beds[lang]}</li>{shown.amenities.map((a) => <li key={a.text.en} className="flex items-center gap-2"><Icon name={a.icon} className="size-5 text-amber" />{a.text[lang]}</li>)}</ul>
          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-ocean/12 pt-4"><Btn disabled={busy} onClick={() => save(false)}>{x.saveDraft}</Btn><Btn kind="main" disabled={busy} onClick={() => save(true)}><Check size={18} aria-hidden />{x.publish}</Btn>{t.draft && <Btn kind="bad" className="col-span-2" disabled={busy} onClick={async () => { setBusy(true); if (await act(() => api.saveType(slug, { draft: null }))) go({ page: 'accommodation' }); else setBusy(false) }}>{x.discard}</Btn>}</div></aside>}
      </div>
    </>)
}

function Units({ slug }: { slug: string }) {
  const { data, act, api } = useStore()
  const { x } = useT()
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const list = data.units.filter((u) => u.room_slug === slug)
  const save = async (u: Omit<Unit, 'id'> & { id?: string }) => { setBusy(true); const ok = await act(() => api.saveUnit(u)); setBusy(false); return ok }
  return (
    <><div><H2>{x.unitsTitle}</H2><p className="mt-1 max-w-[60ch] text-[15px]">{x.unitsHint}</p></div>
      {list.length ? <ul className="divide-y divide-ocean/10 border-y border-ocean/10">{list.map((u) => <li key={u.id} className="flex items-center gap-4 py-2"><input key={u.name} defaultValue={u.name} aria-label={x.unitName} maxLength={60} onBlur={(v) => { const n = v.target.value.trim(); if (n && n !== u.name) save({ ...u, name: n }); else v.target.value = u.name }} className={input} /><Toggle on={u.active} set={(active) => save({ ...u, active })} label={x.active} /></li>)}</ul> : <p className="text-[15px] font-semibold">{x.noUnitsYet}</p>}
      <form className="flex flex-wrap items-end gap-3" onSubmit={async (v) => { v.preventDefault(); if (name.trim() && (await save({ room_slug: slug, name: name.trim(), active: true }))) setName('') }}><div className="min-w-[200px] grow"><Field label={x.unitName}><input value={name} maxLength={60} onChange={(v) => setName(v.target.value)} className={input} /></Field></div><Btn kind="main" disabled={busy || !name.trim()} onClick={async () => { if (await save({ room_slug: slug, name: name.trim(), active: true })) setName('') }}><Plus size={17} aria-hidden />{x.add}</Btn></form></>)
}
