import { useState, useCallback } from 'react';
import { Play, RefreshCw } from 'lucide-react';
import { useHistory } from '../../hooks/useHistory';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import { ResultCard } from '../ui/ResultCard';


export function YesNo() {
  const { t } = useLanguage();
  const { addEntry } = useHistory();

  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<'yes' | 'no' | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePick = useCallback(() => {
    setIsSpinning(true);
    setResult(null);
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setResult(Math.random() < 0.5 ? 'yes' : 'no');
      if (count >= 12) {
        clearInterval(interval);
        const r = Math.random() < 0.5 ? 'yes' : 'no';
        setResult(r);
        const text = r === 'yes' ? t('yes') : t('no');
        addEntry({ mode: 'yesno', result: text, meta: { question } });
        setIsSpinning(false);
      }
    }, 50);
  }, [question, addEntry, t]);

  const handleCopy = async () => {
    if (!result) return;
    const text = result === 'yes' ? t('yes') : t('no');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-5 md:p-7 shadow-sm">
        <div className="flex gap-2">
          <input
            className="input flex-1"
            placeholder="Savolingizni yozing (ixtiyoriy)"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <Button
            variant="primary"
            size="lg"
            onClick={handlePick}
            disabled={isSpinning}
            className="px-10 py-3 shadow-[0_0_30px_rgba(99,102,241,0.4)]"
          >
            {isSpinning ? (
              <RefreshCw className="w-5 h-5 animate-spin mr-2" />
            ) : (
              <Play className="w-5 h-5 mr-2" />
            )}
            {isSpinning ? 'Tanlanmoqda...' : 'Tanlash'}
          </Button>
        </div>
      </div>

      {result && (
        <ResultCard
          result={result === 'yes' ? t('yes') : t('no')}
          onCopy={handleCopy}
          onPickAgain={handlePick}
          copied={copied}
        />
      )}
    </div>
  );
}

export default YesNo;

