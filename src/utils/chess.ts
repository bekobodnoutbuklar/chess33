import { Chess } from 'chess.js';
import type { Move, GameState, Color, PieceType, Square } from '../types';

const PIECE_SYMBOLS: Record<PieceType, { white: string; black: string }> = {
  p: { white: '♙', black: '♟' },
  n: { white: '♘', black: '♞' },
  b: { white: '♗', black: '♝' },
  r: { white: '♖', black: '♜' },
  q: { white: '♕', black: '♛' },
  k: { white: '♔', black: '♚' },
};

export function createInitialGame(): Chess {
  return new Chess();
}

function chessColorToAppColor(color: 'w' | 'b'): Color {
  return color === 'w' ? 'white' : 'black';
}

export function getGameState(chess: Chess): GameState {
  const history = chess.history({ verbose: true });
  const lastMove = history[history.length - 1] || null;
  
  return {
    fen: chess.fen(),
    turn: chessColorToAppColor(chess.turn()),
    moves: history.map(h => ({
      from: h.from,
      to: h.to,
      promotion: h.promotion,
      san: h.san,
      piece: h.piece as PieceType,
      color: chessColorToAppColor(h.color),
      captured: h.captured as PieceType | undefined,
      flags: h.flags,
    })),
    isCheck: chess.isCheck(),
    isCheckmate: chess.isCheckmate(),
    isStalemate: chess.isStalemate(),
    isDraw: chess.isDraw(),
    isGameOver: chess.isGameOver(),
    winner: getWinner(chess),
    lastMove: lastMove ? {
      from: lastMove.from,
      to: lastMove.to,
      promotion: lastMove.promotion,
      san: lastMove.san,
      piece: lastMove.piece as PieceType,
      color: chessColorToAppColor(lastMove.color),
      captured: lastMove.captured as PieceType | undefined,
      flags: lastMove.flags,
    } : null,
  };
}

function getWinner(chess: Chess): Color | 'draw' | null {
  if (chess.isCheckmate()) {
    return chessColorToAppColor(chess.turn() === 'w' ? 'b' : 'w');
  }
  if (chess.isDraw() || chess.isStalemate()) {
    return 'draw';
  }
  return null;
}

export function makeMove(chess: Chess, from: Square, to: Square, promotion?: PieceType): Move | null {
  try {
    const move = chess.move({
      from,
      to,
      promotion: promotion || 'q',
    });
    
    if (!move) return null;
    
    return {
      from: move.from,
      to: move.to,
      promotion: move.promotion,
      san: move.san,
      piece: move.piece as PieceType,
      color: chessColorToAppColor(move.color),
      captured: move.captured as PieceType | undefined,
      flags: move.flags,
    };
  } catch {
    return null;
  }
}

export function undoMove(chess: Chess): Move | null {
  const move = chess.undo();
  if (!move) return null;
  
  return {
    from: move.from,
    to: move.to,
    promotion: move.promotion,
    san: move.san,
    piece: move.piece as PieceType,
    color: chessColorToAppColor(move.color),
    captured: move.captured as PieceType | undefined,
    flags: move.flags,
  };
}

export function getValidMoves(chess: Chess, square: Square): Square[] {
  const moves = chess.moves({ square, verbose: true }) as any[];
  return moves.map(m => m.to as Square);
}

export function getPieceSymbol(piece: PieceType, color: Color): string {
  return PIECE_SYMBOLS[piece][color];
}

export function getPieceImagePath(piece: PieceType, color: Color): string {
  const colorStr = color === 'white' ? 'w' : 'b';
  const pieceStr = piece.toUpperCase();
  return `/pieces/${colorStr}${pieceStr}.svg`;
}

export function squareToCoords(square: Square): { file: number; rank: number } {
  const file = square.charCodeAt(0) - 97;
  const rank = 8 - parseInt(square[1]);
  return { file, rank };
}

export function coordsToSquare(file: number, rank: number): Square {
  return String.fromCharCode(97 + file) + (8 - rank);
}

export function isLightSquare(file: number, rank: number): boolean {
  return (file + rank) % 2 === 0;
}