import { toMinutes } from '../utils/time.js';

/** Do two time ranges ({ start, end } as "HH:MM") overlap? */
export function overlaps(a, b) {
  return toMinutes(a.start) <= toMinutes(b.end) && toMinutes(a.end) >= toMinutes(b.start);
}

/**
 * Bookings that clash with `candidate` (same room, same date, overlapping time).
 * Pass `ignoreId` when editing so a booking does not clash with itself.
 */
export function findConflicts(candidate, bookings, { ignoreId } = {}) {
  return bookings.filter(
    (b) =>
      b.id !== ignoreId &&
      b.roomId === candidate.roomId &&
      b.date === candidate.date &&
      overlaps(candidate, b),
  );
}
