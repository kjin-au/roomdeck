import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../js/data/store.js';

function memoryStorage() {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)) };
}

test('store seeds demo data on first load', () => {
  const store = createStore(memoryStorage());
  assert.ok(store.getBookings().length > 0);
});

test('add, update and remove bookings persist', () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  const created = store.add({ roomId: 'meadow', date: '2026-12-22', start: '08:00', end: '08:30', title: 'Call', organizer: 'A', attendees: 1 });
  store.update(created.id, { title: 'Renamed' });
  assert.equal(createStore(storage).getBookings().find((b) => b.id === created.id).title, 'Renamed');
  store.remove(created.id);
  assert.equal(createStore(storage).getBookings().some((b) => b.id === created.id), false);
});
