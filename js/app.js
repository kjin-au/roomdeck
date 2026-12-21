import { ROOMS } from './rooms/rooms.js';
import { filterRooms } from './rooms/filterRooms.js';
import { createStore } from './data/store.js';
import { CURRENT_USER } from './data/seed.js';
import { addDays, formatDateLong, formatTime12h, todayISO } from './utils/time.js';
import { createTimeline } from './ui/timeline.js';
import { createFilters, DEFAULT_FILTERS } from './ui/filters.js';
import { createBookingForm } from './ui/bookingForm.js';
import { createMyBookings } from './ui/myBookings.js';
import { toast } from './ui/toast.js';

const store = createStore();
const state = { date: todayISO(), filters: { ...DEFAULT_FILTERS } };
const $ = (id) => document.getElementById(id);
const findBooking = (id) => store.getBookings().find((b) => b.id === id);

const form = createBookingForm({
  dialog: $('booking-dialog'),
  rooms: ROOMS,
  getBookings: store.getBookings,
  currentUser: CURRENT_USER,
  onSave(data, editingId) {
    const room = ROOMS.find((r) => r.id === data.roomId);
    if (editingId) {
      store.update(editingId, data);
      toast('Booking updated');
    } else {
      store.add(data);
      toast(`${room.name} booked for ${formatTime12h(data.start)}`);
    }
    state.date = data.date;
    render();
  },
  onDelete(id) {
    store.remove(id);
    toast('Booking deleted');
  },
});

const timeline = createTimeline($('timeline'), {
  onSlotClick: (slot) => form.openNew({ ...slot, date: state.date }),
  onBookingClick: (id) => form.openEdit(findBooking(id)),
});

const myBookings = createMyBookings($('my-bookings'), {
  onSelect: (id) => form.openEdit(findBooking(id)),
});

createFilters($('filters'), {
  rooms: ROOMS,
  onChange(filters) {
    state.filters = filters;
    render();
  },
  onReset() {
    if (confirm('Restore the demo bookings? Your changes will be lost.')) {
      store.reset();
      toast('Demo data restored');
    }
  },
});

function render() {
  const today = todayISO();
  const now = new Date();
  const rooms = filterRooms(ROOMS, state.filters);
  const bookings = store.getBookings();

  $('date-label').textContent = formatDateLong(state.date);
  $('today-btn').disabled = state.date === today;
  $('room-count').textContent = `${rooms.length} of ${ROOMS.length} rooms`;

  timeline.render({
    rooms,
    bookings,
    date: state.date,
    currentUser: CURRENT_USER,
    nowMinutes: state.date === today ? now.getHours() * 60 + now.getMinutes() : null,
  });
  myBookings.render({ bookings, rooms: ROOMS, currentUser: CURRENT_USER, today });
}

$('prev-day').addEventListener('click', () => { state.date = addDays(state.date, -1); render(); });
$('next-day').addEventListener('click', () => { state.date = addDays(state.date, 1); render(); });
$('today-btn').addEventListener('click', () => { state.date = todayISO(); render(); });
$('new-booking-btn').addEventListener('click', () => form.openNew({ date: state.date }));

const initials = CURRENT_USER.split(' ').map((p) => p[0]).join('');
$('user-chip').innerHTML = `<span class="avatar">${initials}</span>${CURRENT_USER}`;

store.subscribe(render);
setInterval(render, 60_000); // keep the "now" line moving
render();
