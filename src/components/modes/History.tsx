import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, RefreshCw, Clock } from 'lucide-react';
import { useHistory } from '../../hooks/useHistory';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import { formatDate } from '../../utils/helpers';
import type { HistoryEntry, Mode } from '../../types';

const MODE_LABELS: Record<Mode, string> = {
  choice: "Tanlash",
  wheel: 'Wheel',
  number: 'Son',
  yesno: "Ha/Yo'q",
  team: 'Jamoa',
  lucky: 'Omadli',
  history: 'Tarix',
};

interface HistoryProps {
  onRepick?: (entry: HistoryEntry) => void;
}

export function History({ onRepick }: HistoryProps) {
  const { t } = useLanguage();
  const { history, clearHistory, removeEntry } = useHistory();
  const [deleting, setDeleting] = useState<string | null>(null);

  const handleClear = async () => {
    setDeleting('all');
    await new Promise((r) => setTimeout(r, 400));
    clearHistory();
    setDeleting(null);
  };

  const handleRemove = (id: string) => {
    setDeleting(id);
    removeEntry(id);
  };

  const handleRepick = (entry: HistoryEntry) => {
    onRepick?.(entry);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-5 md:p-7 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-foreground">{t('history')}</h2>
            <p className="text-sm text-muted-foreground">{t('noHistory')}</p>
          </div>
          {history.length > 0 && (
            <Button variant="danger" size="sm" onClick={handleClear} disabled={deleting === 'all'}>
              {deleting === 'all' ? <Trash2 className="w-4 h-4 mr-2 animate-spin" /> : <Trash2 className="w-4 h-4 mr-2" />}
              {t('clearHistory')}
            </Button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {history.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <Clock className="w-12 h-12 text-muted-foreground mb-3 opacity-50" />
            <h3 className="font-semibold text-foreground">{t('historyEmpty')}</h3>
            <p className="text-sm text-muted-foreground mt-1">Tanlovlar shu yerda saqlanadi</p>
          </motion.div>
        )}

        {history.length > 0 && (
          <div className="space-y-3">
            {history.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`card p-4 ${deleting === entry.id ? 'opacity-50' : ''}`}
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                      {MODE_LABELS[entry.mode]?.[0] || '?'}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {MODE_LABELS[entry.mode]}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{formatDate(entry.timestamp)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{entry.result}</p>
                    {entry.meta && (
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        {Object.entries(entry.meta)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join('  •  ')}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRepick(entry)}
                      disabled={deleting === entry.id}
                      title="Qayta ko'rish"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemove(entry.id)}
                      disabled={deleting === entry.id}
                      title="O'chirish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default History;

