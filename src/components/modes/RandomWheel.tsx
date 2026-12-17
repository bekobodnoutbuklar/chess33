import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { Play, RefreshCw } from 'lucide-react';
import { useChoices } from '../../hooks/useChoices';
import { useHistory } from '../../hooks/useHistory';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import type { Choice } from '../../types';

const SEGMENT_COLORS = [
  '#6366f1', '#a855f7', '#22d3ee', '#f472b6', '#fbbf24',
  '#34d399', '#fb7185', '#818cf8', '#f59e0b', '#06b6d4',
];


export function RandomWheel() {
  const { t } = useLanguage();
  const { choices, hasChoices } = useChoices();
  const { addEntry } = useHistory();

  const [winner, setWinner] = useState<Choice | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotation = useMotionValue(0);

  const drawWheel = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const size = Math.min(canvas.clientWidth, canvas.clientHeight);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const N = choices.length;
    if (N === 0) return;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 24;
    const slice = (2 * Math.PI) / N;

    for (let i = 0; i < N; i++) {
      const startAngle = -Math.PI / 2 + i * slice;
      const endAngle = startAngle + slice;
      const midAngle = startAngle + slice / 2;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = SEGMENT_COLORS[i % SEGMENT_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(midAngle);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const textRadius = radius * 0.62;
      const readable = midAngle > Math.PI / 2 && midAngle < (3 * Math.PI) / 2;
      if (readable) {
        ctx.rotate(Math.PI);
        ctx.translate(-textRadius, 0);
      } else {
        ctx.translate(textRadius, 0);
      }
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Inter, system-ui, sans-serif';
      ctx.fillText(choices[i].text, 0, 0);
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, 2 * Math.PI);
    ctx.fillStyle = '#6366f1';
    ctx.fill();
  }, [choices]);

  useEffect(() => {
    drawWheel();
  }, [drawWheel]);

  const handleSpin = useCallback(() => {
    if (!hasChoices || spinning) return;
    const N = choices.length;
    const slice = 360 / N;
    const winnerIndex = Math.floor(Math.random() * N);
    const r = winnerIndex * slice + Math.random() * slice;
    const R = (360 - r) % 360;
    const extra = 6 + Math.floor(Math.random() * 3);
    const target = rotation.get() + extra * 360 + R;
    const winnerChoice = choices[winnerIndex];

    setWinner(winnerChoice);
    setSpinning(true);
    animate(rotation, target, {
      type: 'spring',
      stiffness: 180,
      damping: 32,
      restDelta: 0.5,
    });
    setTimeout(() => {
      setSpinning(false);
      addEntry({ mode: 'wheel', result: winnerChoice.text, choices });
    }, 1100);
  }, [hasChoices, spinning, choices, rotation, addEntry]);

  const handleCopy = async () => {
    if (!winner) return;
    await navigator.clipboard.writeText(winner.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-5 md:p-7 shadow-sm text-center">
        <p className="text-sm font-medium text-muted-foreground mb-4">{t('randomWheel')}</p>
        <div className="relative mx-auto max-w-[520px] aspect-square">
          <motion.div className="w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white/40 dark:border-black/20" style={{ rotate: rotation }}>
            <canvas ref={canvasRef} className="w-full h-full block" />
          </motion.div>
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white shadow-[0_0_30px_rgba(239,68,68,0.5)]">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m-9.303 3.376c-.866 1.562-.7 3.66.7 4.875m13.603-4.875c.866-1.562.7-3.66-.7-4.875m.7 4.875a3.375 3.375 0 11-6.75 0 3.375 3.375 0 006.75 0zM9 12a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
          </div>
        </div>
        {winner && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t('pickWinner')}
            </span>
            <h2 className="mt-1 text-3xl font-bold text-foreground italic">{winner.text}</h2>
          </motion.div>
        )}
      </div>

      <div className="flex items-center justify-center gap-3">
        <Button
          variant="primary"
          size="lg"
          onClick={handleSpin}
          disabled={spinning || !hasChoices}
          className="px-10 py-3 shadow-[0_0_30px_rgba(99,102,241,0.4)]"
        >
          {spinning ? (
            <RefreshCw className="w-5 h-5 animate-spin mr-2" />
          ) : (
            <Play className="w-5 h-5 mr-2" />
          )}
          {spinning ? 'Aylanmoqda...' : t('spin')}
        </Button>
        <Button variant="outline" onClick={handleCopy} disabled={!winner}>
          {copied ? 'Nusxalandi!' : 'Nusxalash'}
        </Button>
      </div>

      {!hasChoices && (
        <p className="text-center text-sm text-muted-foreground">{t('enterChoices')}</p>
      )}
    </div>
  );
}

export default RandomWheel;

