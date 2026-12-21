export const EQUIPMENT = {
  projector: 'Projector',
  video: 'Video conferencing',
  whiteboard: 'Whiteboard',
};

/** Compact labels for the timeline room column. */
export const EQUIPMENT_SHORT = {
  projector: 'Projector',
  video: 'Video',
  whiteboard: 'Board',
};

export const ROOMS = [
  { id: 'harbour', name: 'Harbour', floor: 2, capacity: 4, equipment: ['whiteboard'], color: '#0ea5e9' },
  { id: 'summit', name: 'Summit', floor: 2, capacity: 8, equipment: ['projector', 'whiteboard'], color: '#8b5cf6' },
  { id: 'lagoon', name: 'Lagoon', floor: 3, capacity: 6, equipment: ['video', 'whiteboard'], color: '#14b8a6' },
  { id: 'canyon', name: 'Canyon', floor: 3, capacity: 12, equipment: ['projector', 'video'], color: '#f97316' },
  { id: 'meadow', name: 'Meadow', floor: 4, capacity: 2, equipment: [], color: '#84cc16' },
  { id: 'aurora', name: 'Aurora', floor: 5, capacity: 20, equipment: ['projector', 'video', 'whiteboard'], color: '#ec4899' },
];
