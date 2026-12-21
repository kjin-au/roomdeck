import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterRooms } from '../js/rooms/filterRooms.js';
import { ROOMS } from '../js/rooms/rooms.js';

const names = (rooms) => rooms.map((r) => r.name);

test('no filters returns every room', () => {
  assert.equal(filterRooms(ROOMS).length, ROOMS.length);
});

test('search matches room names case-insensitively', () => {
  assert.deepEqual(names(filterRooms(ROOMS, { query: 'AUR' })), ['Aurora']);
});

test('minimum capacity', () => {
  assert.deepEqual(names(filterRooms(ROOMS, { minCapacity: 10 })), ['Canyon', 'Aurora']);
});

test('floor filter', () => {
  assert.deepEqual(names(filterRooms(ROOMS, { floor: '3' })), ['Lagoon', 'Canyon']);
});

test('single equipment filter', () => {
  assert.deepEqual(names(filterRooms(ROOMS, { equipment: ['video'] })), ['Lagoon', 'Canyon', 'Aurora']);
});
