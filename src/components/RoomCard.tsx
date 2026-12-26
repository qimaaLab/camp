import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Room } from '../content/rooms'
import type { ImageKey } from '../content/media'
import { useI18n } from '../lib/i18n'
import { Icon, Img } from './ui'

export function AccommodationCard({ room }: { room: Room }) {
  const { lang, to } = useI18n()
  return (
    <Link to={to(`/stay/${room.slug}`)} className="on-dark group relative flex h-full min-h-[290px] flex-col justify-end overflow-hidden rounded-[18px] max-md:min-h-[212px] bg-ocean text-white md:min-h-[330px] xl:min-h-[300px]">
      <Img k={(room.cardImage ?? room.image) as ImageKey} sizes="(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 480px" className={`absolute inset-x-0 top-0 h-[80%] w-full object-cover transition-transform duration-700 group-hover:scale-105 ${room.focus ?? ''}`} />
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-[#071b1f] from-22% via-[#071b1f]/70 via-42% to-transparent to-68%" />
      <span className="relative block p-5 max-md:p-3.5 xl:p-4 xl:pb-5">
        <span className="block text-[19px] max-md:text-[18px] leading-tight font-bold">{room.name[lang]}</span>
        <span className="block text-[16px] max-md:text-[14px] leading-snug font-medium">{room.subtitle[lang]}</span>
        <span className="mt-3 max-md:mt-2 flex items-end justify-between gap-2">
          <span className="grid gap-1.5 max-md:gap-1 text-[13.5px] xl:text-[13px]">
            {[room.line1, room.line2].map((l) => <span key={l.icon} className="flex items-center gap-2"><Icon name={l.icon} className="size-[18px] text-sun" />{l.text[lang]}</span>)}
          </span>
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] border-sun text-sun transition-colors group-hover:bg-sun group-hover:text-ocean"><ArrowRight size={18} className="flip" /></span>
        </span>
      </span>
    </Link>
  )
}
