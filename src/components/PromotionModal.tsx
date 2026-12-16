import { useEffect, useRef } from 'react';
import type { PieceType } from '../types';

interface PromotionModalProps {
  isOpen: boolean;
  color: 'white' | 'black';
  onPromote: (piece: PieceType) => void;
  onCancel: () => void;
}

const PROMOTION_PIECES: PieceType[] = ['q', 'r', 'b', 'n'];

const PIECE_NAMES: Record<PieceType, string> = {
  q: 'Vazir',
  r: 'Ruh',
  b: 'Fil',
  n: 'Ot',
  p: 'Piyoda',
  k: 'Shoh',
};

const PIECE_SYMBOLS: Record<PieceType, { white: string; black: string }> = {
  p: { white: '♙', black: '♟' },
  n: { white: '♘', black: '♞' },
  b: { white: '♗', black: '♝' },
  r: { white: '♖', black: '♜' },
  q: { white: '♕', black: '♛' },
  k: { white: '♔', black: '♚' },
};

export function PromotionModal({ isOpen, color, onPromote, onCancel }: PromotionModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const firstButtonRef = useRef<HTMLButtonElement>(null);
  
  useEffect(() => {
    if (isOpen) {
      firstButtonRef.current?.focus();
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
        onCancel();
      }
      
      const pieceMap: Record<string, PieceType> = {
        '1': 'q',
        '2': 'r',
        '3': 'b',
        '4': 'n',
        'q': 'q',
        'r': 'r',
        'b': 'b',
        'n': 'n',
        'Q': 'q',
        'R': 'r',
        'B': 'b',
        'N': 'n',
      };
      
      if (pieceMap[e.key]) {
        onPromote(pieceMap[e.key]);
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onPromote, onCancel]);
  
  if (!isOpen) return null;
  
  return (
    <div 
      className="game-over-modal" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="promotion-title"
      onClick={onCancel}
    >
      <div 
        ref={modalRef}
        className="game-over-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="promotion-title" className="text-xl font-semibold text-ui-text mb-4 text-center">
          Piyodani almashtirish
        </h2>
        <p className="text-ui-muted text-center mb-6">
          {color === 'white' ? 'Oq' : 'Qora'} piyoda oxirgi qatorga yetdi. Qaysi donaga aylantirmoqchisiz?
        </p>
        <div className="flex gap-3 justify-center" role="group" aria-labelledby="promotion-title">
          {PROMOTION_PIECES.map((piece) => (
            <button
              key={piece}
              ref={piece === 'q' ? firstButtonRef : undefined}
              onClick={() => onPromote(piece)}
              className="btn-secondary aspect-square w-16 h-16 flex flex-col items-center justify-center gap-1 p-0 hover:scale-105 transition-transform"
              aria-label={`${PIECE_NAMES[piece]} (${piece.toUpperCase()})`}
            >
              <span className="text-4xl" aria-hidden="true">
                {PIECE_SYMBOLS[piece][color]}
              </span>
              <span className="text-xs font-medium text-ui-text">{PIECE_NAMES[piece]}</span>
            </button>
          ))}
        </div>
        <button
          onClick={onCancel}
          className="btn-secondary w-full mt-4"
        >
          Bekor qilish (Esc)
        </button>
      </div>
    </div>
  );
}