export type Color = 'white' | 'black';
export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type Square = string;

export interface Position {
  x: number;
  y: number;
}

export interface Move {
  from: Square;
  to: Square;
  promotion?: PieceType;
  san: string;
  piece: PieceType;
  color: Color;
  captured?: PieceType;
  flags: string;
}

export interface GameState {
  fen: string;
  turn: Color;
  moves: Move[];
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  isDraw: boolean;
  isGameOver: boolean;
  winner: Color | 'draw' | null;
  lastMove: Move | null;
}

export interface TimerState {
  white: number;
  black: number;
  activeColor: Color | null;
  isRunning: boolean;
}

export interface SoundState {
  enabled: boolean;
  move: HTMLAudioElement | null;
  capture: HTMLAudioElement | null;
  check: HTMLAudioElement | null;
  gameEnd: HTMLAudioElement | null;
  audioContext: AudioContext | null;
}

export type GameResult = 'white' | 'black' | 'draw' | null;

export interface PromotionModalProps {
  isOpen: boolean;
  color: Color;
  onPromote: (piece: PieceType) => void;
  onCancel: () => void;
}

export const INITIAL_TIME = 10 * 60 * 1000;
export const WARNING_TIME = 30 * 1000;
export const CRITICAL_TIME = 10 * 1000;

export function formatTime(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

export function parseTime(timeStr: string): number {
  const [minutes, seconds] = timeStr.split(':').map(Number);
  return (minutes * 60 + seconds) * 1000;
}