import { useRef, useEffect, useCallback, useState } from 'react';
import type { Square } from '../types';
import { getPieceImagePath } from '../utils/chess';

interface ChessBoardProps {
  gameState: any;
  selectedSquare: Square | null;
  validMoves: Square[];
  isPromoting: { from: Square; to: Square } | null;
  onSquareClick: (square: Square) => void;
  onSquareDragStart: (square: Square, event: React.DragEvent) => void;
  onSquareDragOver: (event: React.DragEvent) => void;
  onSquareDrop: (square: Square, event: React.DragEvent) => void;
  onSquareTouchStart: (square: Square, event: React.TouchEvent) => void;
  onSquareTouchMove: (event: React.TouchEvent) => void;
  onSquareTouchEnd: (square: Square, event: React.TouchEvent) => void;
  getSquareColor: (square: Square) => 'light' | 'dark';
  isLastMoveSquare: (square: Square) => boolean;
  isCheckSquare: (square: Square) => boolean;
  flipped: boolean;
}

export function ChessBoard({
  gameState,
  selectedSquare: _selectedSquare,
  validMoves,
  isPromoting,
  onSquareClick,
  onSquareDragStart,
  onSquareDragOver,
  onSquareDrop,
  onSquareTouchStart,
  onSquareTouchMove,
  onSquareTouchEnd,
  getSquareColor,
  isLastMoveSquare,
  isCheckSquare,
  flipped,
}: ChessBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [draggedPiece, setDraggedPiece] = useState<{ square: Square; piece: any } | null>(null);
  const [dragOverSquare, setDragOverSquare] = useState<Square | null>(null);
  const [touchPosition, setTouchPosition] = useState<{ x: number; y: number } | null>(null);
  
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = [8, 7, 6, 5, 4, 3, 2, 1];
  
  const displayFiles = flipped ? [...files].reverse() : files;
  const displayRanks = flipped ? [...ranks].reverse() : ranks;
  
  const getSquare = useCallback((file: string, rank: number): Square => {
    return `${file}${rank}`;
  }, []);
  
  const getPieceAt = useCallback((square: Square) => {
    return gameState.chess?.get(square) || null;
  }, [gameState]);
  
  useEffect(() => {
    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      e.dataTransfer!.dropEffect = 'move';
    };
    
    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
    };
    
    document.addEventListener('dragover', handleDragOver);
    document.addEventListener('drop', handleDrop);
    
    return () => {
      document.removeEventListener('dragover', handleDragOver);
      document.removeEventListener('drop', handleDrop);
    };
  }, []);
  
  const handleDragStart = useCallback((square: Square, e: React.DragEvent) => {
    const piece = getPieceAt(square);
    if (!piece || piece.color !== (gameState.turn === 'white' ? 'w' : 'b')) {
      e.preventDefault();
      return;
    }
    
    setDraggedPiece({ square, piece });
    setDragOverSquare(square);
    onSquareDragStart(square, e);
    
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', square);
  }, [gameState.turn, getPieceAt, onSquareDragStart]);
  
  const handleDragOverSquare = useCallback((square: Square, e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'move';
    setDragOverSquare(square);
    onSquareDragOver(e);
  }, [onSquareDragOver]);
  
  const handleDragLeave = useCallback(() => {
    setDragOverSquare(null);
  }, []);
  
  const handleDrop = useCallback((square: Square, e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    if (data && data !== square) {
      onSquareDrop(square, e);
    }
    setDraggedPiece(null);
    setDragOverSquare(null);
  }, [onSquareDrop]);
  
  const handleTouchStart = useCallback((square: Square, e: React.TouchEvent) => {
    const piece = getPieceAt(square);
    if (!piece || piece.color !== (gameState.turn === 'white' ? 'w' : 'b')) return;
    
    const touch = e.touches[0];
    setTouchPosition({ x: touch.clientX, y: touch.clientY });
    setDraggedPiece({ square, piece });
    onSquareTouchStart(square, e);
  }, [gameState.turn, getPieceAt, onSquareTouchStart]);
  
  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!touchPosition || !draggedPiece) return;
    
    const touch = e.touches[0];
    setTouchPosition({ x: touch.clientX, y: touch.clientY });
    
    if (boardRef.current) {
      const rect = boardRef.current.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      const squareSize = rect.width / 8;
      const file = Math.floor(x / squareSize);
      const rank = Math.floor(y / squareSize);
      
      if (file >= 0 && file < 8 && rank >= 0 && rank < 8) {
        const displayFile = flipped ? 7 - file : file;
        const displayRank = flipped ? rank : 7 - rank;
        const square = `${files[displayFile]}${ranks[displayRank]}`;
        setDragOverSquare(square);
      }
    }
    
    onSquareTouchMove(e);
  }, [touchPosition, draggedPiece, flipped, onSquareTouchMove]);
  
  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!draggedPiece || !dragOverSquare || dragOverSquare === draggedPiece.square) {
      setDraggedPiece(null);
      setDragOverSquare(null);
      setTouchPosition(null);
      return;
    }
    
    onSquareTouchEnd(dragOverSquare, e);
    setDraggedPiece(null);
    setDragOverSquare(null);
    setTouchPosition(null);
  }, [draggedPiece, dragOverSquare, onSquareTouchEnd]);
  
  return (
    <div
      ref={boardRef}
      className="relative w-full aspect-square max-w-[95vw] max-h-[95vh] mx-auto"
      style={{ touchAction: 'manipulation' }}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8">
        {displayRanks.map((rank, _rankIndex) => {
          return displayFiles.map((file, _fileIndex) => {
            const square = getSquare(file, rank);
            const color = getSquareColor(square);
            const isLastMove = isLastMoveSquare(square);
            const isCheck = isCheckSquare(square);
            const isValidMove = validMoves.includes(square);
            const isDragOver = dragOverSquare === square && draggedPiece?.square !== square;
            const piece = getPieceAt(square);
            const isDragged = draggedPiece?.square === square;
            const isPromotingSquare = isPromoting && (isPromoting.from === square || isPromoting.to === square);
            
            const targetPiece = getPieceAt(square);
            const isCapture = isValidMove && targetPiece && targetPiece.color !== (gameState.turn === 'white' ? 'w' : 'b');
            
            return (
              <div
                key={square}
                className={`
                  board-square ${color} ${isLastMove ? 'last-move' : ''} 
                  ${isCheck ? 'check' : ''} ${isValidMove ? 'valid-move' : ''}
                  ${isCapture ? 'capture' : ''} ${isDragOver ? 'drag-over' : ''}
                `}
                onClick={() => onSquareClick(square)}
                onDragStart={(e) => handleDragStart(square, e)}
                onDragOver={(e) => handleDragOverSquare(square, e)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(square, e)}
                onTouchStart={(e) => handleTouchStart(square, e)}
              >
                {piece && !isDragged && !isPromotingSquare && (
                  <img
                    src={getPieceImagePath(piece.type as any, piece.color === 'w' ? 'white' : 'black')}
                    alt={`${piece.color} ${piece.type}`}
                    className="piece"
                    draggable={false}
                  />
                )}
                
                {isValidMove && !piece && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[24px] h-[24px] rounded-full bg-ui-accent/40" />
                  </div>
                )}
                
                {isValidMove && piece && piece.color !== (gameState.turn === 'white' ? 'w' : 'b') && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[40px] h-[40px] rounded-full border-2 border-ui-accent" />
                  </div>
                )}
              </div>
            );
          });
        })}
      </div>
      
      {draggedPiece && touchPosition && (
        <img
          src={getPieceImagePath(draggedPiece.piece.type as any, draggedPiece.piece.color === 'w' ? 'white' : 'black')}
          alt=""
          className="piece moving pointer-events-none z-50"
          style={{
            position: 'fixed',
            left: touchPosition.x,
            top: touchPosition.y,
            width: '60px',
            height: '60px',
            transform: 'translate(-50%, -50%) scale(1.1)',
            pointerEvents: 'none',
            zIndex: 9999,
          }}
          draggable={false}
        />
      )}
      
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 pointer-events-none">
        {displayRanks.map((rank, _rankIndex) => {
          return displayFiles.map((file, _fileIndex) => {
            const displayFileIndex = flipped ? 7 - _fileIndex : _fileIndex;
            const isFileLabel = _rankIndex === (flipped ? 0 : 7);
            const isRankLabel = displayFileIndex === 0;
            
            return (
              <div key={`label-${file}-${rank}`} className="relative w-full h-full">
                {isFileLabel && (
                  <div className="absolute bottom-1 right-1 text-xs text-ui-muted font-medium">
                    {file}
                  </div>
                )}
                {isRankLabel && (
                  <div className="absolute top-1 left-1 text-xs text-ui-muted font-medium">
                    {rank}
                  </div>
                )}
              </div>
            );
          });
        })}
      </div>
    </div>
  );
}