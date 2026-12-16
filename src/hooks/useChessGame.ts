import { useState, useCallback, useEffect } from 'react';
import type { Square, GameState, Move, PieceType } from '../types';
import { 
  createInitialGame, 
  getGameState, 
  makeMove, 
  undoMove, 
  getValidMoves,
  squareToCoords 
} from '../utils/chess';
import { useTimer } from './useTimer';
import { createSoundState, initSounds, playSound, toggleSound } from '../utils/sound';
import { INITIAL_TIME } from '../types';

export function useChessGame() {
  const [chess] = useState(() => createInitialGame());
  const [gameState, setGameState] = useState<GameState>(() => getGameState(chess));
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [validMoves, setValidMoves] = useState<Square[]>([]);
  const [isPromoting, setIsPromoting] = useState<{ from: Square; to: Square } | null>(null);
  const [moveHistory, setMoveHistory] = useState<Move[]>([]);
  
  const timer = useTimer(INITIAL_TIME);
  const soundState = createSoundState();
  
  useEffect(() => {
    initSounds(soundState);
  }, []);
  
  const updateGameState = useCallback(() => {
    setGameState(getGameState(chess));
    setMoveHistory(chess.history({ verbose: true }).map(h => ({
      from: h.from,
      to: h.to,
      promotion: h.promotion,
      san: h.san,
      piece: h.piece as PieceType,
      color: h.color === 'w' ? 'white' : 'black',
      captured: h.captured as PieceType | undefined,
      flags: h.flags,
    })));
  }, [chess]);
  
  const handleSquareClick = useCallback((square: Square) => {
    if (gameState.isGameOver) return;
    
    const piece = chess.get(square as any);
    
    if (selectedSquare === null) {
      if (piece && piece.color === (gameState.turn === 'white' ? 'w' : 'b')) {
        setSelectedSquare(square);
        setValidMoves(getValidMoves(chess, square));
      }
    } else if (selectedSquare === square) {
      setSelectedSquare(null);
      setValidMoves([]);
    } else {
      const moves = getValidMoves(chess, selectedSquare);
      if (moves.includes(square)) {
        const movingPiece = chess.get(selectedSquare as any);
        const isPawnPromotion = movingPiece?.type === 'p' && 
          ((movingPiece.color === 'w' && square[1] === '8') ||
           (movingPiece.color === 'b' && square[1] === '1'));
        
        if (isPawnPromotion) {
          setIsPromoting({ from: selectedSquare, to: square });
          setSelectedSquare(null);
          setValidMoves([]);
        } else {
          executeMove(selectedSquare, square);
        }
      } else {
        if (piece && piece.color === (gameState.turn === 'white' ? 'w' : 'b')) {
          setSelectedSquare(square);
          setValidMoves(getValidMoves(chess, square));
        } else {
          setSelectedSquare(null);
          setValidMoves([]);
        }
      }
    }
  }, [chess, gameState.turn, gameState.isGameOver, selectedSquare]);
  
  const executeMove = useCallback((from: Square, to: Square, promotion?: PieceType) => {
    const move = makeMove(chess, from, to, promotion);
    
    if (move) {
      updateGameState();
      
      if (move.captured) {
        playSound(soundState, 'capture');
      } else {
        playSound(soundState, 'move');
      }
      
      if (chess.isCheck()) {
        playSound(soundState, 'check');
      }
      
      if (chess.isGameOver()) {
        playSound(soundState, 'gameEnd');
        timer.stopTimer();
      } else {
        const nextTurn = chess.turn() === 'w' ? 'white' : 'black';
        timer.switchTimer(nextTurn);
      }
    }
  }, [chess, updateGameState, soundState, timer]);
  
  const handlePromote = useCallback((piece: PieceType) => {
    if (isPromoting) {
      executeMove(isPromoting.from, isPromoting.to, piece);
      setIsPromoting(null);
    }
  }, [isPromoting, executeMove]);
  
  const handleUndo = useCallback(() => {
    if (moveHistory.length === 0 || gameState.isGameOver) return;
    
    const undoneMove = undoMove(chess);
    if (undoneMove) {
      updateGameState();
      const currentTurn = chess.turn() === 'w' ? 'white' : 'black';
      timer.switchTimer(currentTurn);
    }
  }, [chess, moveHistory.length, gameState.isGameOver, updateGameState, timer]);
  
  const handleNewGame = useCallback(() => {
    chess.reset();
    updateGameState();
    setSelectedSquare(null);
    setValidMoves([]);
    setIsPromoting(null);
    timer.resetTimer();
  }, [chess, updateGameState, timer]);
  
  const handleSoundToggle = useCallback(() => {
    return toggleSound(soundState);
  }, [soundState]);
  
  const getSquareColor = useCallback((square: Square) => {
    const { file, rank } = squareToCoords(square);
    return (file + rank) % 2 === 0 ? 'light' : 'dark';
  }, []);
  
  const isLastMoveSquare = useCallback((square: Square) => {
    if (!gameState.lastMove) return false;
    return gameState.lastMove.from === square || gameState.lastMove.to === square;
  }, [gameState.lastMove]);
  
  const isCheckSquare = useCallback((square: Square) => {
    if (!gameState.isCheck) return false;
    const kingSquares = chess.findPiece({ type: 'k', color: gameState.turn === 'white' ? 'w' : 'b' }) as string[];
    return kingSquares.includes(square);
  }, [chess, gameState.isCheck, gameState.turn]);
  
  return {
    gameState,
    selectedSquare,
    validMoves,
    isPromoting,
    timerState: timer.timerState,
    soundEnabled: soundState.enabled,
    handleSquareClick,
    handlePromote,
    handleUndo,
    handleNewGame,
    handleSoundToggle,
    getSquareColor,
    isLastMoveSquare,
    isCheckSquare,
    startTimer: timer.startTimer,
    timerRef: timer,
  };
}