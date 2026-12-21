/**
 * Filter the room list by the sidebar filters.
 * @param {object} filters { query, minCapacity, floor, equipment: string[] }
 */
export function filterRooms(rooms, { query = '', minCapacity = 0, floor = 'all', equipment = [] } = {}) {
  const q = query.trim().toLowerCase();
  return rooms.filter((room) => {
    if (q && !room.name.toLowerCase().includes(q)) return false;
    if (room.capacity < minCapacity) return false;
    if (floor !== 'all' && room.floor !== Number(floor)) return false;
    if (equipment.length > 0 && !equipment.some((e) => room.equipment.includes(e))) return false;
    return true;
  });
}
