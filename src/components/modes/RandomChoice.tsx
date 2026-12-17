import { useState, useCallback, useRef } from 'react';
import { Play, Shuffle, Trash2, ArrowRight } from 'lucide-react';
import { useChoices } from '../../hooks/useChoices';
import { useHistory } from '../../hooks/useHistory';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import { ChoicesList } from '../ui/ChoiceItem';
import { ResultCard } from '../ui/ResultCard';


export function RandomChoice() {
  const { t } = useLanguage();
  const {
    choices,
    addChoice,
    updateChoice,
    deleteChoice,
    shuffleChoices,
    clearChoices,
    pickRandom,
    hasChoices,
  } = useChoices();
  const { addEntry } = useHistory();

  const [input, setInput] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const spinRef = useRef<number | null>(null);

  const handleAdd = useCallback(() => {
    if (!input.trim()) return;
    addChoice(input);
    setInput('');
    setResult(null);
  }, [input, addChoice]);

  const handlePick = useCallback(() => {
    if (!hasChoices) return;
    setIsSpinning(true);
    setResult(null);
    let frames = 0;
    const totalFrames = 30;
    spinRef.current = window.requestAnimationFrame(function spin() {
      frames++;
      if (frames < totalFrames) {
        spinRef.current = window.requestAnimationFrame(spin);
      } else {
        const winner = pickRandom();
        if (winner) {
          setResult(winner.text);
          addEntry({ mode: 'choice', result: winner.text, choices });
        }
        setIsSpinning(false);
        spinRef.current = null;
      }
    });
  }, [hasChoices, pickRandom, choices, addEntry]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handlePickAgain = () => {
    setResult(null);
    handlePick();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  const handleEdit = (id: string) => {
    const choice = choices.find((c) => c.id === id);
    if (choice) {
      setEditingId(id);
      setEditText(choice.text);
    }
  };

  const handleSave = (id: string, text: string) => {
    updateChoice(id, text);
    setEditingId(null);
    setEditText('');
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-5 md:p-7 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              {t('addChoice')}
            </label>
            <div className="flex gap-2">
              <input
                className="input flex-1"
                placeholder={t('placeholder')}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button variant="primary" onClick={handleAdd} disabled={!input.trim()}>
                {t('addChoice')} <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            {!hasChoices && (
              <p className="mt-2 text-xs text-muted-foreground">{t('enterChoices')}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={shuffleChoices} disabled={!hasChoices}>
              <Shuffle className="w-4 h-4 mr-2" /> {t('shuffle')}
            </Button>
            <Button variant="danger" onClick={clearChoices} disabled={!hasChoices}>
              <Trash2 className="w-4 h-4 mr-2" /> {t('clearAll')}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 max-h-[60vh] overflow-y-auto pr-2">
        <ChoicesList
          choices={choices}
          editingId={editingId}
          editText={editText}
          setEditText={setEditText}
          onEdit={handleEdit}
          onSave={handleSave}
          onCancel={handleCancel}
          onDelete={deleteChoice}
        />
      </div>

      {hasChoices && (
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handlePick}
            disabled={isSpinning}
            className="px-10 py-3 shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_50px_rgba(99,102,241,0.6)]"
          >
            {isSpinning ? (
              <Play className="w-5 h-5 animate-spin mr-2" />
            ) : (
              <Play className="w-5 h-5 mr-2" />
            )}
            {isSpinning ? 'Aylantirilmoqda...' : t('randomPick')}
          </Button>
          <Button variant="outline" size="lg" onClick={shuffleChoices} disabled={isSpinning}>
            <Shuffle className="w-4 h-4 mr-2" /> {t('shuffle')}
          </Button>
        </div>
      )}

      {result && (
        <ResultCard result={result} onCopy={handleCopy} onPickAgain={handlePickAgain} copied={copied} />
      )}
    </div>
  );
}

export default RandomChoice;

