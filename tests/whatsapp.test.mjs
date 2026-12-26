import test from 'node:test'
import assert from 'node:assert/strict'
import { waLink, waMessage } from '../src/lib/whatsapp.ts'
test('message keeps the order, drops empty rows and survives the link', () => {
  const m = waMessage('Hi:', [['Check-in', '28 Dec 2026'], ['Children', null], ['Email', ''], ['ملاحظة', 'سرير & غرفة #2\n؟']], 'Bye')
  assert.equal(m, 'Hi:\n\n*Check-in:* 28 Dec 2026\n*ملاحظة:* سرير & غرفة #2\n؟\n\nBye')
  const u = new URL(waLink('+20 107 060 6662', m)); assert.equal(u.pathname, '/201070606662'); assert.equal(u.searchParams.get('text'), m)
})
