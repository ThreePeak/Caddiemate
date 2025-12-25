import { Course, Player, ScheduledGame } from '../types/golf';

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    name: 'Pinehurst No. 2',
    location: 'Pinehurst, NC',
    holes: Array.from({ length: 18 }, (_, i) => ({
      number: i + 1,
      par: [4, 4, 3, 5, 4, 3, 4, 5, 3, 5, 4, 4, 3, 4, 4, 5, 3, 4][i],
      handicapIndex: i + 1,
      distance: 400, // Placeholder
    })),
    teeBoxes: [
      { color: 'Blue', rating: 76.5, slope: 138, holes: [] },
      { color: 'White', rating: 72.0, slope: 130, holes: [] },
      { color: 'Red', rating: 70.0, slope: 125, holes: [] },
    ]
  },
  {
    id: 'c2',
    name: 'Pebble Beach',
    location: 'Pebble Beach, CA',
    holes: Array.from({ length: 18 }, (_, i) => ({
      number: i + 1,
      par: 4, // Simplified
      handicapIndex: i + 1,
      distance: 380,
    })),
    teeBoxes: [
      { color: 'Black', rating: 75.0, slope: 145, holes: [] },
      { color: 'Gold', rating: 73.0, slope: 135, holes: [] },
    ]
  }
];

export const MOCK_PLAYERS: Player[] = [
  { id: 'p1', name: 'Tiger W.', handicap: 0.0, defaultTee: 'Black' },
  { id: 'p2', name: 'Rory M.', handicap: +2.0, defaultTee: 'Blue' },
  { id: 'p3', name: 'Phil M.', handicap: 4.5, defaultTee: 'White' },
];

export const MOCK_SCHEDULED: ScheduledGame[] = [
  {
    id: 'g1',
    courseName: 'Pinehurst No. 2',
    date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    teeTime: '08:00',
    playerIds: ['p1', 'p2']
  }
];
