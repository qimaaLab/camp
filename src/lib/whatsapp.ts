/** Lines of a ready WhatsApp message. Rows with no value are left out. */
export function waMessage(intro: string, rows: [label: string, value: string | null | undefined][], closing: string): string {
  return [intro, '', ...rows.filter(([, v]) => v).map(([k, v]) => `*${k}:* ${v}`), '', closing].join('\n')
}
/** Opens a chat with the message typed in. The guest still presses Send in WhatsApp. */
export const waLink = (number: string, text: string) => `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
