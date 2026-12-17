export type Lang = 'uz' | 'en' | 'ru';
export type Theme = 'light' | 'dark';
export type Mode = 'choice' | 'wheel' | 'number' | 'yesno' | 'team' | 'lucky' | 'history';

export interface Choice {
  id: string;
  text: string;
}

export interface HistoryEntry {
  id: string;
  mode: Mode;
  result: string;
  timestamp: number;
  choices?: Choice[];
  meta?: Record<string, string>;
}

export interface TranslationKeys {
  appTitle: string;
  addChoice: string;
  placeholder: string;
  randomPick: string;
  result: string;
  copyResult: string;
  pickAgain: string;
  shuffle: string;
  clearAll: string;
  delete: string;
  edit: string;
  history: string;
  noHistory: string;
  clearHistory: string;
  randomWheel: string;
  randomNumber: string;
  yesNo: string;
  teamGenerator: string;
  luckyPicker: string;
  darkMode: string;
  lightMode: string;
  language: string;
  uzbek: string;
  english: string;
  russian: string;
  enterChoices: string;
  atLeastTwo: string;
  pickOne: string;
  teams: string;
  participants: string;
  numTeams: string;
  generateTeams: string;
  min: string;
  max: string;
  generateNumber: string;
  yes: string;
  no: string;
  spin: string;
  pickWinner: string;
  historyEmpty: string;
  added: string;
  deleted: string;
  updated: string;
  settings: string;
  theme: string;
}
