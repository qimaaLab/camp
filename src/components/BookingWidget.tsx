import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { bookingText } from '../content/bookingText'
import { useI18n } from '../lib/i18n'
import { SearchFields, type FieldsHandle } from './SearchFields'

/** Search strip for the homepage and the Stay page. Both edit the same shared search. */
export function BookingWidget({ onSearch }: { onSearch?: () => void }) {
  const { lang, to } = useI18n()
  const nav = useNavigate()
  const fields = useRef<FieldsHandle>(null)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (fields.current!.check()) onSearch ? onSearch() : nav(to('/stay'))
  }
  return (
    <form role="search" onSubmit={submit} noValidate className="rounded-[22px] bg-paper p-3 text-ocean shadow-[0_14px_34px_-10px_rgb(11_41_46/.38)] md:p-4">
      <SearchFields ref={fields} variant="bar" action={<button className="btn-sea col-span-2 mt-2 !min-h-14 md:col-span-5 xl:col-span-1 xl:mt-0 xl:px-7"><SearchIcon size={20} aria-hidden />{bookingText[lang].search}</button>} />
    </form>
  )
}
