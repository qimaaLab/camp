import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays, nightsBetween, validateSearch } from '../src/lib/dates.ts'
const s = (o) => ({ checkIn: '2027-01-10', checkOut: '2027-01-12', guests: 2, rooms: 1, ...o })
const now = '2027-01-10'
test('accepts a valid search starting today', () => assert.equal(validateSearch(s({}), now), null))
test('rejects missing, past, reversed, same-day and overlong stays', () => {
  assert.equal(validateSearch(s({ checkIn: '' }), now).error, 'errIn')
  assert.equal(validateSearch(s({ checkIn: '2027-01-09' }), now).error, 'errPast')
  assert.equal(validateSearch(s({ checkOut: '' }), now).error, 'errOut')
  assert.equal(validateSearch(s({ checkOut: '2027-01-10' }), now).error, 'errOrder')
  assert.equal(validateSearch(s({ checkOut: '2027-01-09' }), now).error, 'errOrder')
  assert.equal(validateSearch(s({ checkOut: '2027-03-12' }), now).error, 'errLong')
  assert.equal(validateSearch(s({ rooms: 3 }), now).error, 'errFit')
})
test('date arithmetic crosses months and years', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  assert.equal(nightsBetween('2027-02-27', '2027-03-02'), 3)
})
