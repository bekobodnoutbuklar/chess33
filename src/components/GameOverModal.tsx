import { useEffect, useRef } from 'react';
import { RotateCcw, Crown, Minus, X } from 'lucide-react';

interface GameOverModalProps {
  isOpen: boolean;
  winner: 'white' | 'black' | 'draw' | null;
  whiteTime: number;
  blackTime: number;
  onNewGame: () => void;
  onClose: () => void;
}

export function GameOverModal({ isOpen, winner, whiteTime, blackTime, onNewGame, onClose }: GameOverModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const newGameButtonRef = useRef<HTMLButtonElement>(null);
  
  useEffect(() => {
    if (isOpen) {
      newGameButtonRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'Escape') {
        onClose();
      }
      
      if (e.key === 'Enter' || e.key === ' ') {
        onNewGame();
      }
      
      if (e.key === 'n' || e.key === 'N') {
        onNewGame();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onNewGame, onClose]);
  
  if (!isOpen || !winner) return null;
  
  const isDraw = winner === 'draw';
  const winnerText = isDraw ? 'Durang!' : `${winner === 'white' ? 'Oq' : 'Qora'} g'olib!`;
  const winnerIcon = isDraw ? <Minus className="w-12 h-12 text-ui-muted" /> : <Crown className="w-12 h-12 text-ui-accent" />;
  const reasonText = isDraw 
    ? 'O\'yin durang bilan tugadi' 
    : `${winner === 'white' ? 'Oq' : 'Qora'} o'yinchi g'olib bo'ldi`;
  
  const formatTime = (ms: number): string => {
    const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  return (
    <div 
      className="game-over-modal" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="game-over-title"
      onClick={onClose}
    >
      <div 
        ref={modalRef}
        className="game-over-content text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          {winnerIcon}
        </div>
        
        <h2 id="game-over-title" className="text-2xl font-bold text-ui-text mb-2">
          {winnerText}
        </h2>
        
        <p className="text-ui-muted mb-6">{reasonText}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-ui-bg rounded-xl border border-ui-border">
          <div>
            <p className="text-xs text-ui-muted uppercase tracking-wider mb-1">Oq vaqti</p>
            <p className="text-xl font-mono font-semibold text-ui-text tabular-nums">
              {formatTime(whiteTime)}
            </p>
          </div>
          <div>
            <p className="text-xs text-ui-muted uppercase tracking-wider mb-1">Qora vaqti</p>
            <p className="text-xl font-mono font-semibold text-ui-text tabular-nums">
              {formatTime(blackTime)}
            </p>
          </div>
        </div>
        
        <div className="flex flex-col gap-3">
          <button
            ref={newGameButtonRef}
            onClick={onNewGame}
            className="btn-primary text-lg py-3"
          >
            <RotateCcw className="w-5 h-5 inline mr-2" />
            Yangi o'yin boshlash
          </button>
          
          <button
            onClick={onClose}
            className="btn-secondary"
          >
            <X className="w-5 h-5 inline mr-2" />
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}