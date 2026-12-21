import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateBooking } from '../js/booking/validation.js';
import { ROOMS } from '../js/rooms/rooms.js';

const base = { title: 'Retro', organizer: 'Alex Chen', roomId: 'summit', date: '2026-12-22', start: '13:00', end: '14:00', attendees: 5 };

test('a complete booking is valid', () => {
  assert.equal(validateBooking(base, { rooms: ROOMS, bookings: [] }).valid, true);
});

test('title and organizer are required', () => {
  const { errors } = validateBooking({ ...base, title: '  ', organizer: '' }, { rooms: ROOMS, bookings: [] });
  assert.ok(errors.title);
  assert.ok(errors.organizer);
});

test('end must be after start', () => {
  const { errors } = validateBooking({ ...base, start: '14:00', end: '13:00' }, { rooms: ROOMS, bookings: [] });
  assert.match(errors.time, /after start/);
});

test('bookings must be within opening hours', () => {
  const { errors } = validateBooking({ ...base, start: '07:00', end: '08:30' }, { rooms: ROOMS, bookings: [] });
  assert.match(errors.time, /between 8 AM and 8 PM/);
});

test('attendees cannot exceed room capacity', () => {
  const { errors } = validateBooking({ ...base, attendees: 9 }, { rooms: ROOMS, bookings: [] });
  assert.match(errors.attendees, /fits 8/);
});

test('overlapping booking is rejected', () => {
  const bookings = [{ id: 'x', roomId: 'summit', date: '2026-12-22', start: '13:30', end: '14:30', title: 'Sync' }];
  const { valid, errors } = validateBooking(base, { rooms: ROOMS, bookings });
  assert.equal(valid, false);
  assert.match(errors.time, /already booked/);
});
