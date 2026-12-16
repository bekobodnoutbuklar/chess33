import { Undo2, RotateCcw, Volume2, VolumeX, Crown, Minus, HelpCircle } from 'lucide-react';

interface GameControlsProps {
  onUndo: () => void;
  onNewGame: () => void;
  onFlipBoard: () => void;
  onSoundToggle: () => boolean;
  soundEnabled: boolean;
  canUndo: boolean;
  gameOver: boolean;
  winner: 'white' | 'black' | 'draw' | null;
  isCheck: boolean;
  flipped: boolean;
}

export function GameControls({
  onUndo,
  onNewGame,
  onFlipBoard,
  onSoundToggle,
  soundEnabled,
  canUndo,
  gameOver,
  winner,
  isCheck,
  flipped: _flipped,
}: GameControlsProps) {
  const getResultText = () => {
    if (winner === 'white') return 'Oq g\'olib! 🏆';
    if (winner === 'black') return 'Qora g\'olib! 🏆';
    if (winner === 'draw') return 'Durang! 🤝';
    return '';
  };
  
  const getResultIcon = () => {
    if (winner === 'white' || winner === 'black') return <Crown className="w-6 h-6 text-ui-accent" />;
    if (winner === 'draw') return <Minus className="w-6 h-6 text-ui-muted" />;
    return null;
  };
  
  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-xs mx-auto">
      {gameOver && winner && (
        <div className="w-full bg-ui-card border border-ui-border rounded-xl p-4 text-center animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-2">
            {getResultIcon()}
          </div>
          <p className="text-lg font-semibold text-ui-text">{getResultText()}</p>
          <p className="text-sm text-ui-muted mt-1">Yangi o'yin uchun pastdagi tugmani bosing</p>
        </div>
      )}
      
      {!gameOver && isCheck && (
        <div className="w-full bg-red-500/20 border border-red-500/50 rounded-xl p-3 text-center animate-fade-in">
          <div className="flex items-center justify-center gap-2 text-red-400">
            <HelpCircle className="w-5 h-5" />
            <span className="font-semibold">SHAH!</span>
          </div>
        </div>
      )}
      
      <div className="flex items-center gap-2 w-full">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="btn-secondary flex-1 flex items-center justify-center gap-2"
          aria-label="Orqaga qaytarish"
          title="Orqaga qaytarish (Backspace)"
        >
          <Undo2 className="w-5 h-5" />
          <span>Orqaga</span>
        </button>
        
        <button
          onClick={onFlipBoard}
          className="btn-secondary flex-1 flex items-center justify-center gap-2"
          aria-label="Taxtani aylantirish"
          title="Taxtani aylantirish (F)"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Aylantirish</span>
        </button>
      </div>
      
      <div className="flex items-center gap-2 w-full">
        <button
          onClick={onSoundToggle}
          className="btn-secondary flex-1 flex items-center justify-center gap-2"
          aria-label={soundEnabled ? 'Ovozni o\'chirish' : 'Ovozni yoqish'}
          title={soundEnabled ? 'Ovozni o\'chirish (M)' : 'Ovozni yoqish (M)'}
        >
          {soundEnabled ? (
            <Volume2 className="w-5 h-5" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
          <span>{soundEnabled ? 'Ovoz: Yoq' : 'Ovoz: O\'chik'}</span>
        </button>
        
        <button
          onClick={onNewGame}
          className="btn-primary flex-1 flex items-center justify-center gap-2"
          aria-label="Yangi o'yin"
          title="Yangi o'yin (N)"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Yangi o'yin</span>
        </button>
      </div>
      
      <div className="w-full text-center text-xs text-ui-muted px-2">
        <kbd className="px-1.5 py-0.5 bg-ui-bg border border-ui-border rounded">Backspace</kbd>{' '}
        Orqaga{' '}
        |{' '}
        <kbd className="px-1.5 py-0.5 bg-ui-bg border border-ui-border rounded">F</kbd>{' '}
        Aylantirish{' '}
        |{' '}
        <kbd className="px-1.5 py-0.5 bg-ui-bg border border-ui-border rounded">M</kbd>{' '}
        Ovoz{' '}
        |{' '}
        <kbd className="px-1.5 py-0.5 bg-ui-bg border border-ui-border rounded">N</kbd>{' '}
        Yangi o'yin
      </div>
    </div>
  );
}