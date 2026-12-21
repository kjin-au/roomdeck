import { EQUIPMENT } from '../rooms/rooms.js';

export const DEFAULT_FILTERS = { query: '', minCapacity: 0, floor: 'all', equipment: [] };

/** Sidebar with room filters. Calls onChange(filters) whenever a control changes. */
export function createFilters(container, { rooms, onChange, onReset }) {
  const floors = [...new Set(rooms.map((r) => r.floor))].sort((a, b) => a - b);

  container.innerHTML = `
    <h2>Find a room</h2>
    <div class="filter-group">
      <label class="label" for="filter-query">Search</label>
      <input id="filter-query" type="search" placeholder="Room name…" autocomplete="off" />
    </div>
    <div class="filter-group">
      <label class="label" for="filter-capacity">Minimum seats</label>
      <select id="filter-capacity">
        <option value="0">Any size</option>
        <option value="4">4+ people</option>
        <option value="8">8+ people</option>
        <option value="12">12+ people</option>
      </select>
    </div>
    <div class="filter-group">
      <label class="label" for="filter-floor">Floor</label>
      <select id="filter-floor">
        <option value="all">All floors</option>
        ${floors.map((f) => `<option value="${f}">Floor ${f}</option>`).join('')}
      </select>
    </div>
    <div class="filter-group">
      <span class="label">Equipment</span>
      ${Object.entries(EQUIPMENT)
        .map(([key, label]) => `<label class="check"><input type="checkbox" value="${key}" data-equipment /> ${label}</label>`)
        .join('')}
    </div>
    <div class="sidebar-footer">
      <button class="link-btn" id="clear-filters">Clear filters</button>
      <button class="link-btn" id="reset-data" title="Restore the demo bookings">Reset demo data</button>
    </div>`;

  const read = () => ({
    query: container.querySelector('#filter-query').value,
    minCapacity: Number(container.querySelector('#filter-capacity').value),
    floor: container.querySelector('#filter-floor').value,
    equipment: [...container.querySelectorAll('[data-equipment]:checked')].map((el) => el.value),
  });

  container.addEventListener('input', () => onChange(read()));
  container.querySelector('#clear-filters').addEventListener('click', () => {
    container.querySelector('#filter-query').value = '';
    container.querySelector('#filter-capacity').value = '0';
    container.querySelector('#filter-floor').value = 'all';
    container.querySelectorAll('[data-equipment]').forEach((el) => (el.checked = false));
    onChange(read());
  });
  container.querySelector('#reset-data').addEventListener('click', onReset);
}
