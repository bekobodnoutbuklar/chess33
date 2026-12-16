import { useState, useEffect, useCallback, useRef } from 'react';
import type { Square } from './types';
import { ChessBoard } from './components/ChessBoard';
import { SideTimer } from './components/Timer';
import { GameControls } from './components/GameControls';
import { PromotionModal } from './components/PromotionModal';
import { GameOverModal } from './components/GameOverModal';
import { useChessGame } from './hooks/useChessGame';

function App() {
  const {
    gameState,
    selectedSquare,
    validMoves,
    isPromoting,
    timerState,
    soundEnabled,
    handleSquareClick,
    handlePromote,
    handleUndo,
    handleNewGame,
    handleSoundToggle,
    getSquareColor,
    isLastMoveSquare,
    isCheckSquare,
    startTimer,
    timerRef,
  } = useChessGame();
  
  const [flipped, setFlipped] = useState(false);
  const [showGameOver, setShowGameOver] = useState(false);
  const gameOverHandled = useRef(false);
  
  const handleSquareDragStart = useCallback((_square: Square, _event: React.DragEvent) => {
    // Drag start handled in ChessBoard
  }, []);
  
  const handleSquareDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
  }, []);
  
  const handleSquareDrop = useCallback((_square: Square, _event: React.DragEvent) => {
    // Drop handled in ChessBoard
  }, []);
  
  const handleSquareTouchStart = useCallback((_square: Square, _event: React.TouchEvent) => {
    // Touch start handled in ChessBoard
  }, []);
  
  const handleSquareTouchMove = useCallback((_event: React.TouchEvent) => {
    // Touch move handled in ChessBoard
  }, []);
  
  const handleSquareTouchEnd = useCallback((square: Square, event: React.TouchEvent) => {
    event.preventDefault();
    handleSquareClick(square);
  }, [handleSquareClick]);
  
  const handleFlipBoard = useCallback(() => {
    setFlipped(prev => !prev);
  }, []);
  
  const handlePromoteCancel = useCallback(() => {
    // The modal will close automatically when isPromoting becomes null
  }, []);
  
  // Check for game over
  useEffect(() => {
    if (gameState.isGameOver && !gameOverHandled.current) {
      gameOverHandled.current = true;
      timerRef.stopTimer();
      setShowGameOver(true);
    } else if (!gameState.isGameOver) {
      gameOverHandled.current = false;
      setShowGameOver(false);
    }
  }, [gameState.isGameOver, timerRef]);
  
  // Auto-start timer on first move
  useEffect(() => {
    if (gameState.moves.length === 1 && !timerState.isRunning) {
      startTimer(gameState.turn === 'white' ? 'black' : 'white');
    }
  }, [gameState.moves.length, timerState.isRunning, gameState.turn, startTimer]);
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.key) {
        case 'Backspace':
          e.preventDefault();
          handleUndo();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          handleFlipBoard();
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          handleSoundToggle();
          break;
        case 'n':
        case 'N':
          e.preventDefault();
          handleNewGame();
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleFlipBoard, handleSoundToggle, handleNewGame]);
  
  // Prevent context menu on board
  useEffect(() => {
    const preventContextMenu = (e: MouseEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('.board-square')) {
        e.preventDefault();
      }
    };
    
    document.addEventListener('contextmenu', preventContextMenu);
    return () => document.removeEventListener('contextmenu', preventContextMenu);
  }, []);
  
  return (
    <div className="h-screen w-full flex flex-col bg-ui-bg overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between p-3 md:p-4 bg-ui-card border-b border-ui-border shrink-0">
        <h1 className="text-xl md:text-2xl font-bold text-ui-text tracking-tight">
          ♟ Shaxmat
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-xs text-ui-muted hidden sm:block">
            {gameState.turn === 'white' ? 'Oq' : 'Qora'} navbati
          </span>
          <div className={`w-3 h-3 rounded-full ${gameState.turn === 'white' ? 'bg-white border border-ui-border' : 'bg-black'} animate-pulse`} />
        </div>
      </header>
      
      {/* Main Game Area */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center gap-4 p-3 md:p-4 overflow-hidden min-h-0">
        {/* Side Timer Panel (Desktop) */}
        <aside className="hidden md:block w-48 flex-shrink-0">
          <SideTimer
            whiteTime={timerState.white}
            blackTime={timerState.black}
            activeColor={timerState.activeColor}
            isRunning={timerState.isRunning}
            flipped={flipped}
            whiteName="Oq"
            blackName="Qora"
          />
        </aside>
        
        {/* Board Area */}
        <div className="flex-1 flex flex-col items-center justify-center min-w-0">
          <ChessBoard
            gameState={gameState}
            selectedSquare={selectedSquare}
            validMoves={validMoves}
            isPromoting={isPromoting}
            onSquareClick={handleSquareClick}
            onSquareDragStart={handleSquareDragStart}
            onSquareDragOver={handleSquareDragOver}
            onSquareDrop={handleSquareDrop}
            onSquareTouchStart={handleSquareTouchStart}
            onSquareTouchMove={handleSquareTouchMove}
            onSquareTouchEnd={handleSquareTouchEnd}
            getSquareColor={getSquareColor}
            isLastMoveSquare={isLastMoveSquare}
            isCheckSquare={isCheckSquare}
            flipped={flipped}
          />
          
          {/* Mobile Timer Display */}
          <div className="md:hidden w-full max-w-xs mt-3">
            <SideTimer
              whiteTime={timerState.white}
              blackTime={timerState.black}
              activeColor={timerState.activeColor}
              isRunning={timerState.isRunning}
              flipped={flipped}
              whiteName="Oq"
              blackName="Qora"
            />
          </div>
        </div>
        
        {/* Controls Panel */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <GameControls
            onUndo={handleUndo}
            onNewGame={handleNewGame}
            onFlipBoard={handleFlipBoard}
            onSoundToggle={handleSoundToggle}
            soundEnabled={soundEnabled}
            canUndo={gameState.moves.length > 0 && !gameState.isGameOver}
            gameOver={gameState.isGameOver}
            winner={gameState.winner}
            isCheck={gameState.isCheck}
            flipped={flipped}
          />
        </aside>
      </main>
      
      {/* Promotion Modal */}
      <PromotionModal
        isOpen={!!isPromoting}
        color={isPromoting ? (gameState.turn === 'white' ? 'white' : 'black') : 'white'}
        onPromote={handlePromote}
        onCancel={handlePromoteCancel}
      />
      
      {/* Game Over Modal */}
      <GameOverModal
        isOpen={showGameOver}
        winner={gameState.winner}
        whiteTime={timerState.white}
        blackTime={timerState.black}
        onNewGame={handleNewGame}
        onClose={() => setShowGameOver(false)}
      />
    </div>
  );
}

export default App;