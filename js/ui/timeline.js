import { DAY_END, DAY_START, SLOT_MINUTES, formatHourLabel, formatTime12h, fromMinutes, toMinutes } from '../utils/time.js';
import { EQUIPMENT, EQUIPMENT_SHORT } from '../rooms/rooms.js';
import { escapeHtml } from '../utils/html.js';

const SPAN = DAY_END - DAY_START;
const DEFAULT_LENGTH = 60;
const pct = (minutes) => ((minutes - DAY_START) / SPAN) * 100;

/** Pointer x-position on a track -> start minute snapped to the slot grid. */
function minuteAt(track, clientX) {
  const rect = track.getBoundingClientRect();
  const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
  const raw = DAY_START + ratio * SPAN;
  const snapped = Math.floor(raw / SLOT_MINUTES) * SLOT_MINUTES;
  return Math.min(snapped, DAY_END - SLOT_MINUTES);
}

/**
 * The day view: one row per room, bookings laid out on a time axis.
 * Uses event delegation so listeners survive re-renders.
 */
export function createTimeline(container, { onSlotClick, onBookingClick }) {
  container.addEventListener('click', (event) => {
    const bookingEl = event.target.closest('[data-booking-id]');
    if (bookingEl) {
      onBookingClick(bookingEl.dataset.bookingId);
      return;
    }
    const track = event.target.closest('.track');
    if (track) {
      const start = minuteAt(track, event.clientX);
      const end = Math.min(start + DEFAULT_LENGTH, DAY_END);
      onSlotClick({ roomId: track.dataset.roomId, start: fromMinutes(start), end: fromMinutes(end) });
    }
  });

  container.addEventListener('mousemove', (event) => {
    const track = event.target.closest('.track');
    if (!track) return;
    const ghost = track.querySelector('.slot-ghost');
    if (event.target.closest('[data-booking-id]')) {
      ghost.classList.remove('visible');
      return;
    }
    const start = minuteAt(track, event.clientX);
    const end = Math.min(start + DEFAULT_LENGTH, DAY_END);
    ghost.style.left = `${pct(start)}%`;
    ghost.style.width = `${pct(end) - pct(start)}%`;
    ghost.textContent = `+ ${formatTime12h(fromMinutes(start))}`;
    ghost.classList.add('visible');
  });

  return {
    render({ rooms, bookings, date, currentUser, nowMinutes }) {
      if (rooms.length === 0) {
        container.innerHTML = `<div class="empty-state"><strong>No rooms match your filters</strong>Try removing a filter in the sidebar.</div>`;
        return;
      }

      const hours = [];
      for (let m = DAY_START; m < DAY_END; m += 60) hours.push(m / 60);

      const showNow = nowMinutes != null && nowMinutes >= DAY_START && nowMinutes <= DAY_END;
      const nowLine = showNow
        ? `<div class="now-line" style="left: calc(var(--room-col) + (100% - var(--room-col)) * ${pct(nowMinutes) / 100})"></div>`
        : '';

      const rows = rooms
        .map((room) => {
          const dayBookings = bookings
            .filter((b) => b.roomId === room.id && b.date === date)
            .map((b) => {
              const left = pct(toMinutes(b.start));
              const width = pct(toMinutes(b.end)) - left;
              const mine = b.organizer === currentUser ? ' mine' : '';
              return `
                <button class="booking${mine}" data-booking-id="${escapeHtml(b.id)}"
                  style="left:${left}%; width:${width}%"
                  title="${escapeHtml(b.title)} · ${escapeHtml(b.organizer)}">
                  <span class="booking-title">${escapeHtml(b.title)}</span>
                  <span class="booking-time">${formatTime12h(b.start)} – ${formatTime12h(b.end)} · ${escapeHtml(b.organizer)}</span>
                </button>`;
            })
            .join('');

          const tags = room.equipment.map((e) => `<span class="tag" title="${EQUIPMENT[e]}">${EQUIPMENT_SHORT[e]}</span>`).join('');
          return `
            <div class="timeline-row" style="--room:${room.color}">
              <div class="room-cell">
                <div class="room-name"><span class="room-dot" style="background:${room.color}"></span>${escapeHtml(room.name)}</div>
                <div class="room-sub">Floor ${room.floor} · ${room.capacity} seats</div>
                <div class="room-meta">${tags || '<span class="tag tag-empty">No equipment</span>'}</div>
              </div>
              <div class="track" data-room-id="${room.id}" style="--room:${room.color}">
                <div class="slot-ghost"></div>
                ${dayBookings}
              </div>
            </div>`;
        })
        .join('');

      container.innerHTML = `
        <div class="timeline-inner" style="--hours:${hours.length}">
          <div class="timeline-head">
            <div></div>
            <div class="hours">${hours.map((h) => `<div class="hour">${formatHourLabel(h)}</div>`).join('')}</div>
          </div>
          ${rows}
          ${nowLine}
        </div>`;
    },
  };
}
