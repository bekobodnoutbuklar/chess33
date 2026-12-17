import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Users, Copy } from 'lucide-react';
import { useHistory } from '../../hooks/useHistory';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';


export function TeamGenerator() {
  const { t } = useLanguage();
  const { addEntry } = useHistory();

  const [participants, setParticipants] = useState('');
  const [numTeams, setNumTeams] = useState('2');
  const [teams, setTeams] = useState<string[][]>([]);
  const [copied, setCopied] = useState(false);

  const handleGenerate = useCallback(() => {
    const list = participants
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const n = parseInt(numTeams, 10) || 1;
    if (list.length === 0 || n < 1) return;

    const shuffled = [...list];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const result: string[][] = Array.from({ length: n }, () => []);
    shuffled.forEach((name, idx) => {
      result[idx % n].push(name);
    });
    setTeams(result);

    const text = result.map((team, i) => `Jamoa ${i + 1}: ${team.join(', ')}`).join('\n');
    addEntry({ mode: 'team', result: text, meta: { teams: String(n), participants: String(list.length) } });
  }, [participants, numTeams, addEntry]);

  const handleCopy = async () => {
    const text = teams.map((team, i) => `Jamoa ${i + 1}: ${team.join(', ')}`).join('\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-5 md:p-7 shadow-sm">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">{t('participants')}</label>
            <textarea
              className="input w-full min-h-[120px] resize-y"
              placeholder="Ismlarni vergul yoki yangi qatorda ajrating"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">{t('numTeams')}</label>
              <input className="input w-full" type="number" value={numTeams} onChange={(e) => setNumTeams(e.target.value)} />
            </div>
          </div>
          <Button
            variant="primary"
            onClick={handleGenerate}
            className="w-full py-3 shadow-[0_0_30px_rgba(99,102,241,0.4)] flex items-center justify-center gap-2"
          >
            <Users className="w-4 h-4" /> {t('generateTeams')}
          </Button>
        </div>
      </div>

      {teams.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {teams.map((team, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="card p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-primary">{t('teams')} {idx + 1}</h3>
                <span className="badge">{team.length}</span>
              </div>
              <ul className="space-y-1 text-sm text-foreground">
                {team.map((name, i) => (
                  <li key={i} className="flex items-center gap-2 text-card-foreground">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      )}

      {teams.length > 0 && (
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" onClick={handleCopy} disabled={copied}>
            <Copy className="w-4 h-4 mr-2" /> {copied ? 'Nusxalandi!' : 'Nusxalash'}
          </Button>
          <Button variant="outline" onClick={() => setTeams([])}>
            <RefreshCw className="w-4 h-4 mr-2" /> Yangilanish
          </Button>
        </div>
      )}

      {(!participants.trim() || parseInt(numTeams, 10) < 1) && teams.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">{t('enterChoices')}</p>
      )}
    </div>
  );
}

export default TeamGenerator;

