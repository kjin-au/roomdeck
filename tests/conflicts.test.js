import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findConflicts, overlaps } from '../js/booking/conflicts.js';

test('overlapping ranges are detected', () => {
  assert.equal(overlaps({ start: '09:00', end: '10:00' }, { start: '09:30', end: '10:30' }), true);
  assert.equal(overlaps({ start: '09:00', end: '12:00' }, { start: '10:00', end: '11:00' }), true);
});

test('ranges with a gap do not overlap', () => {
  assert.equal(overlaps({ start: '09:00', end: '10:00' }, { start: '10:30', end: '11:00' }), false);
});

test('findConflicts only considers the same room and date', () => {
  const bookings = [
    { id: '1', roomId: 'summit', date: '2026-12-22', start: '09:00', end: '10:00' },
    { id: '2', roomId: 'canyon', date: '2026-12-22', start: '09:00', end: '10:00' },
    { id: '3', roomId: 'summit', date: '2026-12-23', start: '09:00', end: '10:00' },
  ];
  const clashes = findConflicts({ roomId: 'summit', date: '2026-12-22', start: '09:15', end: '09:45' }, bookings);
  assert.deepEqual(clashes.map((b) => b.id), ['1']);
});

test('findConflicts can ignore a booking by id', () => {
  const bookings = [{ id: '1', roomId: 'summit', date: '2026-12-22', start: '09:00', end: '10:00' }];
  const clashes = findConflicts({ roomId: 'summit', date: '2026-12-22', start: '09:00', end: '10:00' }, bookings, { ignoreId: '1' });
  assert.equal(clashes.length, 0);
});
