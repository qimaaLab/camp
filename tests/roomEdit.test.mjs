import test from 'node:test'
import assert from 'node:assert/strict'
import { applyEdit, applyRates, checkPeriods, toEdit } from '../src/lib/roomEdit.ts'
import { rooms } from '../src/content/rooms.ts'
const r = rooms[0], has = (k) => k.startsWith('accommodation/')
test('saving a room unchanged leaves it unchanged', () => { const o = applyEdit(r, toEdit(r, {}), has); assert.deepEqual([o.name, o.intro, o.capacity, o.image, o.more, o.line1, o.line2], [r.name, r.intro, r.capacity, r.image, r.more, r.line1, r.line2]); assert.deepEqual(o.amenities.map((a) => a.text), r.amenities.map((a) => a.text)) })
test('damaged saved content falls back to the built-in room', () => {
  const o = applyEdit(r, { name: { en: '' }, intro: 5, capacity: 99, photos: ['missing'], beds: null }, has)
  assert.deepEqual([o.name, o.intro, o.capacity, o.image], [r.name, r.intro, r.capacity, r.image]); assert.deepEqual(applyRates({ base: 1 }, null), { base: 1 })
})
test('published rates replace the built-in ones completely', () => assert.deepEqual(applyRates({ base: 1, extraAdult: 5 }, { rates: { base: 900, periods: [{ from: '2027-01-01', to: '2027-01-02', nightly: -4 }] } }), { base: 900, periods: [] }))
test('seasons need dates and a price, and cannot overlap', () => {
  const p = (from, to, nightly = 100) => ({ from, to, nightly })
  assert.equal(checkPeriods([p('2027-01-01', '2027-01-31'), p('2027-02-01', '2027-02-28')]), null); assert.equal(checkPeriods([p('2027-01-01', '2027-02-01'), p('2027-02-01', '2027-02-28')]), 'errOverlap')
  assert.equal(checkPeriods([p('', '2027-01-31')]), 'errPeriod'); assert.equal(checkPeriods([p('2027-01-01', '2027-01-31', 0)]), 'errPeriod')
})
