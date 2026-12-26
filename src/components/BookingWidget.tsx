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
  // Runs on click as well as submit: embedded pages can block form submission
  const submit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    if (fields.current!.check()) onSearch ? onSearch() : nav(to('/stay'))
  }
  return (
    <form role="search" onSubmit={submit} noValidate className="rounded-[22px] bg-paper p-3 max-md:rounded-[18px] max-md:p-2 text-ocean shadow-[0_14px_34px_-10px_rgb(11_41_46/.38)] md:p-4">
      <SearchFields ref={fields} variant="bar" action={<button type="button" onClick={submit} className="btn-sea col-span-2 mt-2 !min-h-14 max-md:mt-1 max-md:!min-h-12 md:col-span-full xl:col-span-1 xl:mt-0 xl:px-7"><SearchIcon size={20} aria-hidden />{bookingText[lang].search}</button>} />
    </form>
  )
}
