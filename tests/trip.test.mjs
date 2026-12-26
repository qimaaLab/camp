import test from 'node:test'
import assert from 'node:assert/strict'
import { fromTripRate, tripTotal, validateTrip } from '../src/lib/trip.ts'
const s = (o) => ({ date: '2027-01-10', time: '', adults: 2, children: 0, type: 'shared', note: '', ...o })
const trip = (o) => ({ departures: [], groupSize: null, ...o })
test('trip totals need every price they use', () => {
  const r = { shared: { adult: 500, child: 250 }, private: { group: 6000 } }
  assert.equal(tripTotal(r, s({ children: 1 })), 1250); assert.equal(tripTotal(r, s({ type: 'private', adults: 5 })), 6000)
  assert.equal(tripTotal({}, s({})), null); assert.equal(tripTotal({ shared: { adult: 500 } }, s({ children: 1 })), null); assert.equal(tripTotal({ shared: { adult: 500 } }, s({ type: 'private' })), null)
})
test('card price prefers the price per person', () => {
  assert.deepEqual(fromTripRate({ shared: { adult: 500 }, private: { group: 300 } }), { amount: 500, unit: 'person' })
  assert.deepEqual(fromTripRate({ private: { group: 300 } }), { amount: 300, unit: 'group' }); assert.equal(fromTripRate({}), null)
})
test('trip requests need a date, a time when there are departures, and a party that fits', () => {
  const v = (o, t = {}) => validateTrip(s(o), trip(t), '2027-01-10')
  assert.equal(v({}), null); assert.equal(v({ date: '' }), 'errDate'); assert.equal(v({ date: '2027-01-09' }), 'errPast')
  assert.equal(v({}, { departures: ['09:00'] }), 'errTime'); assert.equal(v({ time: '09:00' }, { departures: ['09:00'] }), null)
  assert.equal(v({ adults: 15, children: 6 }), 'errParty'); assert.equal(v({ adults: 7 }, { groupSize: { max: 6 } }), 'errParty')
})
