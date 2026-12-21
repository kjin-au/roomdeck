import { todayISO } from '../utils/time.js';
import { createSeedBookings } from './seed.js';

const STORAGE_KEY = 'roomdeck.bookings.v1';

function newId() {
  return globalThis.crypto?.randomUUID?.() ?? `b-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * A tiny persistence layer over localStorage. All data lives in the browser.
 * `storage` is injectable so the store can be used in tests.
 */
export function createStore(storage = globalThis.localStorage) {
  let bookings = load();
  const listeners = new Set();

  function load() {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Corrupt data: fall through and reseed.
    }
    const seeded = createSeedBookings(todayISO());
    storage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  function commit(next) {
    bookings = next;
    storage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    listeners.forEach((fn) => fn(bookings));
  }

  return {
    getBookings: () => bookings,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    add(booking) {
      const created = { ...booking, id: newId() };
      commit([...bookings, created]);
      return created;
    },
    update(id, changes) {
      commit(bookings.map((b) => (b.id === id ? { ...b, ...changes, id } : b)));
    },
    remove(id) {
      commit(bookings.filter((b) => b.id !== id));
    },
    reset() {
      commit(createSeedBookings(todayISO()));
    },
  };
}
