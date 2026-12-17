import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import type { Mode } from '../../types';

interface NavbarProps {
  mode: Mode;
  setMode: (m: Mode) => void;
  onHistory: () => void;
}

export function Navbar({ mode, setMode, onHistory }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const modes: { id: Mode; labelKey: 'randomPick' | 'randomWheel' | 'randomNumber' | 'yesNo' | 'teamGenerator' | 'luckyPicker' }[] = [
    { id: 'choice', labelKey: 'randomPick' },
    { id: 'wheel', labelKey: 'randomWheel' },
    { id: 'number', labelKey: 'randomNumber' },
    { id: 'yesno', labelKey: 'yesNo' },
    { id: 'team', labelKey: 'teamGenerator' },
    { id: 'lucky', labelKey: 'luckyPicker' },
  ];

  const langs = [
    { id: 'uz' as const, labelKey: 'uzbek' },
    { id: 'en' as const, labelKey: 'english' },
    { id: 'ru' as const, labelKey: 'russian' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-sm shadow-primary/30">
              <span className="text-xs font-bold">RC</span>
            </div>
            <span className="font-bold text-lg text-foreground tracking-tight">{t('appTitle')}</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            <div className="flex gap-1 flex-shrink-0">
              {modes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    mode === m.id
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  {t(m.labelKey as any)}
                </button>
              ))}
            </div>
            <button onClick={onHistory} className="text-muted-foreground hover:text-foreground shrink-0" aria-label="Tarix">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            <div className="flex items-center gap-2 shrink-0">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as any)}
                className="bg-background border border-input rounded-lg px-2 py-1.5 text-sm text-foreground outline-none focus:border-ring shrink-0"
              >
                {langs.map((l) => (
                  <option key={l.id} value={l.id}>
                    {t(l.labelKey as any)}
                  </option>
                ))}
              </select>
              <button onClick={toggleTheme} className="p-2 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground shrink-0" aria-label={theme === 'dark' ? t('lightMode') : t('darkMode')}>
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg text-muted-foreground hover:bg-secondary">
            {mobileOpen ? <span className="w-5 h-5">✕</span> : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background p-4 shadow-lg"
            onClick={() => setMobileOpen(false)}
          >
            <div className="space-y-3">
              <div className="text-xs font-medium text-muted-foreground uppercase mb-1">{t('randomPick')}</div>
              {modes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => { setMode(m.id); setMobileOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    mode === m.id ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-secondary'
                  }`}
                >
                  {t(m.labelKey as any)}
                </button>
              ))}
              <div className="border-t border-border pt-3 mt-2 space-y-2">
                <div className="text-xs font-medium text-muted-foreground uppercase mb-1">{t('language')}</div>
                {langs.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLang(l.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                      lang === l.id ? 'bg-secondary text-secondary-foreground' : 'text-foreground hover:bg-secondary'
                    }`}
                  >
                    {t(l.labelKey as any)}
                  </button>
                ))}
              </div>
              <div className="border-t border-border pt-3 mt-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t('theme')}</span>
                <button onClick={toggleTheme} className="p-2 rounded-lg text-muted-foreground hover:bg-secondary" aria-label={theme === 'dark' ? t('lightMode') : t('darkMode')}>
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
