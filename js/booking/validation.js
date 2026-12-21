import { DAY_END, DAY_START, formatTime12h, toMinutes } from '../utils/time.js';
import { findConflicts } from './conflicts.js';

/**
 * Validate booking form input.
 * @returns {{ valid: boolean, errors: Record<string, string> }} errors keyed by field name
 */
export function validateBooking(input, { rooms, bookings, ignoreId } = {}) {
  const errors = {};
  const room = rooms.find((r) => r.id === input.roomId);

  if (!input.title || !input.title.trim()) errors.title = 'Give your meeting a title.';
  if (!input.organizer || !input.organizer.trim()) errors.organizer = 'Who is organizing this meeting?';
  if (!room) errors.roomId = 'Pick a room.';
  if (!input.date) errors.date = 'Pick a date.';

  if (!input.start || !input.end) {
    errors.time = 'Pick a start and end time.';
  } else {
    const start = toMinutes(input.start);
    const end = toMinutes(input.end);
    if (end <= start) errors.time = 'End time must be after start time.';
    else if (start < DAY_START || end > DAY_END) errors.time = 'Rooms can be booked between 8 AM and 8 PM.';
  }

  const attendees = Number(input.attendees);
  if (!Number.isInteger(attendees) || attendees < 1) {
    errors.attendees = 'At least one person has to attend.';
  } else if (room && attendees > room.capacity) {
    errors.attendees = `${room.name} fits ${room.capacity} people.`;
  }

  if (Object.keys(errors).length === 0) {
    const clashes = findConflicts(input, bookings, { ignoreId });
    if (clashes.length > 0) {
      const c = clashes[0];
      errors.time = `${room.name} is already booked ${formatTime12h(c.start)}–${formatTime12h(c.end)} (“${c.title}”).`;
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
