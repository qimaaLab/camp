import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays, maxAdults, nightsBetween, roomsNeeded, validateSearch } from '../src/lib/dates.ts'
import { defaultMeal, fromRate, mealCodes, quote } from '../src/lib/quote.ts'
const s = (o) => ({ checkIn: '2027-01-10', checkOut: '2027-01-12', adults: 2, children: 0, childAges: [], rooms: 1, ...o })
const now = '2027-01-10'
test('accepts a valid search starting today', () => assert.equal(validateSearch(s({}), now), null))
test('rejects bad dates, occupancy and room counts', () => {
  const e = (o, ages) => validateSearch(s(o), now, ages)?.error
  assert.equal(e({ checkIn: '' }), 'errIn'); assert.equal(e({ checkIn: '2027-01-09' }), 'errPast')
  assert.equal(e({ checkOut: '' }), 'errOut'); assert.equal(e({ checkOut: '2027-01-10' }), 'errOrder'); assert.equal(e({ checkOut: '2027-03-12' }), 'errLong')
  assert.equal(e({ adults: 0 }), 'errAdults'); assert.equal(e({ adults: 15, children: 6 }), 'errParty'); assert.equal(e({ rooms: 3 }), 'errFit')
  assert.equal(e({ children: 1 }), undefined); assert.equal(e({ children: 1, childAges: [-1] }, true), 'errAges'); assert.equal(e({ children: 1, childAges: [4] }, true), undefined)
})
test('date arithmetic crosses months and years', () => { assert.equal(addDays('2026-12-31', 1), '2027-01-01'); assert.equal(nightsBetween('2027-02-27', '2027-03-02'), 3) })
test('rooms needed follows confirmed capacity only', () => { assert.equal(roomsNeeded(5, 4), 2); assert.equal(roomsNeeded(4, 4), 1); assert.equal(roomsNeeded(4, null), 0) })
// Test-only numbers
const r = { base: 1000, weekday: { 5: 1500 }, periods: [{ from: '2027-01-12', to: '2027-01-13', nightly: 2000 }], meals: { BB: { included: true }, HB: { adult: 300, child: 150 }, FB: { adult: 500 } } }
test('different nights use different rates', () => {
  const q = quote(r, s({ checkIn: '2027-01-14', checkOut: '2027-01-16' }), 'BB', []) // Thu, Fri
  assert.deepEqual(q.nights.map((n) => n.rate), [1000, 1500]); assert.equal(q.total, 2500)
  assert.deepEqual(quote(r, s({ checkIn: '2027-01-11', checkOut: '2027-01-13' }), 'BB', []).nights.map((n) => n.rate), [1000, 2000])
})
test('meals, rooms and fees add up', () => {
  const q = quote(r, s({ children: 1, rooms: 2 }), 'HB', [{ label: {}, type: 'percent', value: 10 }, { label: {}, type: 'perNight', value: 50 }, { label: {}, type: 'perStay', value: 100 }])
  assert.equal(q.roomTotal, 4000); assert.equal(q.mealTotal, 1500); assert.deepEqual(q.fees.map((f) => f.amount), [550, 200, 200]); assert.equal(q.total, 6450)
})
test('unknown prices give no total instead of a guess', () => {
  assert.equal(quote({}, s({}), null, []), null); assert.equal(quote({ weekday: { 0: 900 } }, s({}), null, []), null)
  assert.equal(quote(r, s({ children: 1 }), 'FB', []), null); assert.equal(fromRate({}), null); assert.equal(fromRate(r), 1000)
  assert.deepEqual(mealCodes({}), []); assert.equal(defaultMeal(r), 'BB')
})
test('client price: 4,000 for 2 adults, 1,000 per extra adult, until 28 Feb 2027', async () => {
  const { rates } = await import('../src/content/pricing.ts'); const std = Object.values(rates); assert.equal(std.length, 4)
  const one = (adults, rooms = 1, o = {}) => quote(std[0], s({ checkIn: '2027-02-10', checkOut: '2027-02-11', adults, rooms, ...o }), null, [])?.total
  assert.deepEqual([1, 2, 3, 4].map((a) => one(a)), [4000, 4000, 5000, 6000]); assert.deepEqual([2, 4, 5, 8].map((a) => one(a, 2)), [8000, 8000, 9000, 12000])
  assert.equal(one(3, 1, { checkIn: '2027-02-26', checkOut: '2027-03-01' }), 15000)
  assert.equal(one(2, 1, { checkIn: '2027-02-26', checkOut: '2027-03-02' }), undefined)
})
test('adults never exceed 4 per room', () => assert.deepEqual([1, 2, 5, 10].map(maxAdults), [4, 8, 20, 20]))
