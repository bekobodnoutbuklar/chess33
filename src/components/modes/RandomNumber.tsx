import { useState, useCallback } from 'react';
import { Play, RefreshCw } from 'lucide-react';
import { useHistory } from '../../hooks/useHistory';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import { ResultCard } from '../ui/ResultCard';


export function RandomNumber() {
  const { t } = useLanguage();
  const { addEntry } = useHistory();

  const [min, setMin] = useState('1');
  const [max, setMax] = useState('100');
  const [result, setResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = useCallback(() => {
    const minVal = parseInt(min, 10);
    const maxVal = parseInt(max, 10);
    if (!Number.isFinite(minVal) || !Number.isFinite(maxVal) || minVal > maxVal) return;
    setIsSpinning(true);
    setResult(null);

    let frames = 0;
    const id = setInterval(() => {
      frames++;
      if (frames >= 25) {
        clearInterval(id);
        const value = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
        setResult(String(value));
        addEntry({ mode: 'number', result: String(value), meta: { min: String(minVal), max: String(maxVal) } });
        setIsSpinning(false);
      }
    }, 40);
  }, [min, max, addEntry]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-5 md:p-7 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">{t('min')}</label>
            <input className="input w-full" type="number" value={min} onChange={(e) => setMin(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">{t('max')}</label>
            <input className="input w-full" type="number" value={max} onChange={(e) => setMax(e.target.value)} />
          </div>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handleGenerate}
            disabled={isSpinning}
            className="px-10 py-3 shadow-[0_0_30px_rgba(99,102,241,0.4)]"
          >
            {isSpinning ? (
              <RefreshCw className="w-5 h-5 animate-spin mr-2" />
            ) : (
              <Play className="w-5 h-5 mr-2" />
            )}
            {isSpinning ? 'Hisoblash...' : t('generateNumber')}
          </Button>
        </div>
      </div>

      {result && (
        <ResultCard result={result} onCopy={handleCopy} onPickAgain={handleGenerate} copied={copied} />
      )}
    </div>
  );
}

export default RandomNumber;

