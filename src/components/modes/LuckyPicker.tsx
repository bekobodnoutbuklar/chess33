import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Star, Gift, RefreshCw } from 'lucide-react';
import { useChoices } from '../../hooks/useChoices';
import { useHistory } from '../../hooks/useHistory';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import type { Choice } from '../../types';

const CONFETTI = ['🎉', '✨', '🌟', '💫', '🎊', '🥳', '🍀', '💎'];


export function LuckyPicker() {
  const { t } = useLanguage();
  const { choices, pickRandom, hasChoices } = useChoices();
  const { addEntry } = useHistory();

  const [winner, setWinner] = useState<Choice | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [confetti, setConfetti] = useState<{ x: number; y: number; emoji: string }[]>([]);
  const rafRef = useRef<number | null>(null);

  const handlePick = useCallback(() => {
    if (!hasChoices) return;
    setSpinning(true);
    setWinner(null);
    setConfetti([]);

    let frames = 0;
    rafRef.current = window.requestAnimationFrame(function spin() {
      frames++;
      if (frames < 20) {
        rafRef.current = window.requestAnimationFrame(spin);
      } else {
        const w = pickRandom();
        if (w) {
          setWinner(w);
          addEntry({ mode: 'lucky', result: w.text, choices });
          setSpinning(false);
          const particles: { x: number; y: number; emoji: string }[] = [];
          for (let i = 0; i < 20; i++) {
            particles.push({
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50,
              emoji: CONFETTI[Math.floor(Math.random() * CONFETTI.length)],
            });
          }
          setConfetti(particles);
        }
        rafRef.current = null;
      }
    });
  }, [hasChoices, pickRandom, choices, addEntry]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-accent/10 p-5 md:p-7 shadow-sm shadow-primary/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-32 h-32 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[320px]">
          <Star className="w-10 h-10 text-accent mb-4 animate-pulse" />
          <p className="text-sm font-medium text-muted-foreground mb-6">{t('luckyPicker')}</p>

          {spinning ? (
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-[0_0_40px_rgba(168,85,247,0.6)]"
            >
              <Play className="w-6 h-6 ml-1" />
            </motion.div>
          ) : winner ? (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <span className="text-6xl">🏆</span>
              <div className="text-center">
                <span className="block text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {t('pickWinner')}
                </span>
                <h2 className="mt-1 text-4xl font-bold text-foreground italic">{winner.text}</h2>
              </div>
              <Gift className="w-10 h-10 text-accent animate-pulse" />
            </motion.div>
          ) : (
            <div className="text-center opacity-50">
              <span className="text-4xl">🎲</span>
              <p className="mt-2 text-sm text-muted-foreground">{t('enterChoices')}</p>
            </div>
          )}

          {confetti.length > 0 && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {confetti.map((p, i) => (
                <motion.span
                  key={i}
                  initial={{ x: p.x, y: p.y, opacity: 1, rotate: 0, scale: 1 }}
                  animate={{
                    x: p.x * 4 + (Math.random() - 0.5) * 40,
                    y: p.y * 4 - 60,
                    opacity: 0,
                    rotate: 360,
                    scale: 0,
                  }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="text-2xl"
                >
                  {p.emoji}
                </motion.span>
              ))}
            </div>
          )}
        </div>
      </div>

      {hasChoices && !spinning && !winner && (
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handlePick}
            className="px-10 py-3 shadow-[0_0_40px_rgba(168,85,247,0.5)] flex items-center gap-2"
          >
            <Star className="w-5 h-5 mr-2" /> {t('pickWinner')}
          </Button>
        </div>
      )}

      {winner && (
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" onClick={() => { setWinner(null); handlePick(); }}>
            <RefreshCw className="w-4 h-4 mr-2" /> Qayta tanlash
          </Button>
        </div>
      )}

      {!hasChoices && (
        <p className="text-center text-sm text-muted-foreground">{t('enterChoices')}</p>
      )}
    </div>
  );
}

export default LuckyPicker;

