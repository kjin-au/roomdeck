import { addDays } from '../utils/time.js';

export const CURRENT_USER = 'Alex Chen';

/** Demo bookings for today and tomorrow, so the app always looks lived-in. */
export function createSeedBookings(today) {
  const tomorrow = addDays(today, 1);
  return [
    { roomId: 'summit', date: today, start: '09:00', end: '10:00', title: 'Sprint planning', organizer: 'Priya Patel', attendees: 7 },
    { roomId: 'meadow', date: today, start: '09:30', end: '10:00', title: 'Recruiter call', organizer: 'Jordan Lee', attendees: 1 },
    { roomId: 'lagoon', date: today, start: '11:00', end: '11:30', title: '1:1 Sam / Alex', organizer: CURRENT_USER, attendees: 2 },
    { roomId: 'aurora', date: today, start: '12:00', end: '13:00', title: 'Lunch & Learn: AI agents', organizer: 'Mei Tanaka', attendees: 18 },
    { roomId: 'canyon', date: today, start: '14:00', end: '15:30', title: 'Customer demo', organizer: CURRENT_USER, attendees: 9 },
    { roomId: 'harbour', date: today, start: '15:00', end: '16:00', title: 'Design critique', organizer: 'Mei Tanaka', attendees: 4 },
    { roomId: 'summit', date: today, start: '16:30', end: '17:30', title: 'Incident review', organizer: 'Sam Rivera', attendees: 6 },
    { roomId: 'lagoon', date: tomorrow, start: '10:00', end: '11:00', title: 'Partner sync (remote)', organizer: CURRENT_USER, attendees: 3 },
    { roomId: 'aurora', date: tomorrow, start: '13:00', end: '14:30', title: 'Quarterly all-hands', organizer: 'Priya Patel', attendees: 20 },
    { roomId: 'harbour', date: tomorrow, start: '09:00', end: '09:30', title: 'Stand-up', organizer: 'Sam Rivera', attendees: 4 },
  ].map((b, i) => ({ id: `seed-${i + 1}`, ...b }));
}
