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
      distances: {
        'Black': [450, 480, 190, 580, 480, 210, 430, 540, 210, 560, 460, 480, 210, 450, 470, 550, 210, 460][i],
        'Blue': [400, 420, 160, 520, 440, 180, 390, 490, 170, 510, 410, 430, 170, 400, 420, 500, 180, 410][i],
        'White': [380, 400, 140, 500, 420, 160, 370, 470, 150, 490, 390, 410, 150, 380, 400, 480, 160, 390][i],
        'Red': [350, 370, 120, 480, 400, 140, 350, 450, 130, 470, 370, 390, 130, 360, 380, 460, 140, 370][i]
      }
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
      par: [4, 5, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5][i],
      handicapIndex: i + 1,
      distance: 380,
    })),
    teeBoxes: [
      { color: 'Black', rating: 75.0, slope: 145, holes: [] },
      { color: 'Blue', rating: 73.0, slope: 135, holes: [] },
      { color: 'White', rating: 71.0, slope: 130, holes: [] },
      { color: 'Red', rating: 69.0, slope: 120, holes: [] },
    ]
  },
  {
    id: 'c3',
    name: 'Augusta National',
    location: 'Augusta, GA',
    holes: Array.from({ length: 18 }, (_, i) => ({
      number: i + 1,
      par: [4, 5, 4, 3, 4, 3, 4, 5, 4, 4, 4, 3, 5, 4, 5, 3, 4, 4][i],
      handicapIndex: i + 1,
      distance: 400,
    })),
    teeBoxes: [
      { color: 'Black', rating: 76.0, slope: 140, holes: [] },
      { color: 'Blue', rating: 74.0, slope: 135, holes: [] },
      { color: 'White', rating: 72.0, slope: 130, holes: [] },
      { color: 'Red', rating: 70.0, slope: 125, holes: [] },
    ]
  }
];

export const MOCK_PLAYERS: Player[] = [
  { id: 'p1', name: 'Tiger W.', handicap: 0.0, defaultTee: 'Black' },
  { id: 'p2', name: 'Rory M.', handicap: -2.0, defaultTee: 'Blue' },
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
