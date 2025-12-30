export type TeeColor = 'Red' | 'White' | 'Blue' | 'Black' | 'Gold';

export interface Hole {
  number: number;
  par: number;
  handicapIndex: number;
  distance?: number; // legacy
  distances?: Record<string, number>; // key: tee color, value: distance
}

export interface TeeBox {
  color: TeeColor;
  rating: number;
  slope: number;
  holes: Hole[]; // Specific data for this tee if it varies significantly, otherwise course default
}

export interface Course {
  id: string;
  name: string;
  location: string;
  teeBoxes: TeeBox[];
  holes: Hole[]; // Default hole data (pars/indexes often shared across tees, but distances differ)
}

export interface Player {
  id: string;
  name: string;
  handicap: number;
  defaultTee?: TeeColor;
}

export interface HoleScore {
  holeNumber: number;
  strokes: number;
  putts: number;
  fairwayHit?: boolean; // Optional advanced stat
  gimme: boolean; // Track if the putt was a gimme
}

export interface Round {
  id: string;
  courseId: string;
  courseName: string;
  date: string; // ISO Date String
  status: 'scheduled' | 'active' | 'completed';
  players: {
    playerId: string;
    teeColor: TeeColor;
    scores: HoleScore[]; // Index 0 = Hole 1, etc.
    handicapStrokes?: number; // Calculated for the round
  }[];
  weather?: {
    temp: number;
    condition: string;
    windSpeed: number;
  };
  currentHole: number; // 1-18
  startTime?: string;
  endTime?: string;
}

// Minimal structure for the "Upcoming Games" dashboard
export interface ScheduledGame {
  id: string;
  courseName: string;
  date: string;
  teeTime: string;
  playerIds: string[];
}
