import { validateBooking } from '../booking/validation.js';

/**
 * The create/edit booking dialog.
 * onSave(data, editingId) is called with valid form data; editingId is null for new bookings.
 */
export function createBookingForm({ dialog, rooms, getBookings, currentUser, onSave, onDelete }) {
  const form = dialog.querySelector('form');
  const titleEl = dialog.querySelector('#booking-dialog-title');
  const saveBtn = dialog.querySelector('#save-booking-btn');
  const deleteBtn = dialog.querySelector('#delete-booking-btn');
  let editingId = null;

  form.elements.roomId.innerHTML = rooms
    .map((r) => `<option value="${r.id}">${r.name} · ${r.capacity} seats</option>`)
    .join('');

  function clearErrors() {
    form.querySelectorAll('[data-error]').forEach((el) => (el.textContent = ''));
    form.querySelectorAll('.field.invalid').forEach((el) => el.classList.remove('invalid'));
  }

  function showErrors(errors) {
    for (const [field, message] of Object.entries(errors)) {
      const slot = form.querySelector(`[data-error="${field}"]`);
      if (slot) slot.textContent = message;
      form.elements[field]?.closest('.field')?.classList.add('invalid');
    }
  }

  function fill(values) {
    for (const [key, value] of Object.entries(values)) {
      if (form.elements[key]) form.elements[key].value = value;
    }
  }

  function read() {
    const data = Object.fromEntries(new FormData(form));
    return { ...data, attendees: Number(data.attendees) };
  }

  function open() {
    clearErrors();
    dialog.showModal();
    form.elements.title.focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    const data = read();
    const { valid, errors } = validateBooking(data, { rooms, bookings: getBookings() });
    if (!valid) {
      showErrors(errors);
      return;
    }
    onSave(data, editingId);
    dialog.close();
  });

  deleteBtn.addEventListener('click', () => {
    if (editingId && confirm('Delete this booking?')) {
      onDelete(editingId);
      dialog.close();
    }
  });

  dialog.querySelectorAll('[data-close]').forEach((btn) => btn.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close(); // click on backdrop
  });

  return {
    openNew(prefill = {}) {
      editingId = null;
      form.reset();
      fill({ organizer: currentUser, attendees: 2, roomId: rooms[0].id, start: '09:00', end: '10:00', ...prefill });
      titleEl.textContent = 'New booking';
      saveBtn.textContent = 'Book room';
      deleteBtn.hidden = true;
      open();
    },
    openEdit(booking) {
      editingId = booking.id;
      form.reset();
      fill(booking);
      titleEl.textContent = 'Edit booking';
      saveBtn.textContent = 'Save changes';
      deleteBtn.hidden = false;
      open();
    },
  };
}
