// Time and date helpers. Times are "HH:MM" strings (24h), dates are "YYYY-MM-DD" strings in local time.

export const DAY_START = 8 * 60; // 08:00
export const DAY_END = 20 * 60; // 20:00
export const SLOT_MINUTES = 30;

const pad = (n) => String(n).padStart(2, '0');

/** "09:30" -> 570 */
export function toMinutes(time) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

/** 570 -> "09:30" */
export function fromMinutes(minutes) {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

/** "15:30" -> "3:30 PM" */
export function formatTime12h(time) {
  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12;
  return `${hour}:${pad(m)} ${suffix}`;
}

/** 13 -> "1 PM", used for the timeline header */
export function formatHourLabel(hour) {
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h} ${suffix}`;
}

/** 90 -> "1h 30m" */
export function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** Date -> "YYYY-MM-DD" using local time */
export function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** "YYYY-MM-DD" -> Date at local midnight */
export function parseISODate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(iso, days) {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

export function todayISO(now = new Date()) {
  return toISODate(now);
}

/** "2026-12-22" -> "Tuesday, December 22" */
export function formatDateLong(iso) {
  return parseISODate(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

/** "2026-12-22" -> "Tue, Dec 22" */
export function formatDateShort(iso) {
  return parseISODate(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
