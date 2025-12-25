// Simple wrapper for localStorage to handle data persistence
import { Round, Course, Player, ScheduledGame } from '../types/golf';

const STORAGE_KEYS = {
  ROUNDS: 'caddiemate_rounds',
  PLAYERS: 'caddiemate_players',
  COURSES: 'caddiemate_courses',
  SCHEDULED: 'caddiemate_scheduled',
  SETTINGS: 'caddiemate_settings',
};

export const storage = {
  // Rounds
  getRounds: (): Round[] => {
    const data = localStorage.getItem(STORAGE_KEYS.ROUNDS);
    return data ? JSON.parse(data) : [];
  },
  saveRound: (round: Round) => {
    const rounds = storage.getRounds();
    const existingIndex = rounds.findIndex((r) => r.id === round.id);
    if (existingIndex >= 0) {
      rounds[existingIndex] = round;
    } else {
      rounds.push(round);
    }
    localStorage.setItem(STORAGE_KEYS.ROUNDS, JSON.stringify(rounds));
  },
  getRound: (id: string): Round | undefined => {
    return storage.getRounds().find((r) => r.id === id);
  },

  // Players
  getPlayers: (): Player[] => {
    const data = localStorage.getItem(STORAGE_KEYS.PLAYERS);
    return data ? JSON.parse(data) : [];
  },
  savePlayer: (player: Player) => {
    const players = storage.getPlayers();
    const existingIndex = players.findIndex((p) => p.id === player.id);
    if (existingIndex >= 0) {
      players[existingIndex] = player;
    } else {
      players.push(player);
    }
    localStorage.setItem(STORAGE_KEYS.PLAYERS, JSON.stringify(players));
  },

  // Scheduled Games
  getScheduledGames: (): ScheduledGame[] => {
    const data = localStorage.getItem(STORAGE_KEYS.SCHEDULED);
    return data ? JSON.parse(data) : [];
  },
  saveScheduledGame: (game: ScheduledGame) => {
    const games = storage.getScheduledGames();
    const existingIndex = games.findIndex((g) => g.id === game.id);
    if (existingIndex >= 0) {
      games[existingIndex] = game;
    } else {
      games.push(game);
    }
    localStorage.setItem(STORAGE_KEYS.SCHEDULED, JSON.stringify(games));
  },
  
  // Settings (e.g. High Contrast Mode)
  getSettings: () => {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : { highContrast: false };
  },
  saveSettings: (settings: any) => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }
};
