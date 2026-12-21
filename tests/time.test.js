import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addDays, formatDuration, formatHourLabel, formatTime12h, fromMinutes, toISODate, toMinutes } from '../js/utils/time.js';

test('toMinutes / fromMinutes round-trip', () => {
  assert.equal(toMinutes('09:30'), 570);
  assert.equal(fromMinutes(570), '09:30');
  assert.equal(fromMinutes(toMinutes('17:05')), '17:05');
});

test('formatTime12h formats morning and afternoon times', () => {
  assert.equal(formatTime12h('09:00'), '9:00 AM');
  assert.equal(formatTime12h('15:30'), '3:30 PM');
});

test('formatHourLabel formats timeline hours', () => {
  assert.equal(formatHourLabel(8), '8 AM');
  assert.equal(formatHourLabel(12), '12 PM');
  assert.equal(formatHourLabel(17), '5 PM');
});

test('formatDuration', () => {
  assert.equal(formatDuration(30), '30m');
  assert.equal(formatDuration(60), '1h');
  assert.equal(formatDuration(90), '1h 30m');
});

test('date helpers use local dates', () => {
  assert.equal(toISODate(new Date(2026, 0, 5)), '2026-01-05');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
});
