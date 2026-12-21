import { formatDateShort, formatDuration, formatTime12h, toMinutes } from '../utils/time.js';
import { escapeHtml } from '../utils/html.js';

/** List of the current user's upcoming bookings, grouped by day. */
export function createMyBookings(container, { onSelect }) {
  container.addEventListener('click', (event) => {
    const item = event.target.closest('[data-booking-id]');
    if (item) onSelect(item.dataset.bookingId);
  });

  return {
    render({ bookings, rooms, currentUser, today }) {
      const mine = bookings
        .filter((b) => b.organizer === currentUser && b.date >= today)
        .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));

      if (mine.length === 0) {
        container.innerHTML = `<div class="empty-state"><strong>No upcoming bookings</strong>Book a room from the timeline above.</div>`;
        return;
      }

      const byDate = Map.groupBy ? Map.groupBy(mine, (b) => b.date) : groupBy(mine, (b) => b.date);
      const roomById = Object.fromEntries(rooms.map((r) => [r.id, r]));

      container.innerHTML = `<div class="booking-list">${[...byDate]
        .map(
          ([date, items]) => `
          <div>
            <h3>${date === today ? 'Today' : formatDateShort(date)}</h3>
            <ul>${items
              .map((b) => {
                const room = roomById[b.roomId];
                const length = toMinutes(b.end) - toMinutes(b.start);
                return `
                  <li><button class="booking-item" data-booking-id="${escapeHtml(b.id)}" style="--room:${room?.color ?? '#999'}">
                    <span class="bar"></span>
                    <span class="info">
                      <span class="title">${escapeHtml(b.title)}</span>
                      <span class="sub">${formatTime12h(b.start)} – ${formatTime12h(b.end)} · ${formatDuration(length)} · ${escapeHtml(room?.name ?? 'Unknown room')}</span>
                    </span>
                  </button></li>`;
              })
              .join('')}</ul>
          </div>`,
        )
        .join('')}</div>`;
    },
  };
}

function groupBy(items, keyFn) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item);
  }
  return map;
}
